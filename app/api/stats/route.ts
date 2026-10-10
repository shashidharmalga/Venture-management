import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/utils';
import { plots } from '@/lib/staticData';

export async function GET(request: NextRequest) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const total = plots.length;

  // Group by plotStatus
  const statusMap = new Map<string, number>();
  for (const p of plots) {
    const key = p.plotStatus ?? '(None)';
    statusMap.set(key, (statusMap.get(key) ?? 0) + 1);
  }
  const statsByStatus = Array.from(statusMap.entries())
    .map(([plotStatus, _count]) => ({ plotStatus, _count: { id: _count } }))
    .sort((a, b) => b._count.id - a._count.id);

  // Group by venture (top 10)
  const ventureMap = new Map<string, number>();
  for (const p of plots) {
    const key = p.venture ?? '(None)';
    ventureMap.set(key, (ventureMap.get(key) ?? 0) + 1);
  }
  const statsByVenture = Array.from(ventureMap.entries())
    .map(([venture, _count]) => ({ venture, _count: { id: _count } }))
    .sort((a, b) => b._count.id - a._count.id)
    .slice(0, 10);

  // Group by fencingStatus
  const fencingMap = new Map<string, number>();
  for (const p of plots) {
    const key = p.fencingStatus ?? 'Not Fenced';
    fencingMap.set(key, (fencingMap.get(key) ?? 0) + 1);
  }
  const statsByFencing = Array.from(fencingMap.entries())
    .map(([fencingStatus, _count]) => ({ fencingStatus, _count: { id: _count } }))
    .sort((a, b) => b._count.id - a._count.id);

  return NextResponse.json({ total, statsByStatus, statsByVenture, statsByFencing });
}
