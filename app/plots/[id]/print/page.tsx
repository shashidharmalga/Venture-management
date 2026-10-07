'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Payment {
  id: string;
  paymentType: string;
  payerName: string | null;
  referenceNumber: string | null;
  amount: string | number | null;
  bank: string | null;
  receiptDate: string | null;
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
  remarks: string | null;
  owner: {
    ownerName: string;
    ownerMobile: string | null;
    residentOf: string | null;
    representedBy: string | null;
    representativeMobile: string | null;
    relationWithOwner: string | null;
  } | null;
  payments: Payment[];
}

function formatReceiptDate(val: string | Date | null | undefined): string {
  if (!val) return '—';
  const d = typeof val === 'string' ? new Date(val) : val;
  if (isNaN(d.getTime())) return String(val);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
}

export default function PrintPage({ params }: { params: Promise<{ id: string }> }) {
  const [plot, setPlot] = useState<Plot | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    params.then(({ id }) => {
      fetch(`/api/plots/${id}`)
        .then((r) => {
          if (!r.ok) throw new Error('Not found');
          return r.json();
        })
        .then(({ plot }) => {
          setPlot(plot);
          setTimeout(() => window.print(), 500);
        })
        .catch(() => setError('Plot record not found'));
    });
  }, [params]);

  if (error) {
    return (
      <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
        <p style={{ color: '#dc2626', fontWeight: 'bold' }}>{error}</p>
        <button onClick={() => window.close()} className="btn btn-secondary">
          Close Window
        </button>
      </div>
    );
  }

  if (!plot) {
    return (
      <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif', color: '#64748b' }}>
        <p>Loading receipt for printing...</p>
      </div>
    );
  }

  const totalAmount = plot.payments.reduce((sum, p) => {
    const amt = typeof p.amount === 'string' ? parseFloat(p.amount) : p.amount || 0;
    return sum + (isNaN(amt) ? 0 : amt);
  }, 0);

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          padding: 0;
          background: #f1f5f9;
          font-family: Arial, Helvetica, sans-serif;
          color: #000;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }

        .screen-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 24px;
          background: #ffffff;
          border-bottom: 1px solid #cbd5e1;
          box-shadow: 0 1px 3px rgba(0,0,0,0.05);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .receipt-sheet {
          max-width: 820px;
          margin: 24px auto;
          background: #ffffff;
          padding: 50px 55px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          border: 1px solid #e2e8f0;
          position: relative;
          min-height: 1050px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .receipt-title {
          text-align: center;
          font-size: 15pt;
          font-weight: 800;
          letter-spacing: 0.5px;
          margin-bottom: 30px;
          text-decoration: underline;
          text-underline-offset: 4px;
        }

        .meta-table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 22px;
          font-size: 11pt;
          line-height: 1.8;
        }

        .meta-table td {
          padding: 3px 0;
          vertical-align: top;
        }

        .meta-label {
          width: 140px;
          font-weight: 700;
          color: #000000;
        }

        .meta-colon {
          width: 30px;
          text-align: center;
          font-weight: 700;
        }

        .meta-value {
          font-weight: 600;
          color: #000000;
        }

        .status-statement {
          font-size: 11pt;
          font-weight: 600;
          color: #000000;
          margin-bottom: 16px;
          line-height: 1.5;
        }

        /* Formal Black Bordered Table */
        .payment-table-container {
          position: relative;
          margin-bottom: 24px;
        }

        .payment-receipt-table {
          width: 100%;
          border-collapse: collapse;
          border: 1px solid #000000;
          font-size: 10.5pt;
        }

        .payment-receipt-table th {
          border: 1px solid #000000;
          padding: 7px 10px;
          text-align: center;
          font-weight: 800;
          background: #ffffff;
          color: #000000;
        }

        .payment-receipt-table td {
          border: 1px solid #000000;
          padding: 8px 10px;
          vertical-align: middle;
          color: #000000;
          font-weight: 500;
        }

        .payment-receipt-table tr.total-row td {
          font-weight: 800;
        }

        .remarks-header {
          font-size: 11pt;
          font-weight: 800;
          margin-top: 10px;
          margin-bottom: 8px;
        }

        /* Signatures block with space for physical stamps and signatures */
        .signatures-section {
          margin-top: 90px;
          margin-bottom: 55px;
        }

        .signatures-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          padding: 0 35px;
        }

        .signatory {
          text-align: center;
          font-weight: 700;
          font-size: 10.5pt;
          color: #000000;
        }

        /* Footer Legend */
        .legend-footer {
          border-top: none;
          font-size: 9.5pt;
          color: #000000;
          line-height: 2;
          font-weight: 600;
          margin-top: auto;
          padding-top: 20px;
        }

        .legend-footer p {
          margin: 4px 0;
        }

        @media print {
          body {
            background: #ffffff !important;
          }

          .screen-toolbar {
            display: none !important;
          }

          .receipt-sheet {
            box-shadow: none !important;
            border: none !important;
            margin: 0 !important;
            padding: 20mm 20mm 15mm 20mm !important;
            width: 100% !important;
            max-width: none !important;
            min-height: auto !important;
          }

          @page {
            size: A4 portrait;
            margin: 0;
          }
        }
      `}</style>

      {/* Screen Toolbar */}
      <div className="screen-toolbar no-print">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Link
            href={`/plots/${plot.id}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '7px 14px',
              background: '#f1f5f9',
              border: '1px solid #cbd5e1',
              borderRadius: '6px',
              color: '#334155',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '0.85rem',
            }}
          >
            ← Back to Plot Details
          </Link>
          <span style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: 500 }}>
            Official Receipt Preview (Plot #{plot.plotNumber})
          </span>
        </div>

        <button
          onClick={() => window.print()}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 20px',
            background: '#1e40af',
            border: 'none',
            borderRadius: '6px',
            color: '#ffffff',
            fontWeight: 700,
            cursor: 'pointer',
            fontSize: '0.9rem',
          }}
        >
          🖨️ Print Receipt
        </button>
      </div>

      {/* Exact A4 Receipt Sheet */}
      <div className="receipt-sheet">
        <div>
          {/* Header Title */}
          <div className="receipt-title">PAYMENT RECEIPT</div>

          {/* Key Metadata Table */}
          <table className="meta-table">
            <tbody>
              <tr>
                <td className="meta-label">Name</td>
                <td className="meta-colon">:</td>
                <td className="meta-value">{plot.owner?.ownerName || '—'}</td>
              </tr>
              <tr>
                <td className="meta-label">Plot No.</td>
                <td className="meta-colon">:</td>
                <td className="meta-value">
                  {plot.plotNumber}
                  {plot.plotArea ? (
                    <span style={{ marginLeft: '18px', fontWeight: 600 }}>({plot.plotArea})</span>
                  ) : null}
                </td>
              </tr>
              <tr>
                <td className="meta-label">Mobile</td>
                <td className="meta-colon">:</td>
                <td className="meta-value">{plot.owner?.ownerMobile || '—'}</td>
              </tr>
              <tr>
                <td className="meta-label">Serial No.</td>
                <td className="meta-colon">:</td>
                <td className="meta-value">{plot.serialNumber}</td>
              </tr>
            </tbody>
          </table>

          {/* Statement Paragraph above table */}
          <div className="status-statement">
            {plot.remarks ? (
              plot.remarks
            ) : (
              <>
                Plot No: {plot.plotNumber}
                {plot.plotStatus ? ` is ${plot.plotStatus.toLowerCase()}.` : '.'} Membership{' '}
                <strong>PAID in FULL</strong>. Survey amount <strong>PAID</strong> as mentioned below:
              </>
            )}
          </div>

          {/* Table Container with PAID Stamp */}
          <div className="payment-table-container">
            <table className="payment-receipt-table">
              <thead>
                <tr>
                  <th style={{ width: '22%' }}>Name</th>
                  <th style={{ width: '24%' }}>Reference No.</th>
                  <th style={{ width: '14%' }}>Amount</th>
                  <th style={{ width: '24%' }}>Bank</th>
                  <th style={{ width: '16%' }}>Receipt Date</th>
                </tr>
              </thead>
              <tbody>
                {plot.payments && plot.payments.length > 0 ? (
                  plot.payments.map((p, idx) => (
                    <tr key={p.id || idx}>
                      <td style={{ textAlign: 'center' }}>
                        {p.payerName || plot.owner?.ownerName || '—'}
                      </td>
                      <td style={{ textAlign: 'center', fontFamily: 'monospace', fontSize: '9.5pt' }}>
                        {p.referenceNumber || '—'}
                      </td>
                      <td style={{ textAlign: 'center', fontWeight: 600 }}>
                        {p.amount != null ? String(p.amount) : '—'}
                      </td>
                      <td style={{ textAlign: 'center', fontSize: '9.5pt' }}>{p.bank || '—'}</td>
                      <td style={{ textAlign: 'center' }}>{formatReceiptDate(p.receiptDate)}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} style={{ textAlign: 'center', color: '#64748b', padding: '16px' }}>
                      No payment records registered
                    </td>
                  </tr>
                )}

                {/* Total Row matching screenshot */}
                <tr className="total-row">
                  <td colSpan={2} style={{ textAlign: 'center', fontWeight: 700 }}>
                    Total
                  </td>
                  <td style={{ textAlign: 'center', fontWeight: 700 }}>
                    {totalAmount > 0 ? totalAmount : '—'}
                  </td>
                  <td colSpan={2}></td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Remarks */}
          <div className="remarks-header">Remarks:</div>
        </div>

        {/* Association Signatures Block (Blank area for manual rubber stamping & physical signatures) */}
        <div>
          <div className="signatures-section">
            <div className="signatures-row">
              <div className="signatory">President</div>
              <div className="signatory">Secretary</div>
              <div className="signatory">Treasurer</div>
            </div>
          </div>

          {/* Exact Footer Legend as in screenshot */}
          <div className="legend-footer">
            <p>*OM – Old member (Payment for outer boundary survey made earlier).</p>
            <p>*NM – New member.</p>
            <p>*SP – Safe plot.</p>
            <p>*RP – Replacement plot. *NRP – Newly replaced plot.</p>
          </div>
        </div>
      </div>
    </>
  );
}
