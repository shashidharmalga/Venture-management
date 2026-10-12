import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/utils';
import { searchSchema, plotSchema } from '@/lib/validations';
import { extractPlotNumber } from '@/lib/utils';
import {
  plots,
  insertPlot,
  findPlotBySerialNumber,
  newId,
  type Plot,
  type Owner,
  type SaleInfo,
  type Payment,
} from '@/lib/staticData';

// ─── Case-insensitive contains helper ────────────────────────────────────────
function ci(hay: string | null | undefined, needle: string): boolean {
  return !!hay && hay.toLowerCase().includes(needle.toLowerCase());
}

export async function GET(request: NextRequest) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const params = searchSchema.parse({
    q: searchParams.get('q') || undefined,
    plotStatus: searchParams.get('plotStatus') || undefined,
    venture: searchParams.get('venture') || undefined,
    lrsStatus: searchParams.get('lrsStatus') || undefined,
    page: searchParams.get('page') || 1,
    limit: searchParams.get('limit') || 20,
    sortBy: searchParams.get('sortBy') || 'serialNumber',
    sortOrder: searchParams.get('sortOrder') || 'asc',
  });

  const { q, plotStatus, venture, lrsStatus, page, limit, sortBy, sortOrder } = params;

  // ── Filter ────────────────────────────────────────────────────────────────
  let filtered = plots.filter((p) => {
    if (plotStatus && p.plotStatus?.trim().toLowerCase() !== plotStatus.trim().toLowerCase()) return false;
    if (venture && p.venture?.trim().toLowerCase() !== venture.trim().toLowerCase()) return false;
    if (lrsStatus && p.lrsStatus?.trim().toLowerCase() !== lrsStatus.trim().toLowerCase()) return false;
    if (q) {
      const matches =
        ci(p.serialNumber, q) ||
        ci(p.plotNumber, q) ||
        ci(p.surveyNumber, q) ||
        ci(p.venture, q) ||
        ci(p.owner?.ownerName, q) ||
        ci(p.owner?.ownerMobile, q) ||
        ci(p.owner?.representedBy, q) ||
        ci(p.owner?.representativeMobile, q);
      if (!matches) return false;
    }
    return true;
  });

  // ── Sort ──────────────────────────────────────────────────────────────────
  const dir = sortOrder === 'desc' ? -1 : 1;
  filtered.sort((a, b) => {
    if (sortBy === 'ownerName') {
      const an = a.owner?.ownerName ?? '';
      const bn = b.owner?.ownerName ?? '';
      return an.localeCompare(bn) * dir;
    }
    const av = String((a as unknown as Record<string, unknown>)[sortBy] ?? '');
    const bv = String((b as unknown as Record<string, unknown>)[sortBy] ?? '');
    return av.localeCompare(bv) * dir;
  });

  // ── Paginate ──────────────────────────────────────────────────────────────
  const total = filtered.length;
  const skip = (page - 1) * limit;
  const paginated = filtered.slice(skip, skip + limit);

  return NextResponse.json({
    plots: paginated,
    pagination: {
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
    },
  });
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

    if (findPlotBySerialNumber(data.serialNumber)) {
      return NextResponse.json(
        { error: 'A plot with this serial number already exists' },
        { status: 409 }
      );
    }

    const plotId = newId('plot');
    const now = new Date();
    const plotNumber = extractPlotNumber(data.serialNumber);

    const owner: Owner = {
      id: newId('owner'),
      plotId,
      ownerName: data.ownerName,
      ownerMobile: data.ownerMobile ?? null,
      residentOf: data.residentOf ?? null,
      representedBy: data.representedBy ?? null,
      representativeMobile: data.representativeMobile ?? null,
      relationWithOwner: data.relationWithOwner ?? null,
    };

    const saleInfo: SaleInfo = {
      id: newId('sale'),
      plotId,
      saleDeedNumber: data.saleDeedNumber ?? null,
      saleDeedDate: data.saleDeedDate ? new Date(data.saleDeedDate) : null,
      registrationOffice: data.registeredAtSro || data.registrationOffice || null,
      registeredAtSro: data.registeredAtSro || data.registrationOffice || null,
      saleCount: data.saleCount ?? null,
    };

    const payments: Payment[] = (data.payments ?? []).map((p) => ({
      id: newId('pay'),
      plotId,
      paymentType: p.paymentType,
      payerName: p.payerName ?? null,
      referenceNumber: p.referenceNumber ?? null,
      amount: p.amount ?? null,
      bank: p.bank ?? null,
      receiptDate: p.receiptDate ? new Date(p.receiptDate) : null,
      createdAt: now,
      referenceImages: p.referenceImages ?? [],
    }));

    const plot: Plot = {
      id: plotId,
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
      createdAt: now,
      updatedAt: now,
      owner,
      saleInfo,
      payments,
    };

    insertPlot(plot);

    return NextResponse.json({ plot }, { status: 201 });
  } catch (error: unknown) {
    console.error('Create plot error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
