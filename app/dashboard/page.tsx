'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import AppLayout from '@/components/AppLayout';
import { getStatusColor } from '@/lib/utils';

interface Stats {
  total: number;
  statsByStatus: Array<{ plotStatus: string | null; _count: { id: number } }>;
  statsByVenture: Array<{ venture: string | null; _count: { id: number } }>;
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

  return (
    <AppLayout>
      <div style={{ maxWidth: '1100px' }}>
        {/* Header */}
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a', margin: 0 }}>
            Dashboard
          </h1>
          <p style={{ color: '#64748b', marginTop: '4px', fontSize: '0.9rem' }}>
            Overview of all plot records
          </p>
        </div>

        {loading ? (
          <div style={{ color: '#64748b', padding: '40px 0' }}>Loading statistics...</div>
        ) : stats ? (
          <>
            {/* Stat Cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
              gap: '12px',
              marginBottom: '24px',
            }}>
              <div className="card" style={{ borderLeft: '4px solid #3b82f6' }}>
                <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#1e40af' }}>
                  {stats.total}
                </div>
                <div style={{ color: '#64748b', fontSize: '0.85rem', marginTop: '4px' }}>
                  Total Plots
                </div>
              </div>

              {stats.statsByStatus.map((s) => (
                <div
                  key={s.plotStatus || 'unknown'}
                  className="card"
                  style={{ borderLeft: '4px solid #e2e8f0' }}
                >
                  <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#0f172a' }}>
                    {s._count.id}
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <span className={`badge ${getStatusColor(s.plotStatus)}`}>
                      {s.plotStatus || 'Unknown'}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div style={{ marginBottom: '28px' }}>
              <h2 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '12px', color: '#0f172a' }}>
                Quick Actions
              </h2>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <Link href="/plots" className="btn btn-primary">
                  🔍 Search Plots
                </Link>
                <Link href="/plots/new" className="btn btn-secondary">
                  ➕ Add Plot
                </Link>
                <Link href="/import" className="btn btn-secondary">
                  📥 Import Excel
                </Link>
                <a href="/api/export" className="btn btn-secondary">
                  📤 Export Excel
                </a>
              </div>
            </div>

            {/* Venture Breakdown */}
            {stats.statsByVenture.length > 0 && (
              <div className="card">
                <h2 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '16px', color: '#0f172a' }}>
                  Plots by Venture
                </h2>
                <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Venture</th>
                        <th style={{ textAlign: 'right' }}>Count</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.statsByVenture.map((v) => (
                        <tr key={v.venture || 'unknown'}>
                          <td>{v.venture || '—'}</td>
                          <td style={{ textAlign: 'right', fontWeight: '600' }}>{v._count.id}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        ) : (
          <div style={{ color: '#ef4444' }}>Failed to load statistics.</div>
        )}
      </div>
    </AppLayout>
  );
}
