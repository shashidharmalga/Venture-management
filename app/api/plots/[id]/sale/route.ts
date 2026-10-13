import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/utils';
import { prisma } from '@/lib/prisma';
import { saleInfoSchema } from '@/lib/validations';
import { createAuditLog } from '@/lib/audit';

// GET /api/plots/[id]/sale
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id: plotId } = await params;

  try {
    const saleInfo = await prisma.saleInfo.findUnique({
      where: { plotId },
    });

    if (!saleInfo) {
      return NextResponse.json({ error: 'Sale info not found' }, { status: 404 });
    }

    return NextResponse.json({ saleInfo });
  } catch (error) {
    console.error('Get sale info error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PUT /api/plots/[id]/sale: Create or update sale info
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id: plotId } = await params;

  try {
    const plot = await prisma.plot.findUnique({
      where: { id: plotId },
      select: { id: true },
    });

    if (!plot) {
      return NextResponse.json({ error: 'Plot not found' }, { status: 404 });
    }

    const body = await request.json();
    const parsed = saleInfoSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const saleCountParsed =
      data.saleCount !== undefined && data.saleCount !== null && data.saleCount !== ''
        ? parseInt(String(data.saleCount), 10)
        : 1;

    const regOffice = data.registeredAtSro || data.registrationOffice || null;

    const saleInfo = await prisma.saleInfo.upsert({
      where: { plotId },
      create: {
        plotId,
        saleDeedNumber: data.saleDeedNumber || null,
        saleDeedDate: data.saleDeedDate ? new Date(data.saleDeedDate) : null,
        registrationOffice: regOffice,
        registeredAtSro: regOffice,
        saleCount: saleCountParsed,
      },
      update: {
        saleDeedNumber: data.saleDeedNumber || null,
        saleDeedDate: data.saleDeedDate ? new Date(data.saleDeedDate) : null,
        registrationOffice: regOffice,
        registeredAtSro: regOffice,
        saleCount: saleCountParsed,
      },
    });

    await createAuditLog({
      userId: user.userId,
      action: 'UPDATE_SALE_INFO',
      tableName: 'sale_info',
      recordId: plotId,
      details: {
        saleDeedNumber: saleInfo.saleDeedNumber,
        registrationOffice: saleInfo.registrationOffice,
      },
    });

    return NextResponse.json({ success: true, saleInfo });
  } catch (error) {
    console.error('Update sale info error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
