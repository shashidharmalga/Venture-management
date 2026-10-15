import { z } from 'zod';

export const ownerSchema = z.object({
  ownerName: z.string().min(1, 'Owner name is required'),
  ownerMobile: z.string().nullable().optional(),
  residentOf: z.string().nullable().optional(),
  representedBy: z.string().nullable().optional(),
  representativeMobile: z.string().nullable().optional(),
  relationWithOwner: z.string().nullable().optional(),
});

export type OwnerFormData = z.infer<typeof ownerSchema>;

export const saleInfoSchema = z.object({
  saleDeedNumber: z.string().nullable().optional(),
  saleDeedDate: z.string().nullable().optional(),
  registrationOffice: z.string().nullable().optional(),
  registeredAtSro: z.string().nullable().optional(),
  saleCount: z.union([z.number(), z.string()]).nullable().optional(),
});

export type SaleInfoFormData = z.infer<typeof saleInfoSchema>;

export const paymentItemSchema = z.object({
  id: z.string().optional(),
  paymentType: z.string().min(1, 'Payment type is required'),
  payerName: z.string().nullable().optional(),
  referenceNumber: z.string().nullable().optional(),
  amount: z.union([z.number(), z.string()]).nullable().optional(),
  bank: z.string().nullable().optional(),
  receiptDate: z.string().nullable().optional(),
  referenceImages: z.array(z.string()).optional(),
});

export type PaymentFormData = z.infer<typeof paymentItemSchema>;

export const plotSchema = z.object({
  serialNumber: z.string().min(1, 'Serial number is required'),
  plotArea: z.string().nullable().optional(),
  surveyNumber: z.string().nullable().optional(),
  venture: z.string().nullable().optional(),
  plotStatus: z.string().nullable().optional(),
  lrsStatus: z.string().nullable().optional(),
  fencingStatus: z.string().nullable().optional(),
  digitalSurvey: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  remarks: z.string().nullable().optional(),

  // Owner fields (embedded)
  ownerName: z.string().min(1, 'Owner name is required'),
  ownerMobile: z.string().nullable().optional(),
  residentOf: z.string().nullable().optional(),
  representedBy: z.string().nullable().optional(),
  representativeMobile: z.string().nullable().optional(),
  relationWithOwner: z.string().nullable().optional(),

  // Sale fields (embedded)
  saleDeedNumber: z.string().nullable().optional(),
  saleDeedDate: z.string().nullable().optional(),
  registrationOffice: z.string().nullable().optional(),
  registeredAtSro: z.string().nullable().optional(),
  saleCount: z.union([z.number(), z.string()]).nullable().optional(),

  // Payments array (embedded)
  payments: z.array(paymentItemSchema).optional(),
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
  followUp: z.string().optional(),
  membershipStatus: z.string().optional(),
  page: z.coerce.number().default(1),
  limit: z.coerce.number().default(20),
  sortBy: z.string().default('serialNumber'),
  sortOrder: z.enum(['asc', 'desc']).default('asc'),
});

export type SearchParams = z.infer<typeof searchSchema>;
