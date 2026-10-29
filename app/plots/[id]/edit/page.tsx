'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AppLayout from '@/components/AppLayout';
import {
  PLOT_STATUS_OPTIONS,
  LRS_STATUS_OPTIONS,
  FENCING_STATUS_OPTIONS,
  PAYMENT_TYPES,
  DEFAULT_VENTURES,
  SRO_OPTIONS,
  DIGITAL_SURVEY_OPTIONS,
} from '@/lib/constants';

interface PaymentEntry {
  id?: string;
  paymentType: string;
  payerName: string;
  referenceNumber: string;
  amount: string;
  bank: string;
  receiptDate: string;
  referenceImages: string[];
}

const normalizePaymentType = (t?: string): string => {
  if (!t) return 'Membership';
  if (t === 'MEMBERSHIP') return 'Membership';
  if (t === 'SURVEY') return 'Survey';
  if (t === 'MEMBERSHIP_AND_SURVEY' || t === 'MEMBERSHIP & SURVEY') return 'Membership & Survey';
  if (t === 'OTHERS' || t === 'OTHER') return 'Others';
  return t;
};

export default function EditPlotPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [plotId, setPlotId] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [payments, setPayments] = useState<PaymentEntry[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [ventures, setVentures] = useState<string[]>([...DEFAULT_VENTURES]);
  const [isCustomVenture, setIsCustomVenture] = useState(false);
  const [isCustomSro, setIsCustomSro] = useState(false);

  useEffect(() => {
    fetch('/api/filters')
      .then((r) => r.json())
      .then((data) => {
        if (data.ventures && Array.isArray(data.ventures)) {
          setVentures(data.ventures);
        }
      })
      .catch((err) => console.error('Failed to load ventures:', err));
  }, []);

  const [form, setForm] = useState({
    serialNumber: '',
    plotArea: '',
    surveyNumber: '',
    venture: '',
    plotStatus: 'Clear',
    lrsStatus: 'Applied',
    fencingStatus: 'Not Fenced',
    digitalSurvey: 'Not Done',
    description: '',
    remarks: '',
    ownerName: '',
    ownerMobile: '',
    residentOf: '',
    representedBy: '',
    representativeMobile: '',
    relationWithOwner: 'Self',
    saleDeedNumber: '',
    saleDeedDate: '',
    registrationOffice: '',
    saleCount: '1',
  });

  const set = (key: string, val: string) => setForm((f) => ({ ...f, [key]: val }));

  useEffect(() => {
    params.then(({ id }) => {
      setPlotId(id);
      fetch(`/api/plots/${id}`)
        .then((r) => {
          if (!r.ok) throw new Error('Not found');
          return r.json();
        })
        .then(({ plot }) => {
          setForm({
            serialNumber: plot.serialNumber || '',
            plotArea: plot.plotArea || '',
            surveyNumber: plot.surveyNumber || '',
            venture: plot.venture || '',
            plotStatus: plot.plotStatus || 'Clear',
            lrsStatus: plot.lrsStatus || 'Pending',
            fencingStatus: plot.fencingStatus || 'Not Fenced',
            digitalSurvey: plot.digitalSurvey || 'Not Done',
            description: plot.description || '',
            remarks: plot.remarks || '',
            ownerName: plot.owner?.ownerName || '',
            ownerMobile: plot.owner?.ownerMobile || '',
            residentOf: plot.owner?.residentOf || '',
            representedBy: plot.owner?.representedBy || '',
            representativeMobile: plot.owner?.representativeMobile || '',
            relationWithOwner: plot.owner?.relationWithOwner || '',
            saleDeedNumber: plot.saleInfo?.saleDeedNumber || '',
            saleDeedDate: plot.saleInfo?.saleDeedDate
              ? plot.saleInfo.saleDeedDate.slice(0, 10)
              : '',
            registrationOffice: plot.saleInfo?.registeredAtSro || plot.saleInfo?.registrationOffice || '',
            saleCount: plot.saleInfo?.saleCount ? String(plot.saleInfo.saleCount) : '1',
          });
          setPayments(
            (plot.payments || []).map(
              (p: {
                id?: string;
                paymentType: string;
                payerName?: string;
                referenceNumber?: string;
                amount?: string | number | null;
                bank?: string;
                receiptDate?: string;
                referenceImages?: string[];
              }) => ({
                id: p.id,
                paymentType: normalizePaymentType(p.paymentType),
                payerName: p.payerName || '',
                referenceNumber: p.referenceNumber || '',
                amount: p.amount != null ? String(p.amount) : '',
                bank: p.bank || '',
                receiptDate: p.receiptDate ? String(p.receiptDate).slice(0, 10) : '',
                referenceImages: p.referenceImages || [],
              })
            )
          );
        })
        .catch(() => setError('Plot not found'))
        .finally(() => setLoading(false));
    });
  }, [params]);

  const addPayment = () =>
    setPayments((p) => [
      ...p,
      {
        paymentType: 'Membership',
        payerName: form.ownerName || '',
        referenceNumber: '',
        amount: '',
        bank: '',
        receiptDate: new Date().toISOString().slice(0, 10),
        referenceImages: [],
      },
    ]);

  const removePayment = (i: number) => setPayments((p) => p.filter((_, idx) => idx !== i));

  const setPayment = (i: number, key: keyof PaymentEntry, val: unknown) =>
    setPayments((p) => p.map((entry, idx) => (idx === i ? { ...entry, [key]: val } : entry)));

  const handleImageUpload = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      if (file.size > 5 * 1024 * 1024) {
        alert(`File ${file.name} is too large (max 5MB)`);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          const dataUrl = reader.result;
          setPayments((prev) =>
            prev.map((entry, idx) =>
              idx === index
                ? { ...entry, referenceImages: [...(entry.referenceImages || []), dataUrl] }
                : entry
            )
          );
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const removePaymentImage = (paymentIndex: number, imgIndex: number) => {
    setPayments((prev) =>
      prev.map((entry, idx) =>
        idx === paymentIndex
          ? {
              ...entry,
              referenceImages: entry.referenceImages.filter((_, i) => i !== imgIndex),
            }
          : entry
      )
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    const body = {
      ...form,
      registeredAtSro: form.registrationOffice,
      saleCount: form.saleCount ? parseInt(form.saleCount) : undefined,
      payments: payments.map((p) => ({
        paymentType: p.paymentType,
        payerName: p.payerName || undefined,
        referenceNumber: p.referenceNumber || undefined,
        amount: p.amount ? parseFloat(p.amount) : undefined,
        bank: p.bank || undefined,
        receiptDate: p.receiptDate || undefined,
        referenceImages: p.referenceImages,
      })),
    };

    try {
      const res = await fetch(`/api/plots/${plotId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to update plot');
        setSaving(false);
        return;
      }

      // If user attached new base64 images, upload them directly to PostgreSQL
      for (const p of payments) {
        if (p.referenceImages && p.referenceImages.length > 0) {
          for (let i = 0; i < p.referenceImages.length; i++) {
            const dataUrl = p.referenceImages[i];
            const match = dataUrl.match(/^data:(image\/[a-zA-Z+]+);base64,(.+)$/);
            if (match) {
              try {
                const mimeType = match[1];
                const byteCharacters = atob(match[2]);
                const byteNumbers = new Array(byteCharacters.length);
                for (let j = 0; j < byteCharacters.length; j++) {
                  byteNumbers[j] = byteCharacters.charCodeAt(j);
                }
                const byteArray = new Uint8Array(byteNumbers);
                const blob = new Blob([byteArray], { type: mimeType });
                const file = new File([blob], `${p.paymentType.toLowerCase()}_receipt_${i + 1}.png`, { type: mimeType });
                const fd = new FormData();
                fd.append('file', file);
                await fetch(`/api/plots/${plotId}/images`, { method: 'POST', body: fd });
              } catch (imgErr) {
                console.error('Image upload warning:', imgErr);
              }
            }
          }
        }
      }

      router.push(`/plots/${plotId}`);
    } catch {
      setError('Network error. Please try again.');
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <AppLayout>
        <div style={{ color: '#64748b', padding: '40px 0' }}>Loading plot details...</div>
      </AppLayout>
    );
  }

  if (error && !form.serialNumber) {
    return (
      <AppLayout>
        <div style={{ color: '#ef4444', padding: '40px 0' }}>{error || 'Plot not found'}</div>
        <Link href="/plots" className="btn btn-secondary">
          ← Back to Search
        </Link>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div style={{ maxWidth: '850px' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <Link href={`/plots/${plotId}`} className="btn btn-secondary btn-sm">
            ← Cancel
          </Link>
          <h1 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#0f172a', margin: 0 }}>
            Edit Plot Record: {form.serialNumber || plotId}
          </h1>
        </div>

        {error && (
          <div
            style={{
              background: '#fef2f2',
              border: '1px solid #fecaca',
              color: '#b91c1c',
              borderRadius: '6px',
              padding: '12px 16px',
              marginBottom: '20px',
              fontWeight: 500,
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Owner Details */}
          <div className="detail-section" style={{ marginBottom: '20px' }}>
            <div className="detail-section-header">Owner Details</div>
            <div className="responsive-grid-2" style={{ padding: '16px' }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Owner Name *</label>
                <input
                  className="form-input"
                  required
                  value={form.ownerName}
                  onChange={(e) => set('ownerName', e.target.value)}
                  placeholder="Full name"
                />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Owner Mobile</label>
                <input
                  className="form-input"
                  value={form.ownerMobile}
                  onChange={(e) => set('ownerMobile', e.target.value)}
                  placeholder="Mobile number"
                />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Resident Of</label>
                <input
                  className="form-input"
                  value={form.residentOf}
                  onChange={(e) => set('residentOf', e.target.value)}
                  placeholder="City / Area"
                />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Relation with Owner</label>
                <input
                  className="form-input"
                  value={form.relationWithOwner}
                  onChange={(e) => set('relationWithOwner', e.target.value)}
                  placeholder="e.g. Self, Son, Wife"
                />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Represented By</label>
                <input
                  className="form-input"
                  value={form.representedBy}
                  onChange={(e) => set('representedBy', e.target.value)}
                  placeholder="Representative name"
                />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Representative Mobile</label>
                <input
                  className="form-input"
                  value={form.representativeMobile}
                  onChange={(e) => set('representativeMobile', e.target.value)}
                  placeholder="Mobile"
                />
              </div>
            </div>
          </div>

          {/* Plot Details */}
          <div className="detail-section" style={{ marginBottom: '20px' }}>
            <div className="detail-section-header">Plot Details</div>
            <div className="responsive-grid-2" style={{ padding: '16px' }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Serial Number *</label>
                <input
                  className="form-input"
                  required
                  value={form.serialNumber}
                  onChange={(e) => set('serialNumber', e.target.value)}
                  placeholder="e.g. NM-RP-584-"
                />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Plot Area</label>
                <input
                  className="form-input"
                  value={form.plotArea}
                  onChange={(e) => set('plotArea', e.target.value)}
                  placeholder="e.g. 200 Sq.Yds"
                />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Survey Number</label>
                <input
                  className="form-input"
                  value={form.surveyNumber}
                  onChange={(e) => set('surveyNumber', e.target.value)}
                  placeholder="e.g. Sy No. 123"
                />
              </div>
              {/* DROPDOWN: Venture */}
              <div className="form-group" style={{ margin: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <label className="form-label" style={{ margin: 0 }}>Venture</label>
                  {!isCustomVenture ? (
                    <button
                      type="button"
                      onClick={() => {
                        setIsCustomVenture(true);
                        set('venture', '');
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#2563eb',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        padding: 0,
                      }}
                    >
                      + Type New Venture
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setIsCustomVenture(false);
                        set('venture', ventures[0] || '');
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#64748b',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        padding: 0,
                      }}
                    >
                      &larr; Select from List
                    </button>
                  )}
                </div>

                {!isCustomVenture ? (
                  <select
                    className="form-input"
                    value={form.venture}
                    onChange={(e) => {
                      if (e.target.value === '__add_new__') {
                        setIsCustomVenture(true);
                        set('venture', '');
                      } else {
                        set('venture', e.target.value);
                      }
                    }}
                  >
                    <option value="">Select Venture</option>
                    {ventures.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                    {form.venture && !ventures.includes(form.venture) && (
                      <option value={form.venture}>{form.venture}</option>
                    )}
                    <option value="__add_new__">+ Add New Venture...</option>
                  </select>
                ) : (
                  <input
                    className="form-input"
                    value={form.venture}
                    onChange={(e) => set('venture', e.target.value)}
                    placeholder="Enter new colony / venture name"
                    autoFocus
                  />
                )}
              </div>

              {/* DROPDOWN 1: Plot Status */}
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Plot Status</label>
                <select
                  className="form-input"
                  value={form.plotStatus}
                  onChange={(e) => set('plotStatus', e.target.value)}
                >
                  {PLOT_STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                  {!PLOT_STATUS_OPTIONS.includes(form.plotStatus) && form.plotStatus && (
                    <option value={form.plotStatus}>{form.plotStatus}</option>
                  )}
                </select>
              </div>

              {/* DROPDOWN 2: LRS Status */}
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">LRS Status</label>
                <select
                  className="form-input"
                  value={form.lrsStatus}
                  onChange={(e) => set('lrsStatus', e.target.value)}
                >
                  {LRS_STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                  {!LRS_STATUS_OPTIONS.includes(form.lrsStatus) && form.lrsStatus && (
                    <option value={form.lrsStatus}>{form.lrsStatus}</option>
                  )}
                </select>
              </div>

              {/* DROPDOWN 3: Fence Status */}
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Fence Status</label>
                <select
                  className="form-input"
                  value={form.fencingStatus}
                  onChange={(e) => set('fencingStatus', e.target.value)}
                >
                  {FENCING_STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                  {!FENCING_STATUS_OPTIONS.includes(form.fencingStatus) && form.fencingStatus && (
                    <option value={form.fencingStatus}>{form.fencingStatus}</option>
                  )}
                </select>
              </div>

              {/* DROPDOWN 4: Digital Survey */}
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Digital Survey</label>
                <select
                  className="form-input"
                  value={form.digitalSurvey}
                  onChange={(e) => set('digitalSurvey', e.target.value)}
                >
                  {DIGITAL_SURVEY_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group" style={{ margin: 0, gridColumn: '1 / -1' }}>
                <label className="form-label">Description</label>
                <textarea
                  className="form-input"
                  rows={3}
                  value={form.description}
                  onChange={(e) => set('description', e.target.value)}
                  placeholder="Plot description, boundaries, landmarks, or details..."
                />
              </div>

              <div className="form-group" style={{ margin: 0, gridColumn: '1 / -1' }}>
                <label className="form-label">Remarks</label>
                <textarea
                  className="form-input"
                  rows={3}
                  value={form.remarks}
                  onChange={(e) => set('remarks', e.target.value)}
                  placeholder="Any additional notes..."
                />
              </div>
            </div>
          </div>

          {/* Sale Details */}
          <div className="detail-section" style={{ marginBottom: '20px' }}>
            <div className="detail-section-header">Sale / Registration Details</div>
            <div className="responsive-grid-2" style={{ padding: '16px' }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Sale Deed Number</label>
                <input
                  className="form-input"
                  value={form.saleDeedNumber}
                  onChange={(e) => set('saleDeedNumber', e.target.value)}
                  placeholder="Document number"
                />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Sale Deed Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={form.saleDeedDate}
                  onChange={(e) => set('saleDeedDate', e.target.value)}
                />
              </div>

              {/* DROPDOWN: Registered at SRO */}
              <div className="form-group" style={{ margin: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <label className="form-label" style={{ margin: 0 }}>
                    Registered at SRO <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  {!isCustomSro ? (
                    <button
                      type="button"
                      onClick={() => {
                        setIsCustomSro(true);
                        set('registrationOffice', '');
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#2563eb',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        padding: 0,
                      }}
                    >
                      + Other SRO
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setIsCustomSro(false);
                        set('registrationOffice', SRO_OPTIONS[0]);
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#64748b',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        padding: 0,
                      }}
                    >
                      &larr; Select from List
                    </button>
                  )}
                </div>

                {!isCustomSro ? (
                  <select
                    className="form-input"
                    value={form.registrationOffice}
                    onChange={(e) => {
                      if (e.target.value === '__add_custom__') {
                        setIsCustomSro(true);
                        set('registrationOffice', '');
                      } else {
                        set('registrationOffice', e.target.value);
                      }
                    }}
                  >
                    <option value="">Select SRO...</option>
                    {SRO_OPTIONS.map((sro) => (
                      <option key={sro} value={sro}>
                        {sro}
                      </option>
                    ))}
                    {form.registrationOffice && !SRO_OPTIONS.includes(form.registrationOffice as (typeof SRO_OPTIONS)[number]) && (
                      <option value={form.registrationOffice}>{form.registrationOffice}</option>
                    )}
                    <option value="__add_custom__">+ Other SRO...</option>
                  </select>
                ) : (
                  <input
                    className="form-input"
                    value={form.registrationOffice}
                    onChange={(e) => set('registrationOffice', e.target.value)}
                    placeholder="Enter SRO name (e.g. SRO Office Name)"
                    autoFocus
                  />
                )}
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Sale Count</label>
                <input
                  type="number"
                  className="form-input"
                  value={form.saleCount}
                  onChange={(e) => set('saleCount', e.target.value)}
                  placeholder="1"
                  min="1"
                />
              </div>
            </div>
          </div>

          {/* Payments Section */}
          <div className="detail-section" style={{ marginBottom: '24px' }}>
            <div
              className="detail-section-header"
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <span>Payment Details</span>
              <button type="button" className="btn btn-secondary btn-sm" onClick={addPayment}>
                + Add Payment
              </button>
            </div>

            {payments.length === 0 ? (
              <div style={{ padding: '20px', color: '#94a3b8', textAlign: 'center' }}>
                No payments recorded. Click &quot;+ Add Payment&quot; to add one.
              </div>
            ) : (
              payments.map((p, i) => (
                <div
                  key={i}
                  className="responsive-grid-2"
                  style={{
                    padding: '16px',
                    borderBottom: '1px solid #f1f5f9',
                  }}
                >
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Payment Type</label>
                    <select
                      className="form-input"
                      value={p.paymentType}
                      onChange={(e) => setPayment(i, 'paymentType', e.target.value)}
                    >
                      {PAYMENT_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Payer Name</label>
                    <input
                      className="form-input"
                      value={p.payerName}
                      onChange={(e) => setPayment(i, 'payerName', e.target.value)}
                      placeholder="Name"
                    />
                  </div>

                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Amount (₹)</label>
                    <input
                      type="number"
                      className="form-input"
                      value={p.amount}
                      onChange={(e) => setPayment(i, 'amount', e.target.value)}
                      placeholder="0"
                    />
                  </div>

                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Receipt Date</label>
                    <input
                      type="date"
                      className="form-input"
                      value={p.receiptDate}
                      onChange={(e) => setPayment(i, 'receiptDate', e.target.value)}
                    />
                  </div>

                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Reference / UTR</label>
                    <input
                      className="form-input"
                      value={p.referenceNumber}
                      onChange={(e) => setPayment(i, 'referenceNumber', e.target.value)}
                      placeholder="UTR: ..."
                    />
                  </div>

                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Bank</label>
                    <input
                      className="form-input"
                      value={p.bank}
                      onChange={(e) => setPayment(i, 'bank', e.target.value)}
                      placeholder="Bank / UPI"
                    />
                  </div>

                  {/* Payment Reference Images Upload */}
                  <div
                    style={{
                      gridColumn: '1 / -1',
                      marginTop: '6px',
                      padding: '12px 14px',
                      background: '#f8fafc',
                      borderRadius: '6px',
                      border: '1px solid #e2e8f0',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#475569' }}>
                        Receipt Reference Images ({p.referenceImages?.length || 0})
                      </span>
                      <label
                        style={{
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          padding: '4px 10px',
                          background: '#ffffff',
                          border: '1px solid #cbd5e1',
                          borderRadius: '4px',
                          color: '#1e40af',
                          fontSize: '0.8rem',
                          fontWeight: 500,
                        }}
                      >
                        + Upload Image
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={(e) => handleImageUpload(i, e)}
                          style={{ display: 'none' }}
                        />
                      </label>
                    </div>

                    {p.referenceImages && p.referenceImages.length > 0 ? (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {p.referenceImages.map((img, imgIdx) => (
                          <div
                            key={imgIdx}
                            style={{
                              position: 'relative',
                              width: '60px',
                              height: '60px',
                              borderRadius: '4px',
                              overflow: 'hidden',
                              border: '1px solid #cbd5e1',
                              cursor: 'pointer',
                            }}
                            onClick={() => setSelectedImage(img)}
                            title="Click to view full image"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={img}
                              alt={`Receipt ${imgIdx + 1}`}
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                removePaymentImage(i, imgIdx);
                              }}
                              style={{
                                position: 'absolute',
                                top: '2px',
                                right: '2px',
                                width: '18px',
                                height: '18px',
                                borderRadius: '50%',
                                background: 'rgba(220, 38, 38, 0.9)',
                                color: 'white',
                                border: 'none',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '10px',
                                lineHeight: 1,
                              }}
                              title="Remove"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                        No receipt images attached.
                      </div>
                    )}
                  </div>

                  <div style={{ gridColumn: '1 / -1', textAlign: 'right', marginTop: '6px' }}>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => removePayment(i)}>
                      Remove Payment
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Form Actions */}
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginBottom: '24px' }}>
            <Link href={`/plots/${plotId}`} className="btn btn-secondary">
              Cancel
            </Link>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : 'Update Plot'}
            </button>
          </div>
        </form>

        {/* Modal for viewing image full screen */}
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
