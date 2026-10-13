import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/utils';
import { prisma } from '@/lib/prisma';
import { ownerSchema } from '@/lib/validations';
import { createAuditLog } from '@/lib/audit';

// GET /api/plots/[id]/owner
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
    const owner = await prisma.owner.findUnique({
      where: { plotId },
    });

    if (!owner) {
      return NextResponse.json({ error: 'Owner details not found' }, { status: 404 });
    }

    return NextResponse.json({ owner });
  } catch (error) {
    console.error('Get owner error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PUT /api/plots/[id]/owner: Create or update owner details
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
    const parsed = ownerSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    const owner = await prisma.owner.upsert({
      where: { plotId },
      create: {
        plotId,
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

    await createAuditLog({
      userId: user.userId,
      action: 'UPDATE_OWNER',
      tableName: 'owners',
      recordId: plotId,
      details: {
        ownerName: owner.ownerName,
        ownerMobile: owner.ownerMobile,
      },
    });

    return NextResponse.json({ success: true, owner });
  } catch (error) {
    console.error('Update owner error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
