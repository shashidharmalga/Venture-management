'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AppLayout from '@/components/AppLayout';
import { getStatusColor, formatDate, formatCurrency } from '@/lib/utils';

interface Payment {
  id: string;
  paymentType: string;
  payerName: string | null;
  referenceNumber: string | null;
  amount: string | number | null;
  bank: string | null;
  receiptDate: string | null;
  referenceImages?: string[];
}

interface Plot {
  id: string;
  serialNumber: string;
  plotNumber: string;
  plotArea: string | null;
  surveyNumber: string | null;
  venture: string | null;
  plotStatus: string | null;
  lrsStatus: string | null;
  fencingStatus: string | null;
  digitalSurvey: string | null;
  description?: string | null;
  remarks: string | null;
  createdAt: string;
  updatedAt: string;
  owner: {
    ownerName: string;
    ownerMobile: string | null;
    residentOf: string | null;
    representedBy: string | null;
    representativeMobile: string | null;
    relationWithOwner: string | null;
  } | null;
  saleInfo: {
    saleDeedNumber: string | null;
    saleDeedDate: string | null;
    registrationOffice: string | null;
    registeredAtSro?: string | null;
    saleCount: number | null;
  } | null;
  payments: Payment[];
}

function DetailItem({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="detail-item">
      <div className="detail-label">{label}</div>
      <div className="detail-value" style={{ wordBreak: 'break-word' }}>{value || '—'}</div>
    </div>
  );
}

export default function PlotDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [plot, setPlot] = useState<Plot | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [plotId, setPlotId] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    params.then(({ id }) => {
      setPlotId(id);
      fetch(`/api/plots/${id}`)
        .then((r) => {
          if (!r.ok) throw new Error('Not found');
          return r.json();
        })
        .then((data) => setPlot(data.plot))
        .catch(() => setError('Plot not found'))
        .finally(() => setLoading(false));
    });
  }, [params]);

  const handleDelete = async () => {
    setDeleting(true);
    const res = await fetch(`/api/plots/${plotId}`, { method: 'DELETE' });
    if (res.ok) {
      router.push('/plots');
    } else {
      setError('Delete failed. You may need admin privileges.');
      setDeleting(false);
      setDeleteConfirm(false);
    }
  };

  const totalPayment =
    plot?.payments.reduce((sum, p) => sum + (p.amount ? parseFloat(String(p.amount)) : 0), 0) || 0;

  if (loading) {
    return (
      <AppLayout>
        <div style={{ color: '#64748b', padding: '40px 0' }}>Loading plot details...</div>
      </AppLayout>
    );
  }

  if (error || !plot) {
    return (
      <AppLayout>
        <div style={{ color: '#ef4444', padding: '40px 0' }}>{error || 'Plot record not found'}</div>
        <Link href="/plots" className="btn btn-secondary" style={{ marginTop: '12px' }}>
          ← Back to Plot Search
        </Link>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div style={{ maxWidth: '960px' }} className="no-print">
        {/* Navigation & Action Controls */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '18px',
            flexWrap: 'wrap',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '0.875rem' }}>
            <Link href="/plots" style={{ color: '#1e40af', textDecoration: 'none', fontWeight: 500 }}>
              ← Plot Search
            </Link>
            <span>/</span>
            <span>Plot {plot.plotNumber}</span>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <Link href={`/plots/${plotId}/edit`} className="btn btn-secondary btn-sm">
              Edit
            </Link>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => window.open(`/plots/${plotId}/print`, '_blank')}
            >
              Print Receipt
            </button>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => setDeleteConfirm(true)}
            >
              Delete
            </button>
          </div>
        </div>

        {/* Delete Confirmation Box */}
        {deleteConfirm && (
          <div
            style={{
              background: '#fef2f2',
              border: '1px solid #fecaca',
              borderRadius: '6px',
              padding: '14px 18px',
              marginBottom: '16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ color: '#b91c1c', fontWeight: 600, fontSize: '0.9rem' }}>
              Are you sure you want to delete Plot {plot.plotNumber} ({plot.serialNumber})? This cannot be undone.
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn btn-danger btn-sm" onClick={handleDelete} disabled={deleting}>
                {deleting ? 'Deleting...' : 'Yes, Delete'}
              </button>
              <button className="btn btn-secondary btn-sm" onClick={() => setDeleteConfirm(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Formal Plot Header */}
        <div
          className="card"
          style={{
            marginBottom: '18px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            borderLeft: '4px solid var(--color-primary)',
          }}
        >
          <div>
            <div style={{ fontSize: '1.4rem', fontWeight: '700', color: '#0f172a' }}>
              Plot No: {plot.plotNumber}
            </div>
            <div style={{ color: '#475569', fontSize: '0.875rem', marginTop: '2px' }}>
              Serial Number: <span style={{ fontFamily: 'monospace', fontWeight: 600 }}>{plot.serialNumber}</span>
              {plot.venture ? <span> &nbsp;·&nbsp; {plot.venture}</span> : null}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {plot.plotStatus && (
              <span className={`badge ${getStatusColor(plot.plotStatus)}`} style={{ fontSize: '0.8rem', padding: '4px 12px' }}>
                Status: {plot.plotStatus}
              </span>
            )}
            {plot.lrsStatus && (
              <span className={`badge ${getStatusColor(plot.lrsStatus)}`} style={{ fontSize: '0.8rem', padding: '4px 12px' }}>
                LRS: {plot.lrsStatus}
              </span>
            )}
            {plot.fencingStatus && (
              <span className={`badge ${getStatusColor(plot.fencingStatus)}`} style={{ fontSize: '0.8rem', padding: '4px 12px' }}>
                Fence: {plot.fencingStatus}
              </span>
            )}
            {plot.digitalSurvey && (
              <span
                className={`badge ${
                  plot.digitalSurvey.toLowerCase() === 'done'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-yellow-100 text-yellow-700'
                }`}
                style={{ fontSize: '0.8rem', padding: '4px 12px' }}
              >
                Digital Survey: {plot.digitalSurvey}
              </span>
            )}
          </div>
        </div>

        {/* SECTION 1: Owner Details */}
        <div className="detail-section">
          <div className="detail-section-header">Owner Details</div>
          <div className="detail-grid">
            <DetailItem label="Plot Owner Name" value={plot.owner?.ownerName} />
            <DetailItem label="Plot Owner Mobile" value={plot.owner?.ownerMobile} />
            <DetailItem label="Resident Of" value={plot.owner?.residentOf} />
            <DetailItem label="Represented By" value={plot.owner?.representedBy} />
            <DetailItem label="Representative Mobile" value={plot.owner?.representativeMobile} />
            <DetailItem label="Relation with Plot Owner" value={plot.owner?.relationWithOwner} />
          </div>
        </div>

        {/* SECTION 2: Plot Details */}
        <div className="detail-section">
          <div className="detail-section-header">Plot Details</div>
          <div className="detail-grid">
            <DetailItem label="Serial Number" value={plot.serialNumber} />
            <DetailItem label="Plot Area" value={plot.plotArea} />
            <DetailItem label="Survey Number" value={plot.surveyNumber} />
            <DetailItem label="Venture / Colony" value={plot.venture} />
            <DetailItem
              label="Plot Status"
              value={
                plot.plotStatus ? (
                  <span className={`badge ${getStatusColor(plot.plotStatus)}`}>{plot.plotStatus}</span>
                ) : null
              }
            />
            <DetailItem
              label="LRS Status"
              value={
                plot.lrsStatus ? (
                  <span className={`badge ${getStatusColor(plot.lrsStatus)}`}>{plot.lrsStatus}</span>
                ) : null
              }
            />
            <DetailItem
              label="Fencing Status"
              value={
                plot.fencingStatus ? (
                  <span className={`badge ${getStatusColor(plot.fencingStatus)}`}>{plot.fencingStatus}</span>
                ) : null
              }
            />
            <DetailItem
              label="Digital Survey Status"
              value={
                plot.digitalSurvey ? (
                  <span
                    className={`badge ${
                      plot.digitalSurvey.toLowerCase() === 'done'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {plot.digitalSurvey}
                  </span>
                ) : (
                  'Not Done'
                )
              }
            />
            {plot.description && (
              <DetailItem label="Description" value={plot.description} />
            )}
          </div>
        </div>

        {/* SECTION 3: Sale / Registration Details */}
        <div className="detail-section">
          <div className="detail-section-header">Sale / Registration Details</div>
          <div className="detail-grid">
            <DetailItem label="Sale Deed Number" value={plot.saleInfo?.saleDeedNumber} />
            <DetailItem label="Sale Deed Registration Date" value={formatDate(plot.saleInfo?.saleDeedDate)} />
            <DetailItem
              label="Registered at SRO"
              value={plot.saleInfo?.registeredAtSro || plot.saleInfo?.registrationOffice || '—'}
            />
            <DetailItem label="Sale Count" value={plot.saleInfo?.saleCount} />
          </div>
        </div>

        {/* SECTION 4: Payment Details */}
        <div className="detail-section">
          <div className="detail-section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>Payment Details</span>
            {plot.payments.length > 0 && (
              <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 600, textTransform: 'none' }}>
                Total Paid: {formatCurrency(totalPayment)}
              </span>
            )}
          </div>
          {plot.payments.length === 0 ? (
            <div style={{ padding: '16px 20px', color: '#94a3b8' }}>No payment records found</div>
          ) : (
            <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }} className="data-table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Payment Type</th>
                    <th>Payer Name</th>
                    <th>Reference / UTR</th>
                    <th>Amount</th>
                    <th>Bank / Mode</th>
                    <th>Receipt Date</th>
                    <th>Payment Proof / Slips</th>
                  </tr>
                </thead>
                <tbody>
                  {plot.payments.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <span className={`badge ${
                          p.paymentType?.toLowerCase().includes('member')
                            ? 'bg-blue-100 text-blue-700'
                            : p.paymentType?.toLowerCase().includes('survey')
                            ? 'bg-purple-100 text-purple-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {p.paymentType === 'MEMBERSHIP' ? 'Membership' : p.paymentType === 'SURVEY' ? 'Survey' : p.paymentType}
                        </span>
                      </td>
                      <td>{p.payerName || '—'}</td>
                      <td style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>{p.referenceNumber || '—'}</td>
                      <td style={{ fontWeight: '600' }}>{p.amount ? formatCurrency(parseFloat(String(p.amount))) : '—'}</td>
                      <td style={{ fontSize: '0.875rem' }}>{p.bank || '—'}</td>
                      <td>{formatDate(p.receiptDate)}</td>
                      <td>
                        {p.referenceImages && p.referenceImages.length > 0 ? (
                          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                            {p.referenceImages.map((img, i) => (
                              <button
                                key={i}
                                type="button"
                                onClick={() => setSelectedImage(img)}
                                style={{
                                  border: '1px solid #cbd5e1',
                                  borderRadius: '4px',
                                  padding: 0,
                                  background: 'none',
                                  cursor: 'pointer',
                                  overflow: 'hidden',
                                  display: 'inline-block',
                                  verticalAlign: 'middle',
                                }}
                                title="Click to view full receipt"
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={img}
                                  alt={`Receipt ${i + 1}`}
                                  style={{ width: '42px', height: '36px', objectFit: 'cover', display: 'block' }}
                                />
                              </button>
                            ))}
                            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                              ({p.referenceImages.length})
                            </span>
                          </div>
                        ) : (
                          <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                  {plot.payments.length > 1 && (
                    <tr style={{ background: '#f8fafc', fontWeight: '700' }}>
                      <td colSpan={3} style={{ textAlign: 'right', paddingRight: '20px' }}>Total Amount</td>
                      <td>{formatCurrency(totalPayment)}</td>
                      <td colSpan={3}></td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Description Section */}
        {plot.description && (
          <div className="detail-section">
            <div className="detail-section-header">Plot Description</div>
            <div style={{ padding: '16px 20px', color: '#334155', lineHeight: '1.6', fontSize: '0.9rem', whiteSpace: 'pre-line' }}>
              {plot.description}
            </div>
          </div>
        )}

        {/* Remarks Section */}
        {plot.remarks && (
          <div className="detail-section">
            <div className="detail-section-header">Remarks / Notes</div>
            <div style={{ padding: '16px 20px', color: '#334155', lineHeight: '1.6', fontSize: '0.9rem', whiteSpace: 'pre-line' }}>
              {plot.remarks}
            </div>
          </div>
        )}

        {/* Record Audit Metadata */}
        <div style={{ color: '#94a3b8', fontSize: '0.75rem', marginTop: '16px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
          <div>Record ID: {plot.id}</div>
          <div>Created: {formatDate(plot.createdAt)} &nbsp;·&nbsp; Last updated: {formatDate(plot.updatedAt)}</div>
        </div>

        {/* Formal Image Viewer Modal */}
        {selectedImage && (
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.75)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000,
              padding: '20px',
            }}
            onClick={() => setSelectedImage(null)}
          >
            <div
              style={{
                position: 'relative',
                maxWidth: '90vw',
                maxHeight: '90vh',
                background: '#ffffff',
                borderRadius: '8px',
                padding: '12px',
                border: '1px solid #cbd5e1',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.25)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', paddingBottom: '6px', borderBottom: '1px solid #e2e8f0' }}>
                <span style={{ fontWeight: 600, fontSize: '0.9rem', color: '#0f172a' }}>Payment Reference Slip</span>
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    color: '#64748b',
                  }}
                >
                  ✕
                </button>
              </div>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedImage}
                alt="Receipt Slip"
                style={{
                  maxWidth: '100%',
                  maxHeight: '75vh',
                  borderRadius: '4px',
                  display: 'block',
                  objectFit: 'contain',
                }}
              />

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px', gap: '8px' }}>
                <a
                  href={selectedImage}
                  download={`receipt_${plot.plotNumber}.png`}
                  className="btn btn-secondary btn-sm"
                >
                  Download
                </a>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setSelectedImage(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
