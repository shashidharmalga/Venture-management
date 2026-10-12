import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/utils';
import { plots } from '@/lib/staticData';
import { PLOT_STATUS_OPTIONS, LRS_STATUS_OPTIONS, DEFAULT_VENTURES } from '@/lib/constants';

export async function GET(request: NextRequest) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Preserve defined order of standard options, and append any custom statuses found in data
  const plotStatuses = [...PLOT_STATUS_OPTIONS];
  for (const p of plots) {
    if (p.plotStatus) {
      const match = plotStatuses.find((s) => s.toLowerCase() === p.plotStatus!.toLowerCase());
      if (!match) {
        plotStatuses.push(p.plotStatus);
      }
    }
  }

  const lrsStatuses = [...LRS_STATUS_OPTIONS];
  for (const p of plots) {
    if (p.lrsStatus) {
      const match = lrsStatuses.find((s) => s.toLowerCase() === p.lrsStatus!.toLowerCase());
      if (!match) {
        lrsStatuses.push(p.lrsStatus);
      }
    }
  }

  const ventureSet = new Set<string>(DEFAULT_VENTURES);
  for (const p of plots) {
    if (p.venture && p.venture.trim()) {
      ventureSet.add(p.venture.trim());
    }
  }

  return NextResponse.json({
    plotStatuses,
    ventures: Array.from(ventureSet).sort(),
    lrsStatuses,
  });
}
