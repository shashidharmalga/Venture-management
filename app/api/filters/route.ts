import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/utils';
import { plots } from '@/lib/staticData';

export async function GET(request: NextRequest) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const plotStatusSet = new Set<string>();
  const ventureSet = new Set<string>();
  const lrsStatusSet = new Set<string>();

  for (const p of plots) {
    if (p.plotStatus) plotStatusSet.add(p.plotStatus);
    if (p.venture) ventureSet.add(p.venture);
    if (p.lrsStatus) lrsStatusSet.add(p.lrsStatus);
  }

  return NextResponse.json({
    plotStatuses: Array.from(plotStatusSet).sort(),
    ventures: Array.from(ventureSet).sort(),
    lrsStatuses: Array.from(lrsStatusSet).sort(),
  });
}
