import { z } from 'zod';

export const plotSchema = z.object({
  serialNumber: z.string().min(1, 'Serial number is required'),
  plotArea: z.string().optional(),
  surveyNumber: z.string().optional(),
  venture: z.string().optional(),
  plotStatus: z.string().optional(),
  lrsStatus: z.string().optional(),
  fencingStatus: z.string().optional(),
  digitalSurvey: z.string().optional(),
  description: z.string().optional(),
  remarks: z.string().optional(),

  // Owner
  ownerName: z.string().min(1, 'Owner name is required'),
  ownerMobile: z.string().optional(),
  residentOf: z.string().optional(),
  representedBy: z.string().optional(),
  representativeMobile: z.string().optional(),
  relationWithOwner: z.string().optional(),

  // Sale
  saleDeedNumber: z.string().optional(),
  saleDeedDate: z.string().optional(),
  registrationOffice: z.string().optional(),
  registeredAtSro: z.string().optional(),
  saleCount: z.number().optional(),

  // Payments
  payments: z.array(z.object({
    paymentType: z.string().min(1, 'Payment type is required'),
    payerName: z.string().optional(),
    referenceNumber: z.string().optional(),
    amount: z.number().optional(),
    bank: z.string().optional(),
    receiptDate: z.string().optional(),
    referenceImages: z.array(z.string()).optional(),
  })).optional(),
});

export type PlotFormData = z.infer<typeof plotSchema>;

export const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const searchSchema = z.object({
  q: z.string().optional(),
  plotStatus: z.string().optional(),
  venture: z.string().optional(),
  lrsStatus: z.string().optional(),
  page: z.coerce.number().default(1),
  limit: z.coerce.number().default(20),
  sortBy: z.string().default('serialNumber'),
  sortOrder: z.enum(['asc', 'desc']).default('asc'),
});

export type SearchParams = z.infer<typeof searchSchema>;
