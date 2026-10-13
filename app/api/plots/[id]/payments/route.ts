import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/utils';
import { prisma } from '@/lib/prisma';
import { paymentItemSchema } from '@/lib/validations';
import { createAuditLog } from '@/lib/audit';

// GET /api/plots/[id]/payments: List payments for a plot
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
    const plot = await prisma.plot.findUnique({
      where: { id: plotId },
      select: { id: true },
    });

    if (!plot) {
      return NextResponse.json({ error: 'Plot not found' }, { status: 404 });
    }

    const payments = await prisma.payment.findMany({
      where: { plotId },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ payments });
  } catch (error) {
    console.error('List payments error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/plots/[id]/payments: Create payment record for a plot
export async function POST(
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
      select: { id: true, plotNumber: true },
    });

    if (!plot) {
      return NextResponse.json({ error: 'Plot not found' }, { status: 404 });
    }

    const body = await request.json();
    const parsed = paymentItemSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const paymentTypeUpper = data.paymentType.toUpperCase();
    const paymentTypeEnum = paymentTypeUpper === 'SURVEY' ? 'SURVEY' : 'MEMBERSHIP';

    const payment = await prisma.payment.create({
      data: {
        plotId,
        paymentType: paymentTypeEnum,
        payerName: data.payerName || null,
        referenceNumber: data.referenceNumber || null,
        amount: data.amount !== undefined && data.amount !== null && data.amount !== ''
          ? Number(data.amount)
          : null,
        bank: data.bank || null,
        receiptDate: data.receiptDate ? new Date(data.receiptDate) : null,
      },
    });

    await createAuditLog({
      userId: user.userId,
      action: 'CREATE_PAYMENT',
      tableName: 'payments',
      recordId: plotId,
      details: {
        paymentId: payment.id,
        paymentType: payment.paymentType,
        amount: payment.amount ? payment.amount.toString() : null,
        referenceNumber: payment.referenceNumber,
      },
    });

    return NextResponse.json({ success: true, payment }, { status: 201 });
  } catch (error) {
    console.error('Create payment error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
