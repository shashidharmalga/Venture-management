import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/utils';
import { prisma } from '@/lib/prisma';
import * as XLSX from 'xlsx';
import { Prisma } from '@/generated/prisma';

export async function GET(request: NextRequest) {
  const user = authenticateRequest(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const plotStatus = searchParams.get('plotStatus') || undefined;
  const venture = searchParams.get('venture') || undefined;

  try {
    const whereConditions: Prisma.PlotWhereInput[] = [];

    if (plotStatus && plotStatus.trim()) {
      whereConditions.push({
        plotStatus: { equals: plotStatus.trim(), mode: 'insensitive' },
      });
    }

    if (venture && venture.trim()) {
      whereConditions.push({
        venture: { equals: venture.trim(), mode: 'insensitive' },
      });
    }

    const where: Prisma.PlotWhereInput =
      whereConditions.length > 0 ? { AND: whereConditions } : {};

    const plotsList = await prisma.plot.findMany({
      where,
      include: {
        owner: true,
        saleInfo: true,
        payments: true,
      },
      orderBy: { serialNumber: 'asc' },
    });

    const rows = plotsList.map((plot) => {
      const membership = plot.payments.find((p) => p.paymentType === 'MEMBERSHIP' || p.paymentType === 'MEMBERSHIP_AND_SURVEY');
      const survey = plot.payments.find((p) => p.paymentType === 'SURVEY' || p.paymentType === 'MEMBERSHIP_AND_SURVEY');
      const others = plot.payments.filter((p) => p.paymentType === 'OTHERS');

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
        'Other payments': others.length > 0
          ? others.map((o) => `${o.receiptDate ? new Date(o.receiptDate).toLocaleDateString('en-IN') : ''} - ${o.amount || ''}${o.referenceNumber ? ` (${o.referenceNumber})` : ''}`).join('; ')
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
      { wch: 15 }, { wch: 15 }, { wch: 25 }, { wch: 25 }, { wch: 30 },
    ];

    const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });

    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="plot-records-${new Date().toISOString().slice(0, 10)}.xlsx"`,
      },
    });
  } catch (error) {
    console.error('Export error:', error);
    return NextResponse.json({ error: 'Internal server error generating export' }, { status: 500 });
  }
}
