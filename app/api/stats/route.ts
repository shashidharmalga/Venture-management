import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/utils';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const total = await prisma.plot.count();

    const [statusGroups, ventureGroups, fencingGroups] = await Promise.all([
      prisma.plot.groupBy({
        by: ['plotStatus'],
        _count: { id: true },
        orderBy: { _count: { id: 'desc' } },
      }),
      prisma.plot.groupBy({
        by: ['venture'],
        _count: { id: true },
        orderBy: { _count: { id: 'desc' } },
        take: 10,
      }),
      prisma.plot.groupBy({
        by: ['fencingStatus'],
        _count: { id: true },
        orderBy: { _count: { id: 'desc' } },
      }),
    ]);

    const statsByStatus = statusGroups.map((g) => ({
      plotStatus: g.plotStatus || '(None)',
      _count: g._count,
    }));

    const statsByVenture = ventureGroups.map((g) => ({
      venture: g.venture || '(None)',
      _count: g._count,
    }));

    const statsByFencing = fencingGroups.map((g) => ({
      fencingStatus: g.fencingStatus || 'Not Fenced',
      _count: g._count,
    }));

    return NextResponse.json({
      total,
      statsByStatus,
      statsByVenture,
      statsByFencing,
    });
  } catch (error) {
    console.error('Stats query error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
