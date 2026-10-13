'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import AppLayout from '@/components/AppLayout';


interface PreviewRow {
  serialNumber: string;
  ownerName: string;
  venture: string;
  plotStatus: string;
}

interface PreviewResult {
  total: number;
  valid: number;
  errors: number;
  errorDetails: { row: number; errors: string[] }[];
  sampleRows: PreviewRow[];
}

interface ImportResult {
  imported: number;
  skipped: number;
  failed: number;
  validationErrors: number;
  importErrors: { row: number; serial: string; error: string }[];
}

export default function ImportPage() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<PreviewResult | null>(null);
  const [result, setResult] = useState<ImportResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState<'select' | 'preview' | 'done'>('select');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] || null;
    setFile(f);
    setPreview(null);
    setResult(null);
    setError('');
    setStep('select');
  };

  const handlePreview = async () => {
    if (!file) return;
    setLoading(true);
    setError('');

    const fd = new FormData();
    fd.append('file', file);
    fd.append('preview', 'true');

    try {
      const res = await fetch('/api/import', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Preview failed'); return; }
      setPreview(data);
      setStep('preview');
    } catch {
      setError('Network error during preview.');
    } finally {
      setLoading(false);
    }
  };

  const handleImport = async () => {
    if (!file) return;
    setLoading(true);
    setError('');

    const fd = new FormData();
    fd.append('file', file);

    try {
      const res = await fetch('/api/import', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Import failed'); return; }
      setResult(data);
      setStep('done');
    } catch {
      setError('Network error during import.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError('');
    setStep('select');
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <AppLayout>
      <div style={{ maxWidth: '800px' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>
          📥 Import from Excel
        </h1>
        <p style={{ color: '#64748b', marginBottom: '24px', fontSize: '0.9rem' }}>
          Upload an Excel (.xlsx) file to bulk-import plot records. The file must match the export format.
        </p>

        {/* Template info */}
        <div className="card" style={{ marginBottom: '20px', background: '#eff6ff', borderColor: '#bfdbfe' }}>
          <div style={{ fontWeight: '600', color: '#1e40af', marginBottom: '8px' }}>📋 Required Columns</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {[
              'Serial number', 'Plot owner name', 'Plot owner mobile', 'Resident of',
              'Represented by', 'Representative mobile', 'Relation with plot owner',
              'Plot area', 'Survey number', 'Venture',
              'Sale deed number', 'Sale deed registration date', 'Registration office', 'Sale count',
              'Plot status', 'LRS status', 'Fencing status',
              'Membership date & amount', 'Survey date & amount',
            ].map((col) => (
              <span key={col} style={{ background: '#dbeafe', color: '#1e40af', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '500' }}>
                {col}
              </span>
            ))}
          </div>
          <div style={{ marginTop: '10px', fontSize: '0.8rem', color: '#475569' }}>
            💡 Tip: Use <strong>Export</strong> from the plots page to download an existing file as a template.
          </div>
        </div>

        {error && (
          <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c', borderRadius: '8px', padding: '12px 16px', marginBottom: '16px', fontWeight: 500 }}>
            {error}
          </div>
        )}

        {/* Step 1 — File select */}
        {step === 'select' && (
          <div className="card">
            <div style={{ fontWeight: '600', color: '#374151', marginBottom: '16px', fontSize: '1rem' }}>
              Step 1: Choose your Excel file
            </div>
            <div
              style={{
                border: '2px dashed #cbd5e1',
                borderRadius: '10px',
                padding: '40px 20px',
                textAlign: 'center',
                cursor: 'pointer',
                background: file ? '#f0fdf4' : '#f8fafc',
                borderColor: file ? '#86efac' : '#cbd5e1',
                transition: 'all 0.2s',
              }}
              onClick={() => fileRef.current?.click()}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>📂</div>
              {file ? (
                <>
                  <div style={{ fontWeight: '600', color: '#15803d' }}>{file.name}</div>
                  <div style={{ color: '#64748b', fontSize: '0.85rem', marginTop: '4px' }}>
                    {(file.size / 1024).toFixed(1)} KB — Click to change
                  </div>
                </>
              ) : (
                <>
                  <div style={{ fontWeight: '600', color: '#374151' }}>Click to select Excel file</div>
                  <div style={{ color: '#94a3b8', fontSize: '0.85rem', marginTop: '4px' }}>.xlsx files only</div>
                </>
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />

            {file && (
              <div style={{ marginTop: '16px', display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button className="btn btn-secondary" onClick={reset}>Clear</button>
                <button className="btn btn-primary" onClick={handlePreview} disabled={loading}>
                  {loading ? 'Checking...' : '🔍 Preview Import'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Step 2 — Preview */}
        {step === 'preview' && preview && (
          <div className="card">
            <div style={{ fontWeight: '600', color: '#374151', marginBottom: '16px', fontSize: '1rem' }}>
              Step 2: Review before importing
            </div>

            {/* Summary stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '10px', marginBottom: '20px' }}>
              <div style={{ background: '#f0fdf4', border: '1px solid #86efac', borderRadius: '8px', padding: '12px 8px', textAlign: 'center' }}>
                <div style={{ fontSize: '1.6rem', fontWeight: '700', color: '#15803d' }}>{preview.valid}</div>
                <div style={{ fontSize: '0.78rem', color: '#166534', fontWeight: '500' }}>Valid rows</div>
              </div>
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '12px 8px', textAlign: 'center' }}>
                <div style={{ fontSize: '1.6rem', fontWeight: '700', color: '#dc2626' }}>{preview.errors}</div>
                <div style={{ fontSize: '0.78rem', color: '#991b1b', fontWeight: '500' }}>Invalid rows</div>
              </div>
              <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '8px', padding: '12px 8px', textAlign: 'center' }}>
                <div style={{ fontSize: '1.6rem', fontWeight: '700', color: '#1d4ed8' }}>{preview.total}</div>
                <div style={{ fontSize: '0.78rem', color: '#1e40af', fontWeight: '500' }}>Total rows</div>
              </div>
            </div>

            {/* Sample rows */}
            {preview.sampleRows.length > 0 && (
              <>
                <div style={{ fontWeight: '600', marginBottom: '8px', color: '#374151', fontSize: '0.9rem' }}>Sample records (first 5)</div>
                <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch', marginBottom: '16px' }}>
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Serial No.</th>
                        <th>Owner Name</th>
                        <th>Venture</th>
                        <th>Plot Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {preview.sampleRows.map((r, i) => (
                        <tr key={i}>
                          <td style={{ fontFamily: 'monospace' }}>{r.serialNumber}</td>
                          <td>{r.ownerName}</td>
                          <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.venture || '—'}</td>
                          <td>{r.plotStatus || '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {/* Error details */}
            {preview.errorDetails.length > 0 && (
              <>
                <div style={{ fontWeight: '600', marginBottom: '8px', color: '#b91c1c' }}>⚠️ Rows with errors (will be skipped)</div>
                <div style={{ background: '#fef2f2', borderRadius: '6px', padding: '12px', marginBottom: '16px', maxHeight: '150px', overflowY: 'auto' }}>
                  {preview.errorDetails.map((e) => (
                    <div key={e.row} style={{ fontSize: '0.85rem', color: '#991b1b', marginBottom: '4px' }}>
                      Row {e.row}: {e.errors.join(', ')}
                    </div>
                  ))}
                </div>
              </>
            )}

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button className="btn btn-secondary" onClick={reset}>← Back</button>
              <button
                className="btn btn-primary"
                onClick={handleImport}
                disabled={loading || preview.valid === 0}
              >
                {loading ? 'Importing...' : `✅ Import ${preview.valid} Records`}
              </button>
            </div>
          </div>
        )}

        {/* Step 3 — Done */}
        {step === 'done' && result && (
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '12px' }}>✅</div>
            <div style={{ fontSize: '1.3rem', fontWeight: '700', color: '#15803d', marginBottom: '8px' }}>
              Import Complete!
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px', margin: '20px 0', textAlign: 'center' }}>
              <div style={{ background: '#f0fdf4', borderRadius: '8px', padding: '16px' }}>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#15803d' }}>{result.imported}</div>
                <div style={{ fontSize: '0.85rem', color: '#166534', fontWeight: '500' }}>Imported</div>
              </div>
              <div style={{ background: '#fefce8', borderRadius: '8px', padding: '16px' }}>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#a16207' }}>{result.skipped}</div>
                <div style={{ fontSize: '0.85rem', color: '#854d0e', fontWeight: '500' }}>Skipped (duplicate)</div>
              </div>
              <div style={{ background: result.failed > 0 ? '#fef2f2' : '#f8fafc', borderRadius: '8px', padding: '16px' }}>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: result.failed > 0 ? '#dc2626' : '#94a3b8' }}>{result.failed}</div>
                <div style={{ fontSize: '0.85rem', color: result.failed > 0 ? '#991b1b' : '#64748b', fontWeight: '500' }}>Failed</div>
              </div>
            </div>

            {result.importErrors.length > 0 && (
              <div style={{ background: '#fef2f2', borderRadius: '6px', padding: '12px', marginBottom: '16px', textAlign: 'left' }}>
                {result.importErrors.map((e) => (
                  <div key={e.row} style={{ fontSize: '0.85rem', color: '#991b1b' }}>
                    Row {e.row} ({e.serial}): {e.error}
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={reset}>Import Another File</button>
              <Link href="/plots" className="btn btn-primary">→ View Plots</Link>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
