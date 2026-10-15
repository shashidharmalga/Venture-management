import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest, extractPlotNumber } from '@/lib/utils';
import { plotSchema } from '@/lib/validations';
import { prisma } from '@/lib/prisma';
import { createAuditLog } from '@/lib/audit';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;

  try {
    const plot = await prisma.plot.findUnique({
      where: { id },
      include: {
        owner: true,
        saleInfo: true,
        payments: {
          orderBy: { createdAt: 'desc' },
        },
        images: {
          select: {
            id: true,
            plotId: true,
            fileName: true,
            mimeType: true,
            fileSize: true,
            createdAt: true,
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!plot) {
      return NextResponse.json({ error: 'Plot not found' }, { status: 404 });
    }

    const formattedPlot = {
      ...plot,
      images: plot.images.map((img) => ({
        ...img,
        url: `/api/plots/${plot.id}/images/${img.id}`,
      })),
      payments: plot.payments.map((p) => ({
        ...p,
        amount: p.amount ? Number(p.amount) : null,
      })),
    };

    return NextResponse.json(
      { plot: formattedPlot },
      {
        headers: {
          'Cache-Control': 'private, max-age=30, stale-while-revalidate=120',
        },
      }
    );
  } catch (error) {
    console.error('Get plot error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;

  try {
    const existing = await prisma.plot.findUnique({
      where: { id },
      include: { owner: true, saleInfo: true, payments: true },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Plot not found' }, { status: 404 });
    }

    const body = await request.json();
    const parsed = plotSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // If serial number changed, ensure no conflict
    if (data.serialNumber !== existing.serialNumber) {
      const serialConflict = await prisma.plot.findUnique({
        where: { serialNumber: data.serialNumber },
      });
      if (serialConflict && serialConflict.id !== id) {
        return NextResponse.json(
          { error: 'Another plot with this serial number already exists' },
          { status: 409 }
        );
      }
    }

    const plotNumber = extractPlotNumber(data.serialNumber);
    const regOffice = data.registeredAtSro || data.registrationOffice || null;
    const saleCount =
      data.saleCount !== undefined && data.saleCount !== null && data.saleCount !== ''
        ? parseInt(String(data.saleCount), 10)
        : existing.saleInfo?.saleCount || 1;

    // Transactionally update Plot, Owner, SaleInfo, and optionally Payments
    const updated = await prisma.$transaction(async (tx) => {
      // 1. Update Plot core fields
      const updatedPlot = await tx.plot.update({
        where: { id },
        data: {
          serialNumber: data.serialNumber,
          plotNumber,
          plotArea: data.plotArea !== undefined ? data.plotArea : existing.plotArea,
          surveyNumber: data.surveyNumber !== undefined ? data.surveyNumber : existing.surveyNumber,
          venture: data.venture !== undefined ? data.venture : existing.venture,
          plotStatus: data.plotStatus !== undefined ? data.plotStatus : existing.plotStatus,
          lrsStatus: data.lrsStatus !== undefined ? data.lrsStatus : existing.lrsStatus,
          fencingStatus: data.fencingStatus !== undefined ? data.fencingStatus : existing.fencingStatus,
          digitalSurvey: data.digitalSurvey !== undefined ? data.digitalSurvey : existing.digitalSurvey,
          description: data.description !== undefined ? data.description : existing.description,
          remarks: data.remarks !== undefined ? data.remarks : existing.remarks,
        },
      });

      // 2. Upsert Owner
      await tx.owner.upsert({
        where: { plotId: id },
        create: {
          plotId: id,
          ownerName: data.ownerName,
          ownerMobile: data.ownerMobile || null,
          residentOf: data.residentOf || null,
          representedBy: data.representedBy || null,
          representativeMobile: data.representativeMobile || null,
          relationWithOwner: data.relationWithOwner || null,
        },
        update: {
          ownerName: data.ownerName,
          ownerMobile: data.ownerMobile || null,
          residentOf: data.residentOf || null,
          representedBy: data.representedBy || null,
          representativeMobile: data.representativeMobile || null,
          relationWithOwner: data.relationWithOwner || null,
        },
      });

      // 3. Upsert SaleInfo
      await tx.saleInfo.upsert({
        where: { plotId: id },
        create: {
          plotId: id,
          saleDeedNumber: data.saleDeedNumber || null,
          saleDeedDate: data.saleDeedDate ? new Date(data.saleDeedDate) : null,
          registrationOffice: regOffice,
          registeredAtSro: regOffice,
          saleCount,
        },
        update: {
          saleDeedNumber: data.saleDeedNumber || null,
          saleDeedDate: data.saleDeedDate ? new Date(data.saleDeedDate) : null,
          registrationOffice: regOffice,
          registeredAtSro: regOffice,
          saleCount,
        },
      });

      // 4. Update payments if array was passed in payload
      if (data.payments !== undefined) {
        // Delete payments not in the new payload, or replace all to maintain consistency
        await tx.payment.deleteMany({ where: { plotId: id } });

        if (data.payments.length > 0) {
          await tx.payment.createMany({
            data: data.payments.map((p) => {
              const typeUpper = p.paymentType.toUpperCase();
              const typeEnum = typeUpper === 'SURVEY' ? 'SURVEY' : 'MEMBERSHIP';
              return {
                plotId: id,
                paymentType: typeEnum,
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
          });
        }
      }

      return updatedPlot;
    });

    // Fetch refreshed complete record
    const complete = await prisma.plot.findUnique({
      where: { id },
      include: {
        owner: true,
        saleInfo: true,
        payments: { orderBy: { createdAt: 'desc' } },
        images: {
          select: {
            id: true,
            plotId: true,
            fileName: true,
            mimeType: true,
            fileSize: true,
            createdAt: true,
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    await createAuditLog({
      userId: user.userId,
      action: 'UPDATE_PLOT',
      tableName: 'plots',
      recordId: id,
      details: {
        serialNumber: updated.serialNumber,
        plotNumber: updated.plotNumber,
        venture: updated.venture,
        plotStatus: updated.plotStatus,
      },
    });

    return NextResponse.json({
      plot: complete
        ? {
            ...complete,
            images: complete.images.map((img) => ({
              ...img,
              url: `/api/plots/${complete.id}/images/${img.id}`,
            })),
            payments: complete.payments.map((p) => ({
              ...p,
              amount: p.amount ? Number(p.amount) : null,
            })),
          }
        : null,
    });
  } catch (error) {
    console.error('Update plot error:', error);
    return NextResponse.json({ error: 'Internal server error updating plot' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Server-side Role Check: Only ADMIN can delete plots
  if (user.role !== 'ADMIN') {
    return NextResponse.json(
      { error: 'Forbidden: Only administrators can delete plot records' },
      { status: 403 }
    );
  }

  const { id } = await params;

  try {
    const existing = await prisma.plot.findUnique({
      where: { id },
      select: { id: true, serialNumber: true, plotNumber: true },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Plot not found' }, { status: 404 });
    }

    // Delete plot; PostgreSQL cascades delete to owner, saleInfo, payments, images, audit_logs
    await prisma.plot.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: `Plot ${existing.plotNumber} (${existing.serialNumber}) deleted successfully`,
    });
  } catch (error) {
    console.error('Delete plot error:', error);
    return NextResponse.json({ error: 'Internal server error deleting plot' }, { status: 500 });
  }
}
