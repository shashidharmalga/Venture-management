import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/utils';
import { plots } from '@/lib/staticData';
import * as XLSX from 'xlsx';

function ci(hay: string | null | undefined, needle: string): boolean {
  return !!hay && hay.toLowerCase().includes(needle.toLowerCase());
}

export async function GET(request: NextRequest) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const plotStatus = searchParams.get('plotStatus') || undefined;
  const venture = searchParams.get('venture') || undefined;

  const filtered = plots.filter((p) => {
    if (plotStatus && !ci(p.plotStatus, plotStatus)) return false;
    if (venture && !ci(p.venture, venture)) return false;
    return true;
  });

  // Sort by serialNumber ascending
  filtered.sort((a, b) => a.serialNumber.localeCompare(b.serialNumber));

  const rows = filtered.map((plot) => {
    const membership = plot.payments.find((p) => p.paymentType === 'MEMBERSHIP');
    const survey = plot.payments.find((p) => p.paymentType === 'SURVEY');

    return {
      'Serial number': plot.serialNumber,
      'Plot owner name': plot.owner?.ownerName || '',
      'Plot owner mobile': plot.owner?.ownerMobile || '',
      'Resident of': plot.owner?.residentOf || '',
      'Represented by': plot.owner?.representedBy || '',
      'Representative mobile': plot.owner?.representativeMobile || '',
      'Relation with plot owner': plot.owner?.relationWithOwner || '',
      'Plot area': plot.plotArea || '',
      'Survey number': plot.surveyNumber || '',
      'Venture': plot.venture || '',
      'Sale deed number': plot.saleInfo?.saleDeedNumber || '',
      'Sale deed registration date': plot.saleInfo?.saleDeedDate
        ? new Date(plot.saleInfo.saleDeedDate).toLocaleDateString('en-IN')
        : '',
      'Registration office': plot.saleInfo?.registrationOffice || '',
      'Sale count': plot.saleInfo?.saleCount || '',
      'Plot status': plot.plotStatus || '',
      'LRS status': plot.lrsStatus || '',
      'Fencing status': plot.fencingStatus || '',
      'Membership date & amount': membership
        ? `${membership.receiptDate ? new Date(membership.receiptDate).toLocaleDateString('en-IN') : ''} - ${membership.amount || ''}`
        : '',
      'Survey date & amount': survey
        ? `${survey.receiptDate ? new Date(survey.receiptDate).toLocaleDateString('en-IN') : ''} - ${survey.amount || ''}`
        : '',
    };
  });

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Plot Records');

  worksheet['!cols'] = [
    { wch: 15 }, { wch: 25 }, { wch: 15 }, { wch: 20 }, { wch: 20 },
    { wch: 15 }, { wch: 20 }, { wch: 12 }, { wch: 15 }, { wch: 30 },
    { wch: 20 }, { wch: 20 }, { wch: 25 }, { wch: 10 }, { wch: 15 },
    { wch: 15 }, { wch: 15 }, { wch: 25 }, { wch: 25 },
  ];

  const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });

  return new NextResponse(buffer, {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': `attachment; filename="plot-records-${new Date().toISOString().slice(0, 10)}.xlsx"`,
    },
  });
}
