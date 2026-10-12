import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/utils';
import { plotSchema } from '@/lib/validations';
import { extractPlotNumber } from '@/lib/utils';
import {
  findPlotById,
  updatePlot,
  deletePlot,
  newId,
  type Owner,
  type SaleInfo,
  type Payment,
} from '@/lib/staticData';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const plot = findPlotById(id);

  if (!plot) {
    return NextResponse.json({ error: 'Plot not found' }, { status: 404 });
  }

  return NextResponse.json({ plot });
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
    const body = await request.json();
    const parsed = plotSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const current = findPlotById(id);
    if (!current) {
      return NextResponse.json({ error: 'Plot not found' }, { status: 404 });
    }

    const data = parsed.data;
    const plotNumber = extractPlotNumber(data.serialNumber);

    const owner: Owner = {
      id: current.owner?.id ?? newId('owner'),
      plotId: id,
      ownerName: data.ownerName,
      ownerMobile: data.ownerMobile ?? null,
      residentOf: data.residentOf ?? null,
      representedBy: data.representedBy ?? null,
      representativeMobile: data.representativeMobile ?? null,
      relationWithOwner: data.relationWithOwner ?? null,
    };

    const saleInfo: SaleInfo = {
      id: current.saleInfo?.id ?? newId('sale'),
      plotId: id,
      saleDeedNumber: data.saleDeedNumber ?? null,
      saleDeedDate: data.saleDeedDate ? new Date(data.saleDeedDate) : null,
      registrationOffice: data.registeredAtSro || data.registrationOffice || null,
      registeredAtSro: data.registeredAtSro || data.registrationOffice || null,
      saleCount: data.saleCount ?? null,
    };

    const payments: Payment[] =
      data.payments !== undefined
        ? data.payments.map((p) => ({
            id: newId('pay'),
            plotId: id,
            paymentType: p.paymentType,
            payerName: p.payerName ?? null,
            referenceNumber: p.referenceNumber ?? null,
            amount: p.amount ?? null,
            bank: p.bank ?? null,
            receiptDate: p.receiptDate ? new Date(p.receiptDate) : null,
            createdAt: new Date(),
            referenceImages: p.referenceImages ?? [],
          }))
        : current.payments;

    const updated = updatePlot(id, {
      serialNumber: data.serialNumber,
      plotNumber,
      plotArea: data.plotArea ?? null,
      surveyNumber: data.surveyNumber ?? null,
      venture: data.venture ?? null,
      plotStatus: data.plotStatus ?? null,
      lrsStatus: data.lrsStatus ?? null,
      fencingStatus: data.fencingStatus ?? null,
      digitalSurvey: data.digitalSurvey ?? null,
      description: data.description ?? null,
      remarks: data.remarks ?? null,
      owner,
      saleInfo,
      payments,
    });

    return NextResponse.json({ plot: updated });
  } catch (error) {
    console.error('Update plot error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = authenticateRequest(request);
  if (!user || user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const { id } = await params;

  const existed = deletePlot(id);
  if (!existed) {
    return NextResponse.json({ error: 'Plot not found' }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
