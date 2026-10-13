import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/utils';
import { prisma } from '@/lib/prisma';
import { paymentItemSchema } from '@/lib/validations';
import { createAuditLog } from '@/lib/audit';

// PUT /api/plots/[id]/payments/[paymentId]: Update payment record
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; paymentId: string }> }
) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id: plotId, paymentId } = await params;

  try {
    const existing = await prisma.payment.findFirst({
      where: { id: paymentId, plotId },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Payment record not found' }, { status: 404 });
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

    const updated = await prisma.payment.update({
      where: { id: paymentId },
      data: {
        paymentType: paymentTypeEnum,
        payerName: data.payerName !== undefined ? data.payerName : existing.payerName,
        referenceNumber: data.referenceNumber !== undefined ? data.referenceNumber : existing.referenceNumber,
        amount: data.amount !== undefined && data.amount !== null && data.amount !== ''
          ? Number(data.amount)
          : null,
        bank: data.bank !== undefined ? data.bank : existing.bank,
        receiptDate: data.receiptDate ? new Date(data.receiptDate) : existing.receiptDate,
      },
    });

    await createAuditLog({
      userId: user.userId,
      action: 'UPDATE_PAYMENT',
      tableName: 'payments',
      recordId: plotId,
      details: {
        paymentId,
        paymentType: updated.paymentType,
        amount: updated.amount ? updated.amount.toString() : null,
        referenceNumber: updated.referenceNumber,
      },
    });

    return NextResponse.json({ success: true, payment: updated });
  } catch (error) {
    console.error('Update payment error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// DELETE /api/plots/[id]/payments/[paymentId]: Delete payment record
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; paymentId: string }> }
) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Deleting payments requires authorized permissions
  const { id: plotId, paymentId } = await params;

  try {
    const existing = await prisma.payment.findFirst({
      where: { id: paymentId, plotId },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Payment record not found' }, { status: 404 });
    }

    await prisma.payment.delete({
      where: { id: paymentId },
    });

    await createAuditLog({
      userId: user.userId,
      action: 'DELETE_PAYMENT',
      tableName: 'payments',
      recordId: plotId,
      details: {
        paymentId,
        paymentType: existing.paymentType,
        amount: existing.amount ? existing.amount.toString() : null,
      },
    });

    return NextResponse.json({ success: true, message: 'Payment record deleted' });
  } catch (error) {
    console.error('Delete payment error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
