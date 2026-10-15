'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import AppLayout from '@/components/AppLayout';
import { getStatusColor } from '@/lib/utils';
import { PLOT_STATUS_OPTIONS, LRS_STATUS_OPTIONS } from '@/lib/constants';

function renderSortIcon(sortBy: string, sortOrder: string, field: string) {
  if (sortBy !== field) return <span style={{ color: '#cbd5e1' }}>↕</span>;
  return <span style={{ color: '#3b82f6' }}>{sortOrder === 'asc' ? '↑' : '↓'}</span>;
}


interface Plot {
  id: string;
  serialNumber: string;
  plotNumber: string;
  plotArea: string | null;
  venture: string | null;
  plotStatus: string | null;
  lrsStatus: string | null;
  digitalSurvey?: string | null;
  isMember?: boolean;
  membershipStatus?: string;
  owner: {
    ownerName: string;
    ownerMobile: string | null;
  } | null;
}

interface PaginationInfo {
  total: number;
  page: number;
  limit: number;
  pages: number;
}

// Module-level caches for instantaneous navigation
let cachedFiltersData: {
  plotStatuses: string[];
  ventures: string[];
  lrsStatuses: string[];
} | null = null;

let cachedPlotsData: {
  plots: Plot[];
  pagination: PaginationInfo | null;
  key: string;
} | null = null;

function PlotsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Read params from URL
  const q = searchParams.get('q') || '';
  const plotStatus = searchParams.get('plotStatus') || '';
  const venture = searchParams.get('venture') || '';
  const lrsStatus = searchParams.get('lrsStatus') || '';
  const followUp = searchParams.get('followUp') || '';
  const page = parseInt(searchParams.get('page') || '1');
  const sortBy = searchParams.get('sortBy') || 'serialNumber';
  const sortOrder = (searchParams.get('sortOrder') || 'asc') as 'asc' | 'desc';

  const currentCacheKey = `${q}|${plotStatus}|${venture}|${lrsStatus}|${followUp}|${page}|${sortBy}|${sortOrder}`;

  const [plots, setPlots] = useState<Plot[]>(() => {
    return cachedPlotsData && cachedPlotsData.key === currentCacheKey ? cachedPlotsData.plots : (cachedPlotsData?.plots || []);
  });
  const [pagination, setPagination] = useState<PaginationInfo | null>(() => {
    return cachedPlotsData && cachedPlotsData.key === currentCacheKey ? cachedPlotsData.pagination : (cachedPlotsData?.pagination || null);
  });
  const [loading, setLoading] = useState(plots.length === 0);
  const [filters, setFilters] = useState(() => cachedFiltersData || {
    plotStatuses: [...PLOT_STATUS_OPTIONS],
    ventures: [] as string[],
    lrsStatuses: [...LRS_STATUS_OPTIONS],
  });

  // Local search input
  const [searchInput, setSearchInput] = useState(q);

  useEffect(() => {
    let ignore = false;
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (plotStatus) params.set('plotStatus', plotStatus);
    if (venture) params.set('venture', venture);
    if (lrsStatus) params.set('lrsStatus', lrsStatus);
    if (followUp) params.set('followUp', followUp);
    params.set('page', String(page));
    params.set('sortBy', sortBy);
    params.set('sortOrder', sortOrder);

    // Only set loading if cache didn't have current key
    if (!cachedPlotsData || cachedPlotsData.key !== currentCacheKey) {
      setLoading(true);
    }

    fetch(`/api/plots?${params}`)
      .then((r) => r.json())
      .then((data) => {
        if (!ignore) {
          const newPlots = data.plots || [];
          setPlots(newPlots);
          setPagination(data.pagination || null);
          cachedPlotsData = {
            plots: newPlots,
            pagination: data.pagination || null,
            key: currentCacheKey,
          };
          setLoading(false);
        }
      })
      .catch(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [q, plotStatus, venture, lrsStatus, followUp, page, sortBy, sortOrder, currentCacheKey]);

  // Load filter options
  useEffect(() => {
    if (!cachedFiltersData) {
      fetch('/api/filters')
        .then((r) => r.json())
        .then((data) => {
          cachedFiltersData = data;
          setFilters(data);
        })
        .catch(() => {});
    }
  }, []);

  const applySearch = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (searchInput) params.set('q', searchInput);
    else params.delete('q');
    params.set('page', '1');
    router.push(`/plots?${params}`);
  };

  const applyFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    params.set('page', '1');
    router.push(`/plots?${params}`);
  };

  const resetAll = () => {
    setSearchInput('');
    router.push('/plots');
  };

  const setSort = (by: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (sortBy === by) {
      params.set('sortOrder', sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      params.set('sortBy', by);
      params.set('sortOrder', 'asc');
    }
    router.push(`/plots?${params}`);
  };

  const setPage = (p: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(p));
    router.push(`/plots?${params}`);
  };

  const handlePrint = (plotId: string) => {
    window.open(`/plots/${plotId}/print`, '_blank');
  };

  return (
    <AppLayout>
      <div style={{ maxWidth: '1200px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a', margin: 0 }}>
              Plot Records
            </h1>
            {pagination && (
              <p style={{ color: '#64748b', marginTop: '4px', fontSize: '0.875rem' }}>
                {pagination.total} total records
              </p>
            )}
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <Link href="/plots/new" className="btn btn-primary btn-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add Plot
            </Link>
            <a href="/api/export" className="btn btn-secondary btn-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Export
            </a>
          </div>
        </div>

        {/* Search + Filters */}
        <div className="card" style={{ marginBottom: '20px' }}>
          {/* Universal Search */}
          <div style={{ marginBottom: '14px' }}>
            <div style={{ position: 'relative' }}>
              <span style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#94a3b8',
                display: 'flex',
                alignItems: 'center',
              }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </span>
              <input
                type="text"
                className="form-input"
                style={{ paddingLeft: '38px', fontSize: '0.95rem' }}
                placeholder="Search by Plot No / Owner Name / Mobile / Survey No / Serial No..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && applySearch()}
              />
            </div>
          </div>

          {/* Filters row */}
          <div className="filters-row" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <select
              className="form-input filter-control"
              style={{ flex: '1 1 160px', minWidth: '140px' }}
              value={plotStatus}
              onChange={(e) => applyFilter('plotStatus', e.target.value)}
            >
              <option value="">Plot Status — All</option>
              {filters.plotStatuses.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>

            <select
              className="form-input filter-control"
              style={{ flex: '2 1 200px', minWidth: '160px' }}
              value={venture}
              onChange={(e) => applyFilter('venture', e.target.value)}
            >
              <option value="">Venture — All</option>
              {filters.ventures.map((v) => (
                <option key={v} value={v!}>{v}</option>
              ))}
            </select>

            <select
              className="form-input filter-control"
              style={{ flex: '1 1 160px', minWidth: '140px' }}
              value={lrsStatus}
              onChange={(e) => applyFilter('lrsStatus', e.target.value)}
            >
              <option value="">LRS Status — All</option>
              {filters.lrsStatuses.map((l) => (
                <option key={l} value={l!}>{l}</option>
              ))}
            </select>

            <select
              className="form-input filter-control"
              style={{ flex: '1 1 150px', minWidth: '135px' }}
              value={followUp}
              onChange={(e) => applyFilter('followUp', e.target.value)}
            >
              <option value="">Follow up — All</option>
              <option value="MEMBER">Member</option>
              <option value="NOT_MEMBER">Not Member</option>
            </select>

            <div style={{ display: 'flex', gap: '8px', flex: '1 1 auto', justifyContent: 'flex-end' }}>
              <button className="btn btn-primary btn-sm" style={{ flex: '1 1 auto', justifyContent: 'center' }} onClick={applySearch}>
                Search
              </button>
              <button className="btn btn-secondary btn-sm" style={{ flex: '1 1 auto', justifyContent: 'center' }} onClick={resetAll}>
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Results count */}
        {pagination && (
          <div style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '12px' }}>
            {pagination.total === 0
              ? 'No plots found matching your search.'
              : `Showing ${((page - 1) * 20) + 1}–${Math.min(page * 20, pagination.total)} of ${pagination.total} records`}
          </div>
        )}

        {/* Desktop Table */}
        <div className="desktop-table">
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th
                      style={{ cursor: 'pointer', userSelect: 'none' }}
                      onClick={() => setSort('serialNumber')}
                    >
                      Serial / Plot No {renderSortIcon(sortBy, sortOrder, 'serialNumber')}
                    </th>
                    <th
                      style={{ cursor: 'pointer', userSelect: 'none' }}
                      onClick={() => setSort('ownerName')}
                    >
                      Owner Name {renderSortIcon(sortBy, sortOrder, 'ownerName')}
                    </th>
                    <th>Mobile</th>
                    <th>Plot Area</th>
                    <th>Venture</th>
                    <th>Status</th>
                    <th>Follow up</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={8} style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
                        Searching...
                      </td>
                    </tr>
                  ) : plots.length === 0 ? (
                    <tr>
                      <td colSpan={8} style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
                        No plots found matching your search.
                      </td>
                    </tr>
                  ) : (
                    plots.map((plot) => (
                      <tr key={plot.id}>
                        <td>
                          <div style={{ fontWeight: '600', color: '#1e40af' }}>
                            {plot.plotNumber}
                          </div>
                          <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                            {plot.serialNumber}
                          </div>
                        </td>
                        <td style={{ fontWeight: '500' }}>
                          {plot.owner?.ownerName || '—'}
                        </td>
                        <td style={{ color: '#475569' }}>
                          {plot.owner?.ownerMobile || '—'}
                        </td>
                        <td style={{ color: '#475569' }}>
                          {plot.plotArea || '—'}
                        </td>
                        <td style={{ maxWidth: '180px' }}>
                          <div style={{ fontSize: '0.85rem', color: '#475569', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {plot.venture || '—'}
                          </div>
                        </td>
                        <td>
                          {plot.plotStatus ? (
                            <span className={`badge ${getStatusColor(plot.plotStatus)}`}>
                              {plot.plotStatus}
                            </span>
                          ) : (
                            <span style={{ color: '#94a3b8' }}>—</span>
                          )}
                        </td>
                        <td>
                          {plot.isMember ? (
                            <span
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                                padding: '3px 8px',
                                borderRadius: '9999px',
                                fontSize: '0.75rem',
                                fontWeight: '600',
                                background: '#ecfdf5',
                                color: '#065f46',
                                border: '1px solid #a7f3d0',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' }} />
                              Member
                            </span>
                          ) : (
                            <span
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                                padding: '3px 8px',
                                borderRadius: '9999px',
                                fontSize: '0.75rem',
                                fontWeight: '500',
                                background: '#f8fafc',
                                color: '#64748b',
                                border: '1px solid #e2e8f0',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#cbd5e1' }} />
                              Not Member
                            </span>
                          )}
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                            <Link
                              href={`/plots/${plot.id}`}
                              className="btn btn-secondary btn-sm"
                            >
                              View
                            </Link>
                            <button
                              className="btn btn-secondary btn-sm"
                              onClick={() => handlePrint(plot.id)}
                              title="Print receipt"
                            >
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="6 9 6 2 18 2 18 9" />
                                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                                <rect width="12" height="8" x="6" y="14" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="mobile-card">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>Searching...</div>
          ) : plots.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
              No plots found matching your search.
            </div>
          ) : (
            plots.map((plot) => (
              <div key={plot.id} className="card" style={{ marginBottom: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontWeight: '700', fontSize: '1.1rem', color: '#1e40af' }}>
                      Plot {plot.plotNumber}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '6px' }}>
                      {plot.serialNumber}
                    </div>
                    <div style={{ fontWeight: '600', color: '#0f172a' }}>
                      {plot.owner?.ownerName || '—'}
                    </div>
                    <div style={{ color: '#64748b', fontSize: '0.875rem' }}>
                      {plot.owner?.ownerMobile || ''}
                    </div>
                    <div style={{ color: '#64748b', fontSize: '0.875rem' }}>
                      {plot.plotArea || '—'}
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                    {plot.plotStatus && (
                      <span className={`badge ${getStatusColor(plot.plotStatus)}`}>
                        {plot.plotStatus}
                      </span>
                    )}
                    {plot.isMember ? (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          padding: '2px 8px',
                          borderRadius: '9999px',
                          fontSize: '0.725rem',
                          fontWeight: '600',
                          background: '#ecfdf5',
                          color: '#065f46',
                          border: '1px solid #a7f3d0',
                        }}
                      >
                        <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#10b981' }} />
                        Member
                      </span>
                    ) : (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          padding: '2px 8px',
                          borderRadius: '9999px',
                          fontSize: '0.725rem',
                          fontWeight: '500',
                          background: '#f8fafc',
                          color: '#64748b',
                          border: '1px solid #e2e8f0',
                        }}
                      >
                        <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#cbd5e1' }} />
                        Not Member
                      </span>
                    )}
                  </div>
                </div>
                <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
                  <Link href={`/plots/${plot.id}`} className="btn btn-primary btn-sm">
                    View Details
                  </Link>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => handlePrint(plot.id)}
                  >
                    🖨️ Print
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination */}
        {pagination && pagination.pages > 1 && (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '6px',
            marginTop: '20px',
            flexWrap: 'wrap',
          }}>
            <button
              className="btn btn-secondary btn-sm"
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
            >
              ← Prev
            </button>
            {Array.from({ length: Math.min(pagination.pages, 10) }, (_, i) => {
              const p = i + 1;
              return (
                <button
                  key={p}
                  className={`btn btn-sm ${page === p ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setPage(p)}
                >
                  {p}
                </button>
              );
            })}
            <button
              className="btn btn-secondary btn-sm"
              disabled={page >= pagination.pages}
              onClick={() => setPage(page + 1)}
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </AppLayout>
  );
}

export default function PlotsPage() {
  return (
    <Suspense fallback={<div style={{ padding: '40px', color: '#64748b' }}>Loading plots directory...</div>}>
      <PlotsPageContent />
    </Suspense>
  );
}
