/**
 * Static in-memory data store.
 * Replaces the database for now. To add a real DB later,
 * swap out this module and update the API routes that import it.
 */

// ─── Types ────────────────────────────────────────────────────────────────────

export type PaymentType = string;
export type UserRole = 'ADMIN' | 'STAFF';

export interface Payment {
  id: string;
  plotId: string;
  paymentType: PaymentType;
  payerName?: string | null;
  referenceNumber?: string | null;
  amount?: number | null;
  bank?: string | null;
  receiptDate?: Date | null;
  createdAt: Date;
  referenceImages?: string[];
}

export interface Owner {
  id: string;
  plotId: string;
  ownerName: string;
  ownerMobile?: string | null;
  residentOf?: string | null;
  representedBy?: string | null;
  representativeMobile?: string | null;
  relationWithOwner?: string | null;
}

export interface SaleInfo {
  id: string;
  plotId: string;
  saleDeedNumber?: string | null;
  saleDeedDate?: Date | null;
  registrationOffice?: string | null;
  registeredAtSro?: string | null;
  saleCount?: number | null;
}

export interface Plot {
  id: string;
  serialNumber: string;
  plotNumber: string;
  plotArea?: string | null;
  surveyNumber?: string | null;
  venture?: string | null;
  plotStatus?: string | null;
  lrsStatus?: string | null;
  fencingStatus?: string | null;
  digitalSurvey?: string | null;
  description?: string | null;
  remarks?: string | null;
  createdAt: Date;
  updatedAt: Date;
  owner?: Owner | null;
  saleInfo?: SaleInfo | null;
  payments: Payment[];
}

export interface StaticUser {
  id: string;
  username: string;
  email: string;
  /** Plaintext password for static/demo mode only. Use hashed passwords when adding a real DB. */
  passwordHash: string;
  role: UserRole;
}

// ─── Static users ─────────────────────────────────────────────────────────────

export const STATIC_USERS: StaticUser[] = [
  {
    id: 'user-admin-1',
    username: 'admin',
    email: 'admin@plotrecords.local',
    passwordHash: 'admin123',
    role: 'ADMIN',
  },
  {
    id: 'user-staff-1',
    username: 'staff',
    email: 'staff@plotrecords.local',
    passwordHash: 'staff123',
    role: 'STAFF',
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

let _idCounter = 100;
export function newId(prefix = 'id'): string {
  return `${prefix}-${Date.now()}-${++_idCounter}`;
}

// ─── Seed data ────────────────────────────────────────────────────────────────

const seedPlots: Plot[] = [
  {
    id: 'plot-1',
    serialNumber: 'NM-RP-584-',
    plotNumber: '584',
    plotArea: '200 Sq.Yds',
    surveyNumber: 'Sy No. 123',
    venture: 'Shamshabad Airport Paradise Colony Phase-II',
    plotStatus: 'Encroached',
    lrsStatus: 'Pending L1',
    fencingStatus: 'Not Fenced',
    digitalSurvey: 'Done',
    remarks:
      'Plot No: 584 is encroached by Chennaiah Goud. Membership PAID in FULL. Survey amount PAID as mentioned below:',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
    owner: {
      id: 'owner-1',
      plotId: 'plot-1',
      ownerName: 'Rudra Sreenivas',
      ownerMobile: '9866228671',
      residentOf: 'Hyderabad',
      representedBy: null,
      representativeMobile: null,
      relationWithOwner: 'Self',
    },
    saleInfo: {
      id: 'sale-1',
      plotId: 'plot-1',
      saleDeedNumber: 'DOC-2024-584',
      saleDeedDate: new Date('2024-01-15'),
      registrationOffice: 'SHADNAGAR(1411)',
      registeredAtSro: 'SHADNAGAR(1411)',
      saleCount: 1,
    },
    payments: [
      {
        id: 'pay-1',
        plotId: 'plot-1',
        paymentType: 'MEMBERSHIP',
        payerName: 'Rudra Sreenivas',
        referenceNumber: 'UTR: 521874449011',
        amount: 5000,
        bank: 'Union Bank of India UPI',
        receiptDate: new Date('2025-08-06'),
        createdAt: new Date('2025-08-06'),
      },
      {
        id: 'pay-2',
        plotId: 'plot-1',
        paymentType: 'SURVEY',
        payerName: 'Rudra Sreenivas',
        referenceNumber: 'UTR: 627411056968',
        amount: 7500,
        bank: 'Survey amount cb:--Sudhir MV – IDFC – UPI',
        receiptDate: new Date('2025-10-01'),
        createdAt: new Date('2025-10-01'),
      },
    ],
  },
  {
    id: 'plot-2',
    serialNumber: 'NM-SP-100-',
    plotNumber: '100',
    plotArea: '150 Sq.Yds',
    surveyNumber: 'Sy No. 45',
    venture: 'Shamshabad Airport Paradise Colony Phase-I',
    plotStatus: 'Clear',
    lrsStatus: 'Applied',
    fencingStatus: 'Fenced',
    digitalSurvey: 'Not Done',
    remarks: null,
    createdAt: new Date('2023-06-20'),
    updatedAt: new Date('2023-06-20'),
    owner: {
      id: 'owner-2',
      plotId: 'plot-2',
      ownerName: 'Priya Sharma',
      ownerMobile: '9876543210',
      residentOf: 'Secunderabad',
      representedBy: null,
      representativeMobile: null,
      relationWithOwner: 'Self',
    },
    saleInfo: {
      id: 'sale-2',
      plotId: 'plot-2',
      saleDeedNumber: 'DOC-2023-100',
      saleDeedDate: new Date('2023-06-20'),
      registrationOffice: 'FAROOQ NAGAR(1415)',
      registeredAtSro: 'FAROOQ NAGAR(1415)',
      saleCount: 1,
    },
    payments: [
      {
        id: 'pay-3',
        plotId: 'plot-2',
        paymentType: 'MEMBERSHIP',
        payerName: 'Priya Sharma',
        referenceNumber: 'UTR: 112233445566',
        amount: 5000,
        bank: 'SBI UPI',
        receiptDate: new Date('2023-06-20'),
        createdAt: new Date('2023-06-20'),
      },
    ],
  },
  {
    id: 'plot-3',
    serialNumber: 'OM-RP-250-',
    plotNumber: '250',
    plotArea: '100 Sq.Yds',
    surveyNumber: 'Sy No. 78',
    venture: 'Shamshabad Airport Paradise Colony Phase-II',
    plotStatus: 'Vacant',
    lrsStatus: 'Pending L2',
    fencingStatus: 'Not Fenced',
    digitalSurvey: 'Done',
    remarks: null,
    createdAt: new Date('2022-03-10'),
    updatedAt: new Date('2022-03-10'),
    owner: {
      id: 'owner-3',
      plotId: 'plot-3',
      ownerName: 'Ravi Kumar',
      ownerMobile: '9123456780',
      residentOf: 'Ranga Reddy',
      representedBy: 'Suresh Kumar',
      representativeMobile: '9988776655',
      relationWithOwner: 'Son',
    },
    saleInfo: {
      id: 'sale-3',
      plotId: 'plot-3',
      saleDeedNumber: 'DOC-2022-250',
      saleDeedDate: new Date('2022-03-10'),
      registrationOffice: 'SHADNAGAR(1411)',
      registeredAtSro: 'SHADNAGAR(1411)',
      saleCount: 2,
    },
    payments: [],
  },
  {
    id: 'plot-4',
    serialNumber: 'NM-RP-320-',
    plotNumber: '320',
    plotArea: '200 Sq.Yds',
    surveyNumber: 'Sy No. 99',
    venture: 'Shamshabad Airport Paradise Colony Phase-I',
    plotStatus: 'Clear',
    lrsStatus: 'Applied',
    fencingStatus: 'Fenced',
    digitalSurvey: 'Done',
    remarks: null,
    createdAt: new Date('2024-05-01'),
    updatedAt: new Date('2024-05-01'),
    owner: {
      id: 'owner-4',
      plotId: 'plot-4',
      ownerName: 'Anita Reddy',
      ownerMobile: '9000011111',
      residentOf: 'Hyderabad',
      representedBy: null,
      representativeMobile: null,
      relationWithOwner: 'Self',
    },
    saleInfo: {
      id: 'sale-4',
      plotId: 'plot-4',
      saleDeedNumber: 'DOC-2024-320',
      saleDeedDate: new Date('2024-05-01'),
      registrationOffice: 'FAROOQ NAGAR(1415)',
      registeredAtSro: 'FAROOQ NAGAR(1415)',
      saleCount: 1,
    },
    payments: [
      {
        id: 'pay-4',
        plotId: 'plot-4',
        paymentType: 'MEMBERSHIP',
        payerName: 'Anita Reddy',
        referenceNumber: 'UTR: 998877665544',
        amount: 5000,
        bank: 'HDFC UPI',
        receiptDate: new Date('2024-05-01'),
        createdAt: new Date('2024-05-01'),
      },
      {
        id: 'pay-5',
        plotId: 'plot-4',
        paymentType: 'SURVEY',
        payerName: 'Anita Reddy',
        referenceNumber: 'UTR: 334455667788',
        amount: 7500,
        bank: 'HDFC UPI',
        receiptDate: new Date('2024-06-15'),
        createdAt: new Date('2024-06-15'),
      },
    ],
  },
  {
    id: 'plot-5',
    serialNumber: 'NM-RP-410-',
    plotNumber: '410',
    plotArea: '250 Sq.Yds',
    surveyNumber: 'Sy No. 210',
    venture: 'Shamshabad Airport Paradise Colony Phase-III',
    plotStatus: 'Encroached',
    lrsStatus: 'Not applied',
    fencingStatus: 'Not Fenced',
    digitalSurvey: 'Not Done',
    remarks: 'Under court case.',
    createdAt: new Date('2023-09-12'),
    updatedAt: new Date('2023-09-12'),
    owner: {
      id: 'owner-5',
      plotId: 'plot-5',
      ownerName: 'Mohan Das',
      ownerMobile: '9111122233',
      residentOf: 'Vikarabad',
      representedBy: 'Lakshmi Das',
      representativeMobile: '9222233344',
      relationWithOwner: 'Wife',
    },
    saleInfo: {
      id: 'sale-5',
      plotId: 'plot-5',
      saleDeedNumber: 'DOC-2023-410',
      saleDeedDate: new Date('2023-09-12'),
      registrationOffice: 'SHADNAGAR(1411)',
      registeredAtSro: 'SHADNAGAR(1411)',
      saleCount: 1,
    },
    payments: [],
  },
];

// ─── Mutable store (singleton across hot-reloads via globalThis) ───────────────

const g = globalThis as typeof globalThis & { __staticPlots?: Plot[] };
if (!g.__staticPlots) {
  g.__staticPlots = JSON.parse(JSON.stringify(seedPlots), (_key, value) => {
    if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(value)) {
      return new Date(value);
    }
    return value;
  }) as Plot[];
}

// Ensure all existing plots have digitalSurvey and registeredAtSro populated
for (const p of g.__staticPlots) {
  if (!p.digitalSurvey) {
    p.digitalSurvey = 'Done';
  }
  if (!p.saleInfo) {
    p.saleInfo = {
      id: `sale-${p.id}`,
      plotId: p.id,
      registrationOffice: 'SHADNAGAR(1411)',
      registeredAtSro: 'SHADNAGAR(1411)',
      saleCount: 1,
    };
  } else if (!p.saleInfo.registeredAtSro) {
    p.saleInfo.registeredAtSro = p.saleInfo.registrationOffice || 'SHADNAGAR(1411)';
  }
}

export const plots: Plot[] = g.__staticPlots;

// ─── CRUD helpers ─────────────────────────────────────────────────────────────

export function findPlotById(id: string): Plot | undefined {
  return plots.find((p) => p.id === id);
}

export function findPlotBySerialNumber(serialNumber: string): Plot | undefined {
  return plots.find((p) => p.serialNumber === serialNumber);
}

export function insertPlot(plot: Plot): void {
  plots.push(plot);
}

export function updatePlot(id: string, updates: Partial<Plot>): Plot | null {
  const idx = plots.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  plots[idx] = { ...plots[idx], ...updates, updatedAt: new Date() };
  return plots[idx];
}

export function deletePlot(id: string): boolean {
  const idx = plots.findIndex((p) => p.id === id);
  if (idx === -1) return false;
  plots.splice(idx, 1);
  return true;
}
