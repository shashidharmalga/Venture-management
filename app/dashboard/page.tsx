'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import AppLayout from '@/components/AppLayout';

interface Stats {

  total: number;
  statsByStatus: Array<{ plotStatus: string | null; _count: { id: number } }>;
  statsByVenture: Array<{ venture: string | null; _count: { id: number } }>;
  statsByFencing?: Array<{ fencingStatus: string | null; _count: { id: number } }>;
}

function getFenceColor(status: string | null): string {
  const s = status?.toLowerCase() || '';
  if (s === 'fenced') return '#2563eb';
  if (s === 'not fenced') return '#f59e0b';
  if (s.includes('collapse') || s.includes('damage')) return '#ef4444';
  return '#94a3b8';
}

function getPlotHealthColor(status: string | null): string {
  const s = status?.toLowerCase() || '';
  if (s.includes('clear') && !s.includes('re-sale')) return '#10b981';
  if (s.includes('encroach')) return '#ef4444';
  if (s === 'vacant') return '#3b82f6';
  if (s.includes('cut plot') || s.includes('cut')) return '#f97316';
  if (s.includes('re-sale')) return '#06b6d4';
  if (s.includes('dispute')) return '#8b5cf6';
  return '#64748b';
}

interface PieChartSlice {
  label: string;
  count: number;
  color: string;
}

function DonutPieChart({
  title,
  data,
  total,
  icon,
  viewAllLink,
}: {
  title: string;
  data: PieChartSlice[];
  total: number;
  icon: React.ReactNode;
  viewAllLink?: string;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const validSlices = data.filter((s) => s.count > 0);
  const chartTotal = validSlices.reduce((acc, s) => acc + s.count, 0) || total;

  const size = 180;
  const cx = size / 2;
  const cy = size / 2;
  const r = 70;
  const innerR = 44;

  const slicesWithArcs = validSlices.reduce<
    Array<{
      label: string;
      count: number;
      color: string;
      idx: number;
      fraction: number;
      percentage: number;
      path: string;
      isHovered: boolean;
      accumulatedAngle: number;
    }>
  >((acc, slice, idx) => {
    const prevAngle = acc.length > 0 ? acc[acc.length - 1].accumulatedAngle : -90;
    const fraction = chartTotal > 0 ? slice.count / chartTotal : 0;
    const angleDelta = fraction * 360;
    const startAngle = prevAngle;
    const endAngle = prevAngle + angleDelta;

    const isHovered = hoveredIdx === idx;
    const effectiveR = isHovered ? r + 3 : r;

    const toRad = (deg: number) => (deg * Math.PI) / 180;
    const rad1 = toRad(startAngle);
    const rad2 = toRad(endAngle);

    let path = '';
    if (fraction >= 0.999) {
      path = `M ${cx} ${cy - effectiveR} A ${effectiveR} ${effectiveR} 0 1 1 ${cx - 0.01} ${cy - effectiveR} L ${cx - 0.01} ${cy - innerR} A ${innerR} ${innerR} 0 1 0 ${cx} ${cy - innerR} Z`;
    } else {
      const x1 = cx + effectiveR * Math.cos(rad1);
      const y1 = cy + effectiveR * Math.sin(rad1);
      const x2 = cx + effectiveR * Math.cos(rad2);
      const y2 = cy + effectiveR * Math.sin(rad2);

      const x3 = cx + innerR * Math.cos(rad2);
      const y3 = cy + innerR * Math.sin(rad2);
      const x4 = cx + innerR * Math.cos(rad1);
      const y4 = cy + innerR * Math.sin(rad1);

      const largeArc = angleDelta > 180 ? 1 : 0;
      path = `M ${x1} ${y1} A ${effectiveR} ${effectiveR} 0 ${largeArc} 1 ${x2} ${y2} L ${x3} ${y3} A ${innerR} ${innerR} 0 ${largeArc} 0 ${x4} ${y4} Z`;
    }

    acc.push({
      ...slice,
      idx,
      fraction,
      percentage: Math.round(fraction * 100),
      path,
      isHovered,
      accumulatedAngle: endAngle,
    });

    return acc;
  }, []);


  const activeSlice = hoveredIdx !== null ? validSlices[hoveredIdx] : null;
  const activePct = activeSlice && chartTotal > 0 ? Math.round((activeSlice.count / chartTotal) * 100) : null;

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: '300px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {icon}
          <h2 style={{ fontSize: '1rem', fontWeight: '700', color: '#0f172a', margin: 0 }}>
            {title}
          </h2>
        </div>
        {viewAllLink ? (
          <Link href={viewAllLink} style={{ fontSize: '0.775rem', color: '#2563eb', fontWeight: '600', textDecoration: 'none' }}>
            View all &rarr;
          </Link>
        ) : (
          <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600' }}>
            {total} total
          </span>
        )}
      </div>

      {validSlices.length === 0 ? (
        <div style={{ color: '#64748b', fontSize: '0.85rem', padding: '36px 0', textAlign: 'center' }}>
          No records logged yet.
        </div>
      ) : (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-around',
            gap: '20px',
            flexWrap: 'wrap',
            flex: 1,
            padding: '8px 0',
          }}
        >
          {/* Pie / Donut SVG Graphic */}
          <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
            <svg
              width={size}
              height={size}
              viewBox={`0 0 ${size} ${size}`}
              style={{ overflow: 'visible', cursor: 'pointer' }}
            >
              {slicesWithArcs.map((s) => (
                <path
                  key={s.label}
                  d={s.path}
                  fill={s.color}
                  stroke="#ffffff"
                  strokeWidth="2.5"
                  opacity={hoveredIdx === null || hoveredIdx === s.idx ? 1 : 0.45}
                  style={{
                    transition: 'transform 0.15s ease, opacity 0.15s ease, filter 0.15s ease',
                    filter: s.isHovered ? 'drop-shadow(0 2px 6px rgba(0,0,0,0.18))' : 'none',
                  }}
                  onMouseEnter={() => setHoveredIdx(s.idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                />
              ))}

              {/* Center Metrics Display */}
              <text
                x={cx}
                y={cy - 10}
                textAnchor="middle"
                style={{
                  fontSize: '0.675rem',
                  fontWeight: '700',
                  fill: '#64748b',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  pointerEvents: 'none',
                }}
              >
                {activeSlice ? (activeSlice.label.length > 13 ? activeSlice.label.substring(0, 11) + '…' : activeSlice.label) : 'Total'}
              </text>
              <text
                x={cx}
                y={cy + 12}
                textAnchor="middle"
                style={{
                  fontSize: '1.35rem',
                  fontWeight: '800',
                  fill: '#0f172a',
                  letterSpacing: '-0.02em',
                  pointerEvents: 'none',
                }}
              >
                {activeSlice ? activeSlice.count : total}
              </text>
              <text
                x={cx}
                y={cy + 26}
                textAnchor="middle"
                style={{
                  fontSize: '0.675rem',
                  fontWeight: '600',
                  fill: activeSlice ? activeSlice.color : '#94a3b8',
                  pointerEvents: 'none',
                }}
              >
                {activeSlice ? `${activePct}%` : 'Plots'}
              </text>
            </svg>
          </div>

          {/* Legend and stats */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1, minWidth: '170px' }}>
            {data.map((item) => {
              const sliceIdx = validSlices.findIndex((s) => s.label === item.label);
              const isHovered = hoveredIdx === sliceIdx && sliceIdx !== -1;
              const pct = chartTotal > 0 ? Math.round((item.count / chartTotal) * 100) : 0;

              return (
                <div
                  key={item.label}
                  onMouseEnter={() => sliceIdx !== -1 && setHoveredIdx(sliceIdx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '6px 8px',
                    borderRadius: '8px',
                    background: isHovered ? '#f1f5f9' : 'transparent',
                    cursor: sliceIdx !== -1 ? 'pointer' : 'default',
                    transition: 'background 0.15s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                    <span
                      style={{
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        background: item.color,
                        flexShrink: 0,
                        boxShadow: isHovered ? `0 0 0 3px ${item.color}33` : 'none',
                        transition: 'box-shadow 0.15s ease',
                      }}
                    />
                    <span
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: isHovered ? '700' : '600',
                        color: isHovered ? '#0f172a' : '#334155',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {item.label}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0, paddingLeft: '8px' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#0f172a' }}>
                      {item.count}
                    </span>
                    <span style={{ fontSize: '0.725rem', color: '#94a3b8', fontWeight: '500', minWidth: '34px', textAlign: 'right' }}>
                      {pct}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

let cachedDashboardStats: Stats | null = null;

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(cachedDashboardStats);
  const [loading, setLoading] = useState(!cachedDashboardStats);

  useEffect(() => {
    fetch('/api/stats')
      .then((r) => r.json())
      .then((data) => {
        cachedDashboardStats = data;
        setStats(data);
      })
      .finally(() => setLoading(false));
  }, []);

  const clearCount = stats?.statsByStatus.find((s) => s.plotStatus?.toLowerCase().includes('clear'))?._count.id || 0;
  const clearPercent = stats?.total ? Math.round((clearCount / stats.total) * 100) : 0;

  const fencedCount = stats?.statsByFencing?.find((s) => s.fencingStatus?.toLowerCase() === 'fenced')?._count.id || 0;
  const fencedPercent = stats?.total ? Math.round((fencedCount / stats.total) * 100) : 0;

  return (
    <AppLayout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
        {/* Executive Header Banner */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
            border: '1px solid #e2e8f0',
            borderRadius: '16px',
            padding: '24px 28px',
            boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
              <h1 style={{ fontSize: '1.65rem', fontWeight: '800', color: '#0f172a', margin: 0, letterSpacing: '-0.03em' }}>
                Estate Overview
              </h1>
              <span
                style={{
                  background: '#eff6ff',
                  color: '#2563eb',
                  border: '1px solid #bfdbfe',
                  borderRadius: '9999px',
                  padding: '2px 8px',
                  fontSize: '0.725rem',
                  fontWeight: '700',
                  letterSpacing: '0.04em',
                }}
              >
                LIVE DASHBOARD
              </span>
            </div>
            <p style={{ color: '#64748b', margin: 0, fontSize: '0.9rem', fontWeight: '400' }}>
              Real-time plot inventory, perimeter fencing records, and venture portfolios.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link href="/plots/new" className="btn btn-primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add New Plot
            </Link>
            <Link href="/plots" className="btn btn-secondary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              Search Directory
            </Link>
          </div>
        </div>

        {loading ? (
          <div
            style={{
              padding: '60px 20px',
              textAlign: 'center',
              background: 'white',
              borderRadius: '16px',
              border: '1px solid #e2e8f0',
              color: '#64748b',
            }}
          >
            <div style={{ display: 'inline-block', width: '32px', height: '32px', border: '3px solid #e2e8f0', borderTopColor: '#2563eb', borderRadius: '50%', animation: 'spin 0.8s linear infinite', marginBottom: '12px' }} />
            <div style={{ fontWeight: '600', color: '#1e293b' }}>Loading records & statistics...</div>
          </div>
        ) : stats ? (
          <>
            {/* Top Stat Cards Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '16px',
              }}
            >
              {/* Stat 1: Total Plots */}
              <div
                className="card"
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  background: 'linear-gradient(135deg, #ffffff 0%, #f0f7ff 100%)',
                  border: '1px solid #dbeafe',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#1e40af', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Total Inventory
                  </span>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      background: 'rgba(37, 99, 235, 0.12)',
                      color: '#2563eb',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="18" height="18" x="3" y="3" rx="2" />
                      <path d="M3 9h18" />
                      <path d="M9 21V9" />
                    </svg>
                  </div>
                </div>
                <div style={{ fontSize: '2.25rem', fontWeight: '800', color: '#0f172a', lineHeight: 1.1, letterSpacing: '-0.03em' }}>
                  {stats.total}
                </div>
                <div style={{ marginTop: '8px', fontSize: '0.8rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ color: '#16a34a', fontWeight: '700' }}>100%</span>
                  <span>Registered colony parcels</span>
                </div>
              </div>

              {/* Stat 2: Clear Status */}
              <div
                className="card"
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  background: 'linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)',
                  border: '1px solid #dcfce7',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#166534', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Clear Title Plots
                  </span>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      background: 'rgba(22, 163, 74, 0.12)',
                      color: '#16a34a',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </div>
                </div>
                <div style={{ fontSize: '2.25rem', fontWeight: '800', color: '#0f172a', lineHeight: 1.1, letterSpacing: '-0.03em' }}>
                  {clearCount}
                </div>
                <div style={{ marginTop: '8px', fontSize: '0.8rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ color: '#16a34a', fontWeight: '700' }}>{clearPercent}%</span>
                  <span>verified dispute-free</span>
                </div>
              </div>

              {/* Stat 3: Fencing Security */}
              <div
                className="card"
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  background: 'linear-gradient(135deg, #ffffff 0%, #faf5ff 100%)',
                  border: '1px solid #f3e8ff',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#6b21a8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Fenced Plots
                  </span>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      background: 'rgba(147, 51, 234, 0.12)',
                      color: '#9333ea',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                    </svg>
                  </div>
                </div>
                <div style={{ fontSize: '2.25rem', fontWeight: '800', color: '#0f172a', lineHeight: 1.1, letterSpacing: '-0.03em' }}>
                  {fencedCount}
                </div>
                <div style={{ marginTop: '8px', fontSize: '0.8rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ color: '#9333ea', fontWeight: '700' }}>{fencedPercent}%</span>
                  <span>protected perimeter</span>
                </div>
              </div>

              {/* Stat 4: Ventures Covered */}
              <div
                className="card"
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  background: 'linear-gradient(135deg, #ffffff 0%, #fff7ed 100%)',
                  border: '1px solid #ffedd5',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#9a3412', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Active Ventures
                  </span>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      background: 'rgba(234, 88, 12, 0.12)',
                      color: '#ea580c',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                  </div>
                </div>
                <div style={{ fontSize: '2.25rem', fontWeight: '800', color: '#0f172a', lineHeight: 1.1, letterSpacing: '-0.03em' }}>
                  {stats.statsByVenture.length}
                </div>
                <div style={{ marginTop: '8px', fontSize: '0.8rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ color: '#ea580c', fontWeight: '700' }}>Colony Zones</span>
                  <span>configured</span>
                </div>
              </div>
            </div>

            {/* In-depth Analytics Breakdown Section - Interactive Pie Charts */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
                gap: '20px',
              }}
            >
              {/* Fence Status Breakdown Pie Chart */}
              <DonutPieChart
                title="Fence Status Breakdown"
                total={stats.total}
                data={(stats.statsByFencing || []).map((f) => ({
                  label: f.fencingStatus || 'Not Specified',
                  count: f._count.id,
                  color: getFenceColor(f.fencingStatus),
                }))}
                icon={
                  <div
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '6px',
                      background: '#eff6ff',
                      color: '#2563eb',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                    </svg>
                  </div>
                }
              />

              {/* Plot Status Health Pie Chart */}
              <DonutPieChart
                title="Plot Status Health"
                total={stats.total}
                viewAllLink="/plots"
                data={stats.statsByStatus.map((s) => ({
                  label: s.plotStatus || 'Unknown',
                  count: s._count.id,
                  color: getPlotHealthColor(s.plotStatus),
                }))}
                icon={
                  <div
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '6px',
                      background: '#ecfdf5',
                      color: '#059669',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                    </svg>
                  </div>
                }
              />
            </div>

            {/* Box 3: Venture Distribution Table */}
            {stats.statsByVenture.length > 0 && (
              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div>
                    <h2 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#0f172a', margin: 0 }}>
                      Venture Layout Distribution
                    </h2>
                    <p style={{ color: '#64748b', fontSize: '0.8rem', margin: '4px 0 0 0' }}>
                      Breakdown of registered plots across colony ventures
                    </p>
                  </div>
                  <Link href="/plots" className="btn btn-secondary btn-sm">
                    Filter by Venture
                  </Link>
                </div>

                <div className="data-table-wrapper">
                  <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Venture Name</th>
                          <th style={{ width: '180px' }}>Inventory Share</th>
                          <th style={{ textAlign: 'right' }}>Plot Count</th>
                          <th style={{ textAlign: 'right', width: '120px' }}>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {stats.statsByVenture.map((v) => {
                          const count = v._count.id;
                          const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
                          return (
                            <tr key={v.venture || 'unknown'}>
                              <td>
                                <div style={{ fontWeight: '600', color: '#0f172a' }}>
                                  {v.venture || 'Unassigned Venture'}
                                </div>
                              </td>
                              <td>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                  <div style={{ flex: 1, height: '6px', background: '#f1f5f9', borderRadius: '9999px', overflow: 'hidden' }}>
                                    <div style={{ width: `${pct}%`, height: '100%', background: '#3b82f6', borderRadius: '9999px' }} />
                                  </div>
                                  <span style={{ fontSize: '0.75rem', fontWeight: '600', color: '#64748b', minWidth: '32px' }}>
                                    {pct}%
                                  </span>
                                </div>
                              </td>
                              <td style={{ textAlign: 'right', fontWeight: '700', color: '#0f172a' }}>
                                {count}
                              </td>
                              <td style={{ textAlign: 'right' }}>
                                {v.venture && (
                                  <Link
                                    href={`/plots?venture=${encodeURIComponent(v.venture)}`}
                                    style={{
                                      fontSize: '0.775rem',
                                      color: '#2563eb',
                                      fontWeight: '600',
                                      textDecoration: 'none',
                                    }}
                                  >
                                    View Plots &rarr;
                                  </Link>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="card" style={{ color: '#ef4444', borderColor: '#fecaca', background: '#fef2f2' }}>
            Failed to load dashboard statistics. Please ensure the server is running.
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </AppLayout>
  );
}
