import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest, extractPlotNumber } from '@/lib/utils';
import { searchSchema, plotSchema } from '@/lib/validations';
import { prisma } from '@/lib/prisma';
import { createAuditLog } from '@/lib/audit';
import { Prisma } from '@/generated/prisma';
import { normalizePaymentTypeToEnum } from '@/lib/constants';

export async function GET(request: NextRequest) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const followUpRaw = searchParams.get('followUp') || searchParams.get('membershipStatus') || undefined;
    const params = searchSchema.parse({
      q: searchParams.get('q') || undefined,
      plotStatus: searchParams.get('plotStatus') || undefined,
      venture: searchParams.get('venture') || undefined,
      lrsStatus: searchParams.get('lrsStatus') || undefined,
      followUp: followUpRaw,
      membershipStatus: followUpRaw,
      page: searchParams.get('page') || 1,
      limit: searchParams.get('limit') || 20,
      sortBy: searchParams.get('sortBy') || 'serialNumber',
      sortOrder: searchParams.get('sortOrder') || 'asc',
    });

    const { q, plotStatus, venture, lrsStatus, followUp, page, limit, sortBy, sortOrder } = params;

    // Build Prisma Where Clause
    const whereConditions: Prisma.PlotWhereInput[] = [];

    if (plotStatus && plotStatus.trim()) {
      whereConditions.push({
        plotStatus: { equals: plotStatus.trim(), mode: 'insensitive' },
      });
    }

    if (venture && venture.trim()) {
      whereConditions.push({
        venture: { equals: venture.trim(), mode: 'insensitive' },
      });
    }

    if (lrsStatus && lrsStatus.trim()) {
      whereConditions.push({
        lrsStatus: { equals: lrsStatus.trim(), mode: 'insensitive' },
      });
    }

    // Follow-up / Membership Status filter
    if (followUp && followUp.trim()) {
      const normalized = followUp.trim().toUpperCase();
      if (normalized === 'MEMBER') {
        whereConditions.push({
          payments: {
            some: {
              paymentType: { in: ['MEMBERSHIP', 'MEMBERSHIP_AND_SURVEY'] },
            },
          },
        });
      } else if (
        normalized === 'NOT_MEMBER' ||
        normalized === 'NOT MEMBER' ||
        normalized === 'NON_MEMBER' ||
        normalized === 'NON MEMBER'
      ) {
        whereConditions.push({
          payments: {
            none: {
              paymentType: { in: ['MEMBERSHIP', 'MEMBERSHIP_AND_SURVEY'] },
            },
          },
        });
      }
    }

    if (q && q.trim()) {
      const query = q.trim();
      whereConditions.push({
        OR: [
          { serialNumber: { contains: query, mode: 'insensitive' } },
          { plotNumber: { contains: query, mode: 'insensitive' } },
          { surveyNumber: { contains: query, mode: 'insensitive' } },
          { venture: { contains: query, mode: 'insensitive' } },
          { remarks: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
          { owner: { ownerName: { contains: query, mode: 'insensitive' } } },
          { owner: { ownerMobile: { contains: query, mode: 'insensitive' } } },
          { owner: { representedBy: { contains: query, mode: 'insensitive' } } },
          { owner: { representativeMobile: { contains: query, mode: 'insensitive' } } },
          { saleInfo: { saleDeedNumber: { contains: query, mode: 'insensitive' } } },
        ],
      });
    }

    const where: Prisma.PlotWhereInput =
      whereConditions.length > 0 ? { AND: whereConditions } : {};

    // Order By
    let orderBy: Prisma.PlotOrderByWithRelationInput = { serialNumber: sortOrder };
    if (sortBy === 'ownerName') {
      orderBy = { owner: { ownerName: sortOrder } };
    } else if (
      ['plotNumber', 'serialNumber', 'surveyNumber', 'venture', 'plotStatus', 'lrsStatus', 'createdAt', 'updatedAt'].includes(
        sortBy
      )
    ) {
      orderBy = { [sortBy]: sortOrder };
    }

    const skip = (page - 1) * limit;

    const [total, plotsList] = await Promise.all([
      prisma.plot.count({ where }),
      prisma.plot.findMany({
        where,
        orderBy,
        skip,
        take: limit,
        include: {
          owner: true,
          payments: {
            select: {
              id: true,
              paymentType: true,
              amount: true,
              receiptDate: true,
            },
          },
        },
      }),
    ]);

    // Format plots for client consumption with fast membership detection
    const formattedPlots = plotsList.map((plot) => {
      const isMember = plot.payments.some((p) => p.paymentType === 'MEMBERSHIP' || p.paymentType === 'MEMBERSHIP_AND_SURVEY');
      return {
        ...plot,
        isMember,
        membershipStatus: isMember ? 'Member' : 'Not Member',
        payments: plot.payments.map((p) => ({
          ...p,
          amount: p.amount ? Number(p.amount) : null,
        })),
      };
    });

    return NextResponse.json({
      plots: formattedPlots,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('List plots error:', error);
    return NextResponse.json({ error: 'Internal server error fetching plots' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = plotSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Check uniqueness of serial number
    const existing = await prisma.plot.findUnique({
      where: { serialNumber: data.serialNumber },
    });

    if (existing) {
      return NextResponse.json(
        { error: 'A plot with this serial number already exists' },
        { status: 409 }
      );
    }

    const plotNumber = extractPlotNumber(data.serialNumber);
    const regOffice = data.registeredAtSro || data.registrationOffice || null;
    const saleCount =
      data.saleCount !== undefined && data.saleCount !== null && data.saleCount !== ''
        ? parseInt(String(data.saleCount), 10)
        : 1;

    // Execute atomic creation in transaction
    const createdPlot = await prisma.$transaction(async (tx) => {
      const plot = await tx.plot.create({
        data: {
          serialNumber: data.serialNumber,
          plotNumber,
          plotArea: data.plotArea || null,
          surveyNumber: data.surveyNumber || null,
          venture: data.venture || null,
          plotStatus: data.plotStatus || null,
          lrsStatus: data.lrsStatus || null,
          fencingStatus: data.fencingStatus || null,
          digitalSurvey: data.digitalSurvey || null,
          description: data.description || null,
          remarks: data.remarks || null,
          owner: {
            create: {
              ownerName: data.ownerName,
              ownerMobile: data.ownerMobile || null,
              residentOf: data.residentOf || null,
              representedBy: data.representedBy || null,
              representativeMobile: data.representativeMobile || null,
              relationWithOwner: data.relationWithOwner || null,
            },
          },
          saleInfo: {
            create: {
              saleDeedNumber: data.saleDeedNumber || null,
              saleDeedDate: data.saleDeedDate ? new Date(data.saleDeedDate) : null,
              registrationOffice: regOffice,
              registeredAtSro: regOffice,
              saleCount,
            },
          },
          payments: data.payments && data.payments.length > 0
            ? {
                create: data.payments.map((p) => {
                  return {
                    paymentType: normalizePaymentTypeToEnum(p.paymentType),
                    payerName: p.payerName || null,
                    referenceNumber: p.referenceNumber || null,
                    amount:
                      p.amount !== undefined && p.amount !== null && p.amount !== ''
                        ? Number(p.amount)
                        : null,
                    bank: p.bank || null,
                    receiptDate: p.receiptDate ? new Date(p.receiptDate) : null,
                  };
                }),
              }
            : undefined,
        },
        include: {
          owner: true,
          saleInfo: true,
          payments: true,
        },
      });

      return plot;
    });

    // Record audit log
    await createAuditLog({
      userId: user.userId,
      action: 'CREATE_PLOT',
      tableName: 'plots',
      recordId: createdPlot.id,
      details: {
        serialNumber: createdPlot.serialNumber,
        plotNumber: createdPlot.plotNumber,
        ownerName: createdPlot.owner?.ownerName,
        venture: createdPlot.venture,
      },
    });

    return NextResponse.json(
      {
        plot: {
          ...createdPlot,
          images: [],
          payments: createdPlot.payments.map((p) => ({
            ...p,
            amount: p.amount ? Number(p.amount) : null,
          })),
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create plot error:', error);
    return NextResponse.json({ error: 'Internal server error creating plot' }, { status: 500 });
  }
}
