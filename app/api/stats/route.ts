import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/utils';
import { prisma } from '@/lib/prisma';

let cachedStats: any = null;
let lastStatsTime = 0;
const STATS_TTL = 45 * 1000; // 45 seconds

export async function GET(request: NextRequest) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Check if cache is fresh
  if (cachedStats && Date.now() - lastStatsTime < STATS_TTL) {
    return NextResponse.json(cachedStats, {
      headers: {
        'Cache-Control': 'public, max-age=45, stale-while-revalidate=120',
      },
    });
  }

  try {
    const [
      total,
      memberCount,
      statusGroups,
      ventureGroups,
      fencingGroups,
      lrsGroups,
      paymentGroups,
    ] = await Promise.all([
      prisma.plot.count(),
      prisma.plot.count({
        where: {
          payments: {
            some: {
              paymentType: { in: ['MEMBERSHIP', 'MEMBERSHIP_AND_SURVEY'] },
            },
          },
        },
      }),
      prisma.plot.groupBy({
        by: ['plotStatus'],
        _count: { id: true },
        orderBy: { _count: { id: 'desc' } },
      }),
      prisma.plot.groupBy({
        by: ['venture'],
        _count: { id: true },
        orderBy: { _count: { id: 'desc' } },
        take: 12,
      }),
      prisma.plot.groupBy({
        by: ['fencingStatus'],
        _count: { id: true },
        orderBy: { _count: { id: 'desc' } },
      }),
      prisma.plot.groupBy({
        by: ['lrsStatus'],
        _count: { id: true },
        orderBy: { _count: { id: 'desc' } },
      }),
      prisma.payment.groupBy({
        by: ['paymentType'],
        _sum: { amount: true },
        _count: { id: true },
      }),
    ]);

    const notMemberCount = Math.max(0, total - memberCount);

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

    const statsByLrs = lrsGroups.map((g) => ({
      lrsStatus: g.lrsStatus || 'Not Applied',
      _count: g._count,
    }));

    let membershipAmount = 0;
    let surveyAmount = 0;
    let othersAmount = 0;
    let totalCollections = 0;
    for (const p of paymentGroups) {
      const val = p._sum.amount ? Number(p._sum.amount) : 0;
      totalCollections += val;
      if (p.paymentType === 'MEMBERSHIP') membershipAmount += val;
      if (p.paymentType === 'SURVEY') surveyAmount += val;
      if (p.paymentType === 'OTHERS') othersAmount += val;
      if (p.paymentType === 'MEMBERSHIP_AND_SURVEY') {
        membershipAmount += val / 2;
        surveyAmount += val / 2;
      }
    }

    cachedStats = {
      total,
      memberCount,
      notMemberCount,
      statsByStatus,
      statsByVenture,
      statsByFencing,
      statsByLrs,
      membershipAmount,
      surveyAmount,
      othersAmount,
      totalCollections,
    };
    lastStatsTime = Date.now();

    return NextResponse.json(cachedStats, {
      headers: {
        'Cache-Control': 'public, max-age=45, stale-while-revalidate=120',
      },
    });
  } catch (error) {
    console.error('Stats query error:', error);
    if (cachedStats) {
      return NextResponse.json(cachedStats);
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
