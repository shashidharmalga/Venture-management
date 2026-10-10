'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import AppLayout from '@/components/AppLayout';
import { getStatusColor } from '@/lib/utils';

interface Stats {
  total: number;
  statsByStatus: Array<{ plotStatus: string | null; _count: { id: number } }>;
  statsByVenture: Array<{ venture: string | null; _count: { id: number } }>;
  statsByFencing?: Array<{ fencingStatus: string | null; _count: { id: number } }>;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/stats')
      .then((r) => r.json())
      .then(setStats)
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

            {/* Quick Action Navigation Tiles */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <h2 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#0f172a', margin: 0, letterSpacing: '-0.02em' }}>
                  Quick Operations
                </h2>
                <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Fast shortcuts to common workflows</span>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                  gap: '14px',
                }}
              >
                <Link
                  href="/plots"
                  className="card card-interactive"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '18px 20px',
                    borderColor: '#e2e8f0',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        background: '#eff6ff',
                        color: '#2563eb',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.3-4.3" />
                      </svg>
                    </div>
                    <div>
                      <div style={{ fontWeight: '700', color: '#0f172a', fontSize: '0.95rem' }}>Plot Search</div>
                      <div style={{ color: '#64748b', fontSize: '0.75rem' }}>Filter by survey, owner, & status</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#2563eb', fontSize: '0.8rem', fontWeight: '600', marginTop: '6px' }}>
                    Explore records &rarr;
                  </div>
                </Link>

                <Link
                  href="/plots/new"
                  className="card card-interactive"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '18px 20px',
                    borderColor: '#e2e8f0',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        background: '#ecfdf5',
                        color: '#059669',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="16" />
                        <line x1="8" y1="12" x2="16" y2="12" />
                      </svg>
                    </div>
                    <div>
                      <div style={{ fontWeight: '700', color: '#0f172a', fontSize: '0.95rem' }}>Add New Plot</div>
                      <div style={{ color: '#64748b', fontSize: '0.75rem' }}>Register ownership & fence state</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#059669', fontSize: '0.8rem', fontWeight: '600', marginTop: '6px' }}>
                    Create plot entry &rarr;
                  </div>
                </Link>

                <Link
                  href="/import"
                  className="card card-interactive"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '18px 20px',
                    borderColor: '#e2e8f0',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        background: '#fef3c7',
                        color: '#d97706',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                        <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                        <path d="M12 18v-6" />
                        <path d="m9 15 3-3 3 3" />
                      </svg>
                    </div>
                    <div>
                      <div style={{ fontWeight: '700', color: '#0f172a', fontSize: '0.95rem' }}>Import Excel</div>
                      <div style={{ color: '#64748b', fontSize: '0.75rem' }}>Batch upload master spreadsheets</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#d97706', fontSize: '0.8rem', fontWeight: '600', marginTop: '6px' }}>
                    Start upload wizard &rarr;
                  </div>
                </Link>

                <a
                  href="/api/export"
                  className="card card-interactive"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '18px 20px',
                    borderColor: '#e2e8f0',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        background: '#f1f5f9',
                        color: '#475569',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                    </div>
                    <div>
                      <div style={{ fontWeight: '700', color: '#0f172a', fontSize: '0.95rem' }}>Export Data</div>
                      <div style={{ color: '#64748b', fontSize: '0.75rem' }}>Download full directory in .xlsx</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#475569', fontSize: '0.8rem', fontWeight: '600', marginTop: '6px' }}>
                    Download file &rarr;
                  </div>
                </a>
              </div>
            </div>

            {/* In-depth Analytics Breakdown Section */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
                gap: '20px',
              }}
            >
              {/* Box 1: Perimeter & Fencing Status Tracker */}
              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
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
                    <h2 style={{ fontSize: '1rem', fontWeight: '700', color: '#0f172a', margin: 0 }}>
                      Fence Status Breakdown
                    </h2>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600' }}>
                    {stats.total} total
                  </span>
                </div>

                {stats.statsByFencing && stats.statsByFencing.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {stats.statsByFencing.map((f) => {
                      const count = f._count.id;
                      const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
                      return (
                        <div key={f.fencingStatus || 'unspecified'}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                            <span className={`badge ${getStatusColor(f.fencingStatus)}`} style={{ fontSize: '0.75rem' }}>
                              {f.fencingStatus || 'Not Specified'}
                            </span>
                            <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#0f172a' }}>
                              {count} <span style={{ color: '#94a3b8', fontWeight: '400', fontSize: '0.75rem' }}>({pct}%)</span>
                            </div>
                          </div>
                          <div style={{ width: '100%', height: '7px', background: '#f1f5f9', borderRadius: '9999px', overflow: 'hidden' }}>
                            <div
                              style={{
                                width: `${pct}%`,
                                height: '100%',
                                background: f.fencingStatus?.toLowerCase().includes('collapse') || f.fencingStatus?.toLowerCase().includes('damage')
                                  ? '#ef4444'
                                  : f.fencingStatus?.toLowerCase() === 'fenced'
                                  ? '#3b82f6'
                                  : '#f59e0b',
                                borderRadius: '9999px',
                                transition: 'width 0.4s ease',
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div style={{ color: '#64748b', fontSize: '0.85rem', padding: '16px 0' }}>
                    No fencing status information logged yet.
                  </div>
                )}
              </div>

              {/* Box 2: Plot Status Distribution */}
              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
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
                    <h2 style={{ fontSize: '1rem', fontWeight: '700', color: '#0f172a', margin: 0 }}>
                      Plot Status Health
                    </h2>
                  </div>
                  <Link href="/plots" style={{ fontSize: '0.775rem', color: '#2563eb', fontWeight: '600', textDecoration: 'none' }}>
                    View all &rarr;
                  </Link>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {stats.statsByStatus.map((s) => {
                    const count = s._count.id;
                    const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
                    return (
                      <div key={s.plotStatus || 'unknown'}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                          <span className={`badge ${getStatusColor(s.plotStatus)}`}>
                            {s.plotStatus || 'Unknown'}
                          </span>
                          <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#0f172a' }}>
                            {count} <span style={{ color: '#94a3b8', fontWeight: '400', fontSize: '0.75rem' }}>({pct}%)</span>
                          </div>
                        </div>
                        <div style={{ width: '100%', height: '7px', background: '#f1f5f9', borderRadius: '9999px', overflow: 'hidden' }}>
                          <div
                            style={{
                              width: `${pct}%`,
                              height: '100%',
                              background: s.plotStatus?.toLowerCase().includes('clear')
                                ? '#10b981'
                                : s.plotStatus?.toLowerCase().includes('encroach')
                                ? '#ef4444'
                                : '#3b82f6',
                              borderRadius: '9999px',
                              transition: 'width 0.4s ease',
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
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
