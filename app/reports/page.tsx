'use client';

import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import AppLayout from '@/components/AppLayout';
import { formatCurrency } from '@/lib/utils';

interface Stats {
  total: number;
  memberCount: number;
  notMemberCount: number;
  statsByStatus: { plotStatus: string | null; _count: { id: number } }[];
  statsByVenture: { venture: string | null; _count: { id: number } }[];
  statsByFencing?: { fencingStatus: string | null; _count: { id: number } }[];
  statsByLrs?: { lrsStatus: string | null; _count: { id: number } }[];
  membershipAmount?: number;
  surveyAmount?: number;
  othersAmount?: number;
  totalCollections?: number;
}

interface SliceItem {
  label: string;
  count: number;
  color: string;
  filterUrl?: string;
}

function ReportPieChart({
  title,
  subtitle,
  data,
  total,
  icon,
  size = 210,
  innerHoleRatio = 0.62,
}: {
  title: string;
  subtitle?: string;
  data: SliceItem[];
  total: number;
  icon?: React.ReactNode;
  size?: number;
  innerHoleRatio?: number;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const validSlices = data.filter((s) => s.count > 0);
  const chartTotal = validSlices.reduce((acc, s) => acc + s.count, 0) || total;

  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 16;
  const innerR = r * innerHoleRatio;

  const slicesWithArcs = validSlices.reduce<
    Array<{
      label: string;
      count: number;
      color: string;
      filterUrl?: string;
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
    const effectiveR = isHovered ? r + 5 : r;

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
    <div className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '18px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {icon}
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0f172a', margin: 0 }}>
              {title}
            </h3>
          </div>
          {subtitle && (
            <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '0.85rem' }}>
              {subtitle}
            </p>
          )}
        </div>
        <span style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: '600', background: '#f1f5f9', padding: '3px 8px', borderRadius: '6px' }}>
          {chartTotal} plots
        </span>
      </div>

      {/* Chart and Legend Layout */}
      {validSlices.length === 0 ? (
        <div style={{ color: '#94a3b8', textAlign: 'center', padding: '40px 0' }}>No records recorded</div>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
          {/* SVG Pie / Donut */}
          <div style={{ position: 'relative', width: size, height: size, flexShrink: 0, margin: '0 auto' }}>
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
              {slicesWithArcs.map((slice) => (
                <path
                  key={slice.label}
                  d={slice.path}
                  fill={slice.color}
                  stroke="#ffffff"
                  strokeWidth="2.5"
                  onMouseEnter={() => setHoveredIdx(slice.idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  style={{
                    cursor: 'pointer',
                    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                    filter: slice.isHovered ? 'drop-shadow(0 4px 8px rgba(0,0,0,0.18))' : 'none',
                    transformOrigin: `${cx}px ${cy}px`,
                  }}
                />
              ))}

              {/* Center Callout */}
              <text
                x={cx}
                y={cy - 12}
                textAnchor="middle"
                style={{
                  fontSize: '0.72rem',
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
                y={cy + 13}
                textAnchor="middle"
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '800',
                  fill: '#0f172a',
                  letterSpacing: '-0.02em',
                  pointerEvents: 'none',
                }}
              >
                {activeSlice ? activeSlice.count : chartTotal}
              </text>
              <text
                x={cx}
                y={cy + 29}
                textAnchor="middle"
                style={{
                  fontSize: '0.72rem',
                  fontWeight: '700',
                  fill: activeSlice
                    ? (activeSlice.color === '#eab308' ? '#a16207' : activeSlice.color)
                    : '#94a3b8',
                  pointerEvents: 'none',
                }}
              >
                {activeSlice ? `${activePct}% of total` : 'Records'}
              </text>
            </svg>
          </div>

          {/* Interactive Legend List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1, minWidth: '220px' }}>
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
                    padding: '7px 10px',
                    borderRadius: '8px',
                    background: isHovered ? '#f1f5f9' : 'transparent',
                    border: isHovered ? '1px solid #e2e8f0' : '1px solid transparent',
                    cursor: sliceIdx !== -1 ? 'pointer' : 'default',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                    <span
                      style={{
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        backgroundColor: item.color,
                        flexShrink: 0,
                      }}
                    />
                    <span
                      style={{
                        fontSize: '0.85rem',
                        fontWeight: isHovered ? '700' : '600',
                        color: '#1e293b',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {item.label}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
                    <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '600' }}>
                      {pct}%
                    </span>
                    <span
                      style={{
                        fontWeight: '800',
                        color:
                          item.color === '#eab308'
                            ? '#854d0e'
                            : item.color === '#4ade80'
                            ? '#166534'
                            : item.color,
                        backgroundColor: `${item.color}25`,
                        border: `1px solid ${item.color}50`,
                        fontSize: '0.85rem',
                        minWidth: '32px',
                        textAlign: 'center',
                        padding: '2px 8px',
                        borderRadius: '6px',
                      }}
                    >
                      {item.count}
                    </span>
                    {item.filterUrl && (
                      <Link
                        href={item.filterUrl}
                        className="no-print"
                        style={{
                          fontSize: '0.75rem',
                          color: '#2563eb',
                          fontWeight: '600',
                          textDecoration: 'none',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          background: '#eff6ff',
                        }}
                      >
                        Filter →
                      </Link>
                    )}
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

// Module-level client cache for instant screen transitions
let cachedReportsStats: Stats | null = null;

const STATUS_COLOR_MAP: Record<string, string> = {
  clear: '#10b981',
  vacant: '#3b82f6',
  encroached: '#ef4444',
  encroach: '#ef4444',
  dispute: '#f97316',
  cut: '#fb923c',
  'cut plot': '#fb923c',
  're-sale': '#06b6d4',
  pending: '#f59e0b',
};

const VENTURE_PALETTE = [
  '#2563eb', // Royal Blue
  '#10b981', // Emerald Green
  '#f59e0b', // Amber / Gold
  '#8b5cf6', // Violet / Purple
  '#ec4899', // Pink / Magenta
  '#06b6d4', // Bright Cyan
  '#f97316', // Sunset Orange
  '#14b8a6', // Teal
  '#6366f1', // Indigo
  '#84cc16', // Lime Green
  '#e11d48', // Crimson Red
  '#64748b', // Slate Gray
];

export default function ReportsPage() {
  const [stats, setStats] = useState<Stats | null>(cachedReportsStats);
  const [loading, setLoading] = useState(!cachedReportsStats);
  const [activeTab, setActiveTab] = useState<'overview' | 'membership' | 'status' | 'ventures'>('overview');
  const [refreshing, setRefreshing] = useState(false);

  const fetchStats = (isManual = false) => {
    if (isManual) setRefreshing(true);
    fetch('/api/stats')
      .then((r) => r.json())
      .then((data) => {
        cachedReportsStats = data;
        setStats(data);
        setLoading(false);
        setRefreshing(false);
      })
      .catch(() => {
        setLoading(false);
        setRefreshing(false);
      });
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const clearCount = useMemo(() => {
    return stats?.statsByStatus.find((s) => s.plotStatus?.toLowerCase().includes('clear'))?._count.id || 0;
  }, [stats]);

  const encroachedCount = useMemo(() => {
    return stats?.statsByStatus.find((s) => s.plotStatus?.toLowerCase().includes('encroach'))?._count.id || 0;
  }, [stats]);

  const memberPercent = stats?.total && stats.total > 0 ? Math.round(((stats.memberCount || 0) / stats.total) * 100) : 0;
  const notMemberPercent = stats?.total && stats.total > 0 ? Math.round(((stats.notMemberCount || 0) / stats.total) * 100) : 0;
  const clearPercent = stats?.total && stats.total > 0 ? Math.round((clearCount / stats.total) * 100) : 0;

  // Pie chart datasets
  const membershipPieData: SliceItem[] = useMemo(() => {
    if (!stats) return [];
    return [
      {
        label: 'Members',
        count: stats.memberCount || 0,
        color: '#10b981',
        filterUrl: '/plots?followUp=MEMBER',
      },
      {
        label: 'Not Members (Follow-Up)',
        count: stats.notMemberCount || 0,
        color: '#f59e0b',
        filterUrl: '/plots?followUp=NOT_MEMBER',
      },
    ];
  }, [stats]);

  const statusPieData: SliceItem[] = useMemo(() => {
    if (!stats) return [];
    return stats.statsByStatus.map((s) => {
      const lower = (s.plotStatus || '').toLowerCase();
      let color = '#64748b';
      for (const [key, val] of Object.entries(STATUS_COLOR_MAP)) {
        if (lower.includes(key)) {
          color = val;
          break;
        }
      }
      return {
        label: s.plotStatus || '(Unspecified)',
        count: s._count.id,
        color,
        filterUrl: `/plots?plotStatus=${encodeURIComponent(s.plotStatus || '')}`,
      };
    });
  }, [stats]);

  const venturePieData: SliceItem[] = useMemo(() => {
    if (!stats) return [];
    let shamshabadCount = 0;
    let otherCount = 0;
    const SHAMSHABAD_YELLOWS = ['#eab308', '#facc15', '#ca8a04'];
    const OTHER_LIGHT_GREENS = ['#4ade80', '#86efac', '#34d399', '#a7f3d0'];

    return stats.statsByVenture.map((v) => {
      const rawName = (v.venture || '').trim();
      const label = rawName || '(Unspecified)';
      const lower = label.toLowerCase();

      let color: string;
      if (lower.includes('shamshabad')) {
        color = SHAMSHABAD_YELLOWS[shamshabadCount % SHAMSHABAD_YELLOWS.length];
        shamshabadCount++;
      } else {
        color = OTHER_LIGHT_GREENS[otherCount % OTHER_LIGHT_GREENS.length];
        otherCount++;
      }

      return {
        label,
        count: v._count.id,
        color,
        filterUrl: `/plots?venture=${encodeURIComponent(v.venture || '')}`,
      };
    });
  }, [stats]);

  const fencingPieData: SliceItem[] = useMemo(() => {
    if (!stats?.statsByFencing) return [];
    return stats.statsByFencing.map((f) => {
      const lower = (f.fencingStatus || '').toLowerCase();
      const color = lower === 'fenced'
        ? '#16a34a'
        : lower.includes('collapse') || lower.includes('damage')
        ? '#ef4444'
        : '#f59e0b';
      return {
        label: f.fencingStatus || 'Not Fenced',
        count: f._count.id,
        color,
      };
    });
  }, [stats]);

  const lrsPieData: SliceItem[] = useMemo(() => {
    if (!stats?.statsByLrs) return [];
    return stats.statsByLrs.map((l) => {
      const raw = (l.lrsStatus || '').trim().toLowerCase();
      const label = l.lrsStatus?.trim() || 'Not Applied';

      let color = '#94a3b8';
      if (raw === 'not applied' || raw.includes('not applied') || raw.includes('not_applied')) {
        color = '#64748b'; // Slate Grey (clearly distinct from Applied!)
      } else if (raw === 'applied') {
        color = '#2563eb'; // Royal Blue
      } else if (raw.includes('approved') || raw.includes('regularized')) {
        color = '#10b981'; // Emerald Green
      } else if (raw.includes('rejected')) {
        color = '#ef4444'; // Red
      } else if (raw.includes('l1')) {
        color = '#06b6d4'; // Cyan
      } else if (raw.includes('l2')) {
        color = '#f59e0b'; // Amber
      } else if (raw.includes('l3')) {
        color = '#ea580c'; // Deep Orange
      } else if (raw.includes('l4')) {
        color = '#8b5cf6'; // Violet
      } else if (raw.includes('pending')) {
        color = '#f59e0b'; // Amber
      }

      return {
        label,
        count: l._count.id,
        color,
        filterUrl: `/plots?lrsStatus=${encodeURIComponent(l.lrsStatus || '')}`,
      };
    });
  }, [stats]);

  if (loading && !stats) {
    return (
      <AppLayout>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#64748b' }}>
            <div style={{ width: '20px', height: '20px', border: '3px solid #cbd5e1', borderTopColor: '#2563eb', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
            <span>Loading executive reports and analytics...</span>
          </div>
          <style jsx>{`
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      </AppLayout>
    );
  }

  if (!stats) {
    return (
      <AppLayout>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 10px' }}>
          <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '24px', color: '#b91c1c' }}>
            <h3 style={{ margin: '0 0 8px', fontWeight: '700' }}>Failed to load reports</h3>
            <p style={{ margin: '0 0 16px', fontSize: '0.875rem', color: '#991b1b' }}>Could not retrieve database metrics. Please verify network connectivity and database state.</p>
            <button className="btn btn-secondary btn-sm" onClick={() => fetchStats(true)}>Try Again</button>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '40px' }}>
        {/* Executive Header Banner */}
        <div
          className="report-header"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '24px',
            flexWrap: 'wrap',
            gap: '16px',
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
            color: '#ffffff',
            borderRadius: '16px',
            padding: '24px 28px',
            boxShadow: '0 4px 20px -2px rgba(15, 23, 42, 0.25)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
              <span
                style={{
                  background: 'rgba(37, 99, 235, 0.3)',
                  border: '1px solid rgba(96, 165, 250, 0.4)',
                  color: '#93c5fd',
                  padding: '3px 9px',
                  borderRadius: '9999px',
                  fontSize: '0.725rem',
                  fontWeight: '700',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}
              >
                Executive Intelligence
              </span>
              <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>
                • Updated Live
              </span>
            </div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: '800', margin: 0, color: '#f8fafc', letterSpacing: '-0.02em' }}>
              Portfolio Reports & Follow-Up Analytics
            </h1>
            <p style={{ color: '#94a3b8', marginTop: '6px', fontSize: '0.875rem', margin: '6px 0 0' }}>
              Interactive visual distributions across {stats.total} plot registrations, membership status, and collections.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }} className="no-print">
            <button
              onClick={() => fetchStats(true)}
              className="btn"
              disabled={refreshing}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(8px)',
                cursor: refreshing ? 'not-allowed' : 'pointer',
              }}
              title="Refresh database counts"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ animation: refreshing ? 'spin 1s linear infinite' : 'none' }}>
                <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
              </svg>
              {refreshing ? 'Refreshing...' : 'Refresh'}
            </button>
            <button
              onClick={() => window.print()}
              className="btn"
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 6 2 18 2 18 9" />
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <rect width="12" height="8" x="6" y="14" />
              </svg>
              Print Report
            </button>
            <a
              href="/api/export"
              className="btn btn-primary"
              style={{
                boxShadow: '0 4px 14px rgba(37, 99, 235, 0.4)',
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Export Excel
            </a>
          </div>
        </div>

        {/* Tab Navigation Controls (No-Print) */}
        <div className="no-print" style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap', borderBottom: '1px solid #e2e8f0', paddingBottom: '12px' }}>
          <button
            onClick={() => setActiveTab('overview')}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: 'none',
              background: activeTab === 'overview' ? '#1e40af' : '#f1f5f9',
              color: activeTab === 'overview' ? '#ffffff' : '#475569',
              fontWeight: activeTab === 'overview' ? '600' : '500',
              fontSize: '0.875rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.15s ease',
            }}
          >
            <span>📊</span> Overview & Charts
          </button>
          <button
            onClick={() => setActiveTab('membership')}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: 'none',
              background: activeTab === 'membership' ? '#1e40af' : '#f1f5f9',
              color: activeTab === 'membership' ? '#ffffff' : '#475569',
              fontWeight: activeTab === 'membership' ? '600' : '500',
              fontSize: '0.875rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.15s ease',
            }}
          >
            <span>👥</span> Membership & Follow-Up
          </button>
          <button
            onClick={() => setActiveTab('status')}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: 'none',
              background: activeTab === 'status' ? '#1e40af' : '#f1f5f9',
              color: activeTab === 'status' ? '#ffffff' : '#475569',
              fontWeight: activeTab === 'status' ? '600' : '500',
              fontSize: '0.875rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.15s ease',
            }}
          >
            <span>🛡️</span> Legal & Status
          </button>
          <button
            onClick={() => setActiveTab('ventures')}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: 'none',
              background: activeTab === 'ventures' ? '#1e40af' : '#f1f5f9',
              color: activeTab === 'ventures' ? '#ffffff' : '#475569',
              fontWeight: activeTab === 'ventures' ? '600' : '500',
              fontSize: '0.875rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.15s ease',
            }}
          >
            <span>🗺️</span> Ventures & Compliance
          </button>
        </div>

        {/* Top 5 KPI Executive Summary Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          {/* Total Plots */}
          <div className="card" style={{ padding: '20px 18px', borderLeft: '4px solid #3b82f6' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Total Plot Inventory
                </div>
                <div style={{ fontSize: '2rem', fontWeight: '800', color: '#0f172a', marginTop: '6px', letterSpacing: '-0.02em' }}>
                  {stats.total}
                </div>
              </div>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="18" height="18" x="3" y="3" rx="2" />
                  <path d="M3 9h18" />
                  <path d="M9 21V9" />
                </svg>
              </div>
            </div>
            <div style={{ marginTop: '12px', fontSize: '0.8rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontWeight: '600', color: '#2563eb' }}>100%</span>
              <span>active recorded titles</span>
            </div>
          </div>

          {/* Members */}
          <div className="card" style={{ padding: '20px 18px', borderLeft: '4px solid #10b981' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Registered Members
                </div>
                <div style={{ fontSize: '2rem', fontWeight: '800', color: '#059669', marginTop: '6px', letterSpacing: '-0.02em' }}>
                  {stats.memberCount || 0}
                </div>
              </div>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#ecfdf5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <polyline points="16 11 18 13 22 9" />
                </svg>
              </div>
            </div>
            <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: '#059669', fontWeight: '700', background: '#ecfdf5', padding: '2px 6px', borderRadius: '4px' }}>
                {memberPercent}% of total
              </span>
              <Link href="/plots?followUp=MEMBER" className="no-print" style={{ fontSize: '0.78rem', color: '#2563eb', fontWeight: '600', textDecoration: 'none' }}>
                View Members →
              </Link>
            </div>
          </div>

          {/* Not Members / Follow Up */}
          <div className="card" style={{ padding: '20px 18px', borderLeft: '4px solid #f59e0b' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Follow-Up Pending
                </div>
                <div style={{ fontSize: '2rem', fontWeight: '800', color: '#d97706', marginTop: '6px', letterSpacing: '-0.02em' }}>
                  {stats.notMemberCount || 0}
                </div>
              </div>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#fffbeb', color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" x2="12" y1="8" y2="12" />
                  <line x1="12" x2="12.01" y1="16" y2="16" />
                </svg>
              </div>
            </div>
            <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: '#b45309', fontWeight: '700', background: '#fef3c7', padding: '2px 6px', borderRadius: '4px' }}>
                {notMemberPercent}% non-members
              </span>
              <Link href="/plots?followUp=NOT_MEMBER" className="no-print" style={{ fontSize: '0.78rem', color: '#d97706', fontWeight: '600', textDecoration: 'none' }}>
                Follow-Up List →
              </Link>
            </div>
          </div>

          {/* Clear Plots */}
          <div className="card" style={{ padding: '20px 18px', borderLeft: '4px solid #06b6d4' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Clear & Legal Plots
                </div>
                <div style={{ fontSize: '2rem', fontWeight: '800', color: '#0891b2', marginTop: '6px', letterSpacing: '-0.02em' }}>
                  {clearCount}
                </div>
              </div>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#ecfeff', color: '#0891b2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
            </div>
            <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: '#0e7490', fontWeight: '700', background: '#cffafe', padding: '2px 6px', borderRadius: '4px' }}>
                {clearPercent}% legal rate
              </span>
              <Link href="/plots?plotStatus=Clear" className="no-print" style={{ fontSize: '0.78rem', color: '#0891b2', fontWeight: '600', textDecoration: 'none' }}>
                View Clear →
              </Link>
            </div>
          </div>

          {/* Encroached / At Risk */}
          <div className="card" style={{ padding: '20px 18px', borderLeft: '4px solid #ef4444' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Encroached / At-Risk
                </div>
                <div style={{ fontSize: '2rem', fontWeight: '800', color: '#b91c1c', marginTop: '6px', letterSpacing: '-0.02em' }}>
                  {encroachedCount}
                </div>
              </div>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#fef2f2', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                  <line x1="12" x2="12" y1="9" y2="13" />
                  <line x1="12" x2="12.01" y1="17" y2="17" />
                </svg>
              </div>
            </div>
            <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: '#991b1b', fontWeight: '700', background: '#fee2e2', padding: '2px 6px', borderRadius: '4px' }}>
                Attention Required
              </span>
              <Link href="/plots?plotStatus=Encroached" className="no-print" style={{ fontSize: '0.78rem', color: '#b91c1c', fontWeight: '600', textDecoration: 'none' }}>
                Inspect →
              </Link>
            </div>
          </div>
        </div>

        {/* PIE CHART SECTION 1: Membership & Follow-Up Distribution */}
        {(activeTab === 'overview' || activeTab === 'membership') && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '24px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: '20px' }}>
              {/* Pie Chart: Membership */}
              <ReportPieChart
                title="Membership & Follow-Up Distribution"
                subtitle="Ratio of registered member owners vs plots requiring follow-up"
                data={membershipPieData}
                total={stats.total}
                icon={<span style={{ fontSize: '1.2rem' }}>👥</span>}
              />

              {/* Financial Realization Audit Card */}
              <div className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '1.2rem' }}>💰</span>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0f172a', margin: 0 }}>
                        Financial Realization Audit
                      </h3>
                    </div>
                    <span style={{ fontSize: '0.78rem', color: '#059669', fontWeight: '700', background: '#ecfdf5', padding: '3px 8px', borderRadius: '6px' }}>
                      Audit Active
                    </span>
                  </div>
                  <p style={{ margin: '0 0 20px', color: '#64748b', fontSize: '0.85rem' }}>
                    Cumulative funds collected through membership registration and digital survey verification fees.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase' }}>
                          Membership Registration Fees
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#059669', fontWeight: '500', marginTop: '2px' }}>
                          From {stats.memberCount} registered member plots
                        </div>
                      </div>
                      <div style={{ fontSize: '1.35rem', fontWeight: '800', color: '#0f172a' }}>
                        {formatCurrency(stats.membershipAmount || 0)}
                      </div>
                    </div>

                    <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase' }}>
                          Digital & On-Ground Survey Fees
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#2563eb', fontWeight: '500', marginTop: '2px' }}>
                          Verification and boundary clearance
                        </div>
                      </div>
                      <div style={{ fontSize: '1.35rem', fontWeight: '800', color: '#0f172a' }}>
                        {formatCurrency(stats.surveyAmount || 0)}
                      </div>
                    </div>

                    {(stats.othersAmount || 0) > 0 && (
                      <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <div style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase' }}>
                            Other Fees & Payments
                          </div>
                          <div style={{ fontSize: '0.78rem', color: '#d97706', fontWeight: '500', marginTop: '2px' }}>
                            Miscellaneous collections
                          </div>
                        </div>
                        <div style={{ fontSize: '1.35rem', fontWeight: '800', color: '#0f172a' }}>
                          {formatCurrency(stats.othersAmount || 0)}
                        </div>
                      </div>
                    )}

                    <div style={{ background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ color: '#1e40af', fontSize: '0.78rem', fontWeight: '700', textTransform: 'uppercase' }}>
                          Total Realized Collections
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#1d4ed8', fontWeight: '600', marginTop: '2px' }}>
                          Gross collection balance
                        </div>
                      </div>
                      <div style={{ fontSize: '1.6rem', fontWeight: '800', color: '#1e3a8a' }}>
                        {formatCurrency(stats.totalCollections || 0)}
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px', marginTop: '20px', flexWrap: 'wrap' }} className="no-print">
                  <Link href="/plots?followUp=MEMBER" className="btn btn-secondary btn-sm" style={{ flex: '1 1 140px', justifyContent: 'center' }}>
                    View Members ({stats.memberCount})
                  </Link>
                  <Link href="/plots?followUp=NOT_MEMBER" className="btn btn-primary btn-sm" style={{ flex: '1 1 140px', justifyContent: 'center', background: '#d97706', borderColor: '#d97706' }}>
                    Follow-Up Queue ({stats.notMemberCount})
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PIE CHART SECTION 2: Legal Classification & Venture Portfolios */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: '20px', marginBottom: '24px' }}>
          {/* Pie Chart: Status Breakdown */}
          {(activeTab === 'overview' || activeTab === 'status') && (
            <ReportPieChart
              title="Plot Status & Legal Classification"
              subtitle="Clear titles, disputes, encroachments, and vacancies"
              data={statusPieData}
              total={stats.total}
              icon={<span style={{ fontSize: '1.2rem' }}>🛡️</span>}
            />
          )}

          {/* Pie Chart: Top Ventures */}
          {(activeTab === 'overview' || activeTab === 'ventures') && (
            <ReportPieChart
              title="Venture Portfolio Share"
              subtitle="Concentration of plots across developer ventures"
              data={venturePieData}
              total={stats.total}
              icon={<span style={{ fontSize: '1.2rem' }}>🗺️</span>}
            />
          )}
        </div>

        {/* PIE CHART SECTION 3: Perimeter & Regulatory Compliance */}
        {(activeTab === 'overview' || activeTab === 'ventures') && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: '20px', marginBottom: '24px' }}>
            {/* Pie Chart: Fencing */}
            <ReportPieChart
              title="Boundary Fencing Compliance"
              subtitle="Physical protection & boundary infrastructure status"
              data={fencingPieData}
              total={stats.total}
              icon={<span style={{ fontSize: '1.2rem' }}>🏗️</span>}
            />

            {/* Pie Chart: LRS Regularization */}
            <ReportPieChart
              title="LRS Regularization Status"
              subtitle="Government layout regularisation compliance"
              data={lrsPieData}
              total={stats.total}
              icon={<span style={{ fontSize: '1.2rem' }}>📑</span>}
            />
          </div>
        )}

        {/* Quick Administrative Workflows (No-Print) */}
        <div className="card no-print" style={{ padding: '20px 24px', background: '#f8fafc', border: '1px solid #e2e8f0' }}>
          <div style={{ fontWeight: '700', color: '#0f172a', marginBottom: '12px', fontSize: '0.95rem' }}>
            Direct Administrative Workflows
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link href="/plots" className="btn btn-secondary btn-sm">🔍 Search & Filter Plots</Link>
            <Link href="/plots?followUp=MEMBER" className="btn btn-secondary btn-sm">👥 View All Members</Link>
            <Link href="/plots?followUp=NOT_MEMBER" className="btn btn-secondary btn-sm" style={{ color: '#b45309' }}>📞 Membership Follow-Up List</Link>
            <Link href="/plots/new" className="btn btn-primary btn-sm">➕ Add New Plot</Link>
            <Link href="/import" className="btn btn-secondary btn-sm">📥 Import Excel Data</Link>
            <a href="/api/export" className="btn btn-secondary btn-sm">📤 Download Excel Report</a>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @media print {
          .no-print,
          .sidebar,
          header,
          .app-layout > aside {
            display: none !important;
          }
          .app-layout,
          .main-content {
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
            background: #ffffff !important;
          }
          .card {
            box-shadow: none !important;
            border: 1px solid #cbd5e1 !important;
            break-inside: avoid !important;
          }
          .report-header {
            background: #0f172a !important;
            color: #ffffff !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>
    </AppLayout>
  );
}
