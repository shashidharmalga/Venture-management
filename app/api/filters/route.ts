import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/utils';
import { prisma } from '@/lib/prisma';
import { PLOT_STATUS_OPTIONS, LRS_STATUS_OPTIONS, DEFAULT_VENTURES } from '@/lib/constants';

let cachedFilters: {
  plotStatuses: string[];
  ventures: string[];
  lrsStatuses: string[];
} | null = null;
let lastCacheTime = 0;
const CACHE_TTL = 60 * 1000; // 60 seconds

export async function GET(request: NextRequest) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Return cached filters if still fresh
  if (cachedFilters && Date.now() - lastCacheTime < CACHE_TTL) {
    return NextResponse.json(cachedFilters, {
      headers: {
        'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
      },
    });
  }

  try {
    const [dbStatuses, dbLrs, dbVentures] = await Promise.all([
      prisma.plot.findMany({
        select: { plotStatus: true },
        where: { plotStatus: { not: null } },
        distinct: ['plotStatus'],
      }),
      prisma.plot.findMany({
        select: { lrsStatus: true },
        where: { lrsStatus: { not: null } },
        distinct: ['lrsStatus'],
      }),
      prisma.plot.findMany({
        select: { venture: true },
        where: { venture: { not: null } },
        distinct: ['venture'],
      }),
    ]);

    // Preserve defined order of standard options, and append any custom statuses found in DB
    const plotStatuses = [...PLOT_STATUS_OPTIONS];
    for (const p of dbStatuses) {
      if (p.plotStatus) {
        const match = plotStatuses.find((s) => s.toLowerCase() === p.plotStatus!.toLowerCase());
        if (!match) {
          plotStatuses.push(p.plotStatus);
        }
      }
    }

    const lrsStatuses = [...LRS_STATUS_OPTIONS];
    for (const p of dbLrs) {
      if (p.lrsStatus) {
        const match = lrsStatuses.find((s) => s.toLowerCase() === p.lrsStatus!.toLowerCase());
        if (!match) {
          lrsStatuses.push(p.lrsStatus);
        }
      }
    }

    const ventureSet = new Set<string>(DEFAULT_VENTURES);
    for (const p of dbVentures) {
      if (p.venture && p.venture.trim()) {
        ventureSet.add(p.venture.trim());
      }
    }

    cachedFilters = {
      plotStatuses,
      ventures: Array.from(ventureSet).sort(),
      lrsStatuses,
    };
    lastCacheTime = Date.now();

    return NextResponse.json(cachedFilters, {
      headers: {
        'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
      },
    });
  } catch (error) {
    console.error('Filters query error:', error);
    if (cachedFilters) {
      return NextResponse.json(cachedFilters);
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

