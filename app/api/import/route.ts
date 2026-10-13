import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest, extractPlotNumber } from '@/lib/utils';
import * as XLSX from 'xlsx';
import { prisma } from '@/lib/prisma';
import { createAuditLog } from '@/lib/audit';

interface ExcelRow {
  'Serial number'?: string;
  'Plot owner name'?: string;
  'Plot owner mobile'?: string;
  'Resident of'?: string;
  'Represented by'?: string;
  'Representative mobile'?: string;
  'Relation with plot owner'?: string;
  'Plot area'?: string;
  'Survey number'?: string;
  'Venture'?: string;
  'Sale deed number'?: string;
  'Sale deed registration date'?: string | number;
  'Registration office'?: string;
  'Sale count'?: string | number;
  'Plot status'?: string;
  'LRS status'?: string;
  'Fencing status'?: string;
  'Membership date & amount'?: string;
  'Survey date & amount'?: string;
  [key: string]: string | number | undefined;
}

function parseExcelDate(val: string | number | undefined): Date | null {
  if (!val) return null;
  if (typeof val === 'number') {
    const date = XLSX.SSF.parse_date_code(val);
    if (date) return new Date(date.y, date.m - 1, date.d);
  }
  if (typeof val === 'string' && val.trim()) {
    const d = new Date(val.trim());
    if (!isNaN(d.getTime())) return d;
  }
  return null;
}

function parseMembershipOrSurvey(val: string | undefined): {
  date: Date | null;
  amount: number | null;
  reference: string | null;
  bank: string | null;
} {
  const result = {
    date: null as Date | null,
    amount: null as number | null,
    reference: null as string | null,
    bank: null as string | null,
  };
  if (!val) return result;

  const dateMatch = val.match(/(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})/);
  if (dateMatch) {
    const d = new Date(dateMatch[1]);
    if (!isNaN(d.getTime())) result.date = d;
  }

  const amountMatch = val.match(/[\u20b9Rs\s]*(\d{3,})/);
  if (amountMatch) result.amount = parseFloat(amountMatch[1]);

  const utrMatch = val.match(/UTR[:\s]*(\w+)/i);
  if (utrMatch) result.reference = `UTR: ${utrMatch[1]}`;

  return result;
}

export async function POST(request: NextRequest) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const preview = formData.get('preview') === 'true';

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const workbook = XLSX.read(buffer, { type: 'buffer', cellDates: true });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rawRows = XLSX.utils.sheet_to_json<ExcelRow>(sheet, { defval: '' });

    const validRows: ExcelRow[] = [];
    const errorRows: { row: number; errors: string[] }[] = [];

    rawRows.forEach((row, index) => {
      const errors: string[] = [];
      const rowNum = index + 2;

      if (!row['Serial number'] || String(row['Serial number']).trim() === '') {
        errors.push('Missing Serial number');
      }
      if (!row['Plot owner name'] || String(row['Plot owner name']).trim() === '') {
        errors.push('Missing Plot owner name');
      }

      if (errors.length > 0) {
        errorRows.push({ row: rowNum, errors });
      } else {
        validRows.push(row);
      }
    });

    if (preview) {
      return NextResponse.json({
        total: rawRows.length,
        valid: validRows.length,
        errors: errorRows.length,
        errorDetails: errorRows,
        sampleRows: validRows.slice(0, 5).map((r) => ({
          serialNumber: String(r['Serial number'] || ''),
          ownerName: String(r['Plot owner name'] || ''),
          venture: String(r['Venture'] || ''),
          plotStatus: String(r['Plot status'] || ''),
        })),
      });
    }

    // Actual import into Neon PostgreSQL
    let imported = 0;
    let skipped = 0;
    const importErrors: { row: number; serial: string; error: string }[] = [];

    for (let i = 0; i < validRows.length; i++) {
      const row = validRows[i];
      const rowNum = i + 2;
      const serialNumber = String(row['Serial number'] || '').trim();

      try {
        const existing = await prisma.plot.findUnique({
          where: { serialNumber },
          select: { id: true },
        });

        if (existing) {
          skipped++;
          continue;
        }

        const plotNumber = extractPlotNumber(serialNumber);
        const ownerName = String(row['Plot owner name'] || '').trim();
        const membershipData = parseMembershipOrSurvey(String(row['Membership date & amount'] || ''));
        const surveyData = parseMembershipOrSurvey(String(row['Survey date & amount'] || ''));

        const regOffice = String(row['Registration office'] || row['Registered at SRO'] || '').trim() || null;
        const registeredAtSro = String(row['Registered at SRO'] || row['Registration office'] || '').trim() || null;

        const paymentsToCreate: {
          paymentType: 'MEMBERSHIP' | 'SURVEY';
          payerName: string | null;
          referenceNumber: string | null;
          amount: number | null;
          bank: string | null;
          receiptDate: Date | null;
        }[] = [];

        if (membershipData.amount) {
          paymentsToCreate.push({
            paymentType: 'MEMBERSHIP',
            payerName: ownerName,
            referenceNumber: membershipData.reference,
            amount: membershipData.amount,
            bank: membershipData.bank,
            receiptDate: membershipData.date,
          });
        }

        if (surveyData.amount) {
          paymentsToCreate.push({
            paymentType: 'SURVEY',
            payerName: ownerName,
            referenceNumber: surveyData.reference,
            amount: surveyData.amount,
            bank: surveyData.bank,
            receiptDate: surveyData.date,
          });
        }

        const digitalSurveyRaw = String(row['Digital survey'] || row['Digital Survey'] || '').trim();
        const digitalSurvey =
          digitalSurveyRaw.toLowerCase() === 'done' || surveyData.amount
            ? 'Done'
            : digitalSurveyRaw.toLowerCase() === 'not done'
            ? 'Not Done'
            : 'Done';

        await prisma.$transaction(async (tx) => {
          await tx.plot.create({
            data: {
              serialNumber,
              plotNumber,
              plotArea: String(row['Plot area'] || '').trim() || null,
              surveyNumber: String(row['Survey number'] || '').trim() || null,
              venture: String(row['Venture'] || '').trim() || null,
              plotStatus: String(row['Plot status'] || '').trim() || null,
              lrsStatus: String(row['LRS status'] || '').trim() || null,
              fencingStatus: String(row['Fencing status'] || '').trim() || null,
              digitalSurvey,
              owner: {
                create: {
                  ownerName,
                  ownerMobile: String(row['Plot owner mobile'] || '').trim() || null,
                  residentOf: String(row['Resident of'] || '').trim() || null,
                  representedBy: String(row['Represented by'] || '').trim() || null,
                  representativeMobile: String(row['Representative mobile'] || '').trim() || null,
                  relationWithOwner: String(row['Relation with plot owner'] || '').trim() || null,
                },
              },
              saleInfo: {
                create: {
                  saleDeedNumber: String(row['Sale deed number'] || '').trim() || null,
                  saleDeedDate: parseExcelDate(row['Sale deed registration date']),
                  registrationOffice: regOffice,
                  registeredAtSro: registeredAtSro,
                  saleCount: row['Sale count'] ? parseInt(String(row['Sale count'])) || null : null,
                },
              },
              payments: paymentsToCreate.length > 0 ? { create: paymentsToCreate } : undefined,
            },
          });
        });

        imported++;
      } catch (err) {
        importErrors.push({
          row: rowNum,
          serial: serialNumber,
          error: err instanceof Error ? err.message : 'Unknown error',
        });
      }
    }

    await createAuditLog({
      userId: user.userId,
      action: 'IMPORT_PLOTS',
      tableName: 'plots',
      recordId: 'system_import',
      details: {
        totalRows: rawRows.length,
        imported,
        skipped,
        failed: importErrors.length,
      },
    });

    return NextResponse.json({
      success: true,
      imported,
      skipped,
      failed: importErrors.length,
      validationErrors: errorRows.length,
      importErrors,
    });
  } catch (error) {
    console.error('Import error:', error);
    return NextResponse.json(
      { error: 'Import failed: ' + (error instanceof Error ? error.message : 'Unknown error') },
      { status: 500 }
    );
  }
}
