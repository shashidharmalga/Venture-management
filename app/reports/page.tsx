'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import AppLayout from '@/components/AppLayout';
import { getStatusColor } from '@/lib/utils';

interface Stats {
  total: number;
  statsByStatus: { plotStatus: string | null; _count: { id: number } }[];
  statsByVenture: { venture: string | null; _count: { id: number } }[];
}

export default function ReportsPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/stats')
      .then((r) => r.json())
      .then((data) => { setStats(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <AppLayout>
        <div style={{ color: '#64748b', padding: '40px 0' }}>Loading reports...</div>
      </AppLayout>
    );
  }

  if (!stats) {
    return (
      <AppLayout>
        <div style={{ color: '#ef4444', padding: '20px 0' }}>Failed to load stats.</div>
      </AppLayout>
    );
  }

  const maxStatusCount = Math.max(...stats.statsByStatus.map((s) => s._count.id), 1);
  const maxVentureCount = Math.max(...stats.statsByVenture.map((v) => v._count.id), 1);

  return (
    <AppLayout>
      <div style={{ maxWidth: '900px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a', margin: 0 }}>
              📋 Reports & Statistics
            </h1>
            <p style={{ color: '#64748b', marginTop: '4px', fontSize: '0.875rem' }}>
              Summary of all {stats.total} plot records
            </p>
          </div>
          <a href="/api/export" className="btn btn-secondary btn-sm">
            📤 Export All to Excel
          </a>
        </div>

        {/* Summary cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '12px', marginBottom: '24px' }}>
          <div className="card" style={{ textAlign: 'center', padding: '16px 12px' }}>
            <div style={{ fontSize: 'clamp(1.6rem, 5vw, 2.5rem)', fontWeight: '800', color: '#1e40af' }}>{stats.total}</div>
            <div style={{ color: '#64748b', fontWeight: '600', fontSize: '0.78rem', marginTop: '4px' }}>TOTAL PLOTS</div>
          </div>
          <div className="card" style={{ textAlign: 'center', padding: '16px 12px' }}>
            <div style={{ fontSize: 'clamp(1.6rem, 5vw, 2.5rem)', fontWeight: '800', color: '#15803d' }}>
              {stats.statsByStatus.find((s) => s.plotStatus?.toLowerCase().includes('clear'))?._count.id || 0}
            </div>
            <div style={{ color: '#64748b', fontWeight: '600', fontSize: '0.78rem', marginTop: '4px' }}>CLEAR PLOTS</div>
          </div>
          <div className="card" style={{ textAlign: 'center', padding: '16px 12px' }}>
            <div style={{ fontSize: 'clamp(1.6rem, 5vw, 2.5rem)', fontWeight: '800', color: '#b91c1c' }}>
              {stats.statsByStatus.find((s) => s.plotStatus?.toLowerCase().includes('encroach'))?._count.id || 0}
            </div>
            <div style={{ color: '#64748b', fontWeight: '600', fontSize: '0.78rem', marginTop: '4px' }}>ENCROACHED</div>
          </div>
        </div>

        {/* Status breakdown */}
        <div className="card" style={{ marginBottom: '24px' }}>
          <div style={{ fontWeight: '700', color: '#0f172a', marginBottom: '16px', fontSize: '1rem' }}>
            Plot Status Breakdown
          </div>
          {stats.statsByStatus.length === 0 ? (
            <div style={{ color: '#94a3b8' }}>No data</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {stats.statsByStatus.map((s) => (
                <div key={s.plotStatus}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span className={`badge ${getStatusColor(s.plotStatus)}`}>{s.plotStatus || '(None)'}</span>
                    <span style={{ fontWeight: '700', color: '#0f172a' }}>{s._count.id}</span>
                  </div>
                  <div style={{ background: '#f1f5f9', borderRadius: '9999px', height: '8px', overflow: 'hidden' }}>
                    <div style={{
                      width: `${(s._count.id / maxStatusCount) * 100}%`,
                      height: '100%',
                      background: s.plotStatus?.toLowerCase().includes('clear') ? '#22c55e'
                        : s.plotStatus?.toLowerCase().includes('encroach') ? '#ef4444'
                        : s.plotStatus?.toLowerCase().includes('disp') ? '#f97316'
                        : '#3b82f6',
                      borderRadius: '9999px',
                      transition: 'width 0.4s',
                    }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Venture breakdown */}
        <div className="card" style={{ marginBottom: '24px' }}>
          <div style={{ fontWeight: '700', color: '#0f172a', marginBottom: '16px', fontSize: '1rem' }}>
            Top 10 Ventures by Plot Count
          </div>
          {stats.statsByVenture.length === 0 ? (
            <div style={{ color: '#94a3b8' }}>No data</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {stats.statsByVenture.map((v) => (
                <div key={v.venture}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontSize: '0.875rem', color: '#374151', fontWeight: '500' }}>{v.venture || '(None)'}</span>
                    <span style={{ fontWeight: '700', color: '#0f172a' }}>{v._count.id}</span>
                  </div>
                  <div style={{ background: '#f1f5f9', borderRadius: '9999px', height: '8px', overflow: 'hidden' }}>
                    <div style={{
                      width: `${(v._count.id / maxVentureCount) * 100}%`,
                      height: '100%',
                      background: '#3b82f6',
                      borderRadius: '9999px',
                    }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick links */}
        <div className="card">
          <div style={{ fontWeight: '700', color: '#0f172a', marginBottom: '12px', fontSize: '1rem' }}>Quick Actions</div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link href="/plots" className="btn btn-secondary btn-sm">🔍 Search Plots</Link>
            <Link href="/plots/new" className="btn btn-primary btn-sm">➕ Add Plot</Link>
            <Link href="/import" className="btn btn-secondary btn-sm">📥 Import Excel</Link>
            <a href="/api/export" className="btn btn-secondary btn-sm">📤 Export Excel</a>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
