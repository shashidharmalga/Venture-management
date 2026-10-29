export const PLOT_STATUS_OPTIONS = [
  'Clear',
  'Encroached',
  'Vacant',
  'Cut plot',
  'Clear - for re-sale',
];

export const LRS_STATUS_OPTIONS = [
  'Applied',
  'Not applied',
  'Pending L1',
  'Pending L2',
  'Pending L3',
  'Pending L4',
  'Rejected',
];

export const FENCING_STATUS_OPTIONS = [
  'Fenced',
  'Not Fenced',
  'Fencing Collapsed / Damaged',
];

export const PAYMENT_TYPES = [
  'Membership',
  'Survey',
  'Membership & Survey',
  'Others',
] as const;

export type PaymentTypeOption = (typeof PAYMENT_TYPES)[number];

export function normalizePaymentTypeToEnum(
  type?: string | null
): 'MEMBERSHIP' | 'SURVEY' | 'OTHERS' | 'MEMBERSHIP_AND_SURVEY' {
  if (!type) return 'MEMBERSHIP';
  const clean = type.trim().toUpperCase().replace(/[\s&]+/g, '_');
  if (clean === 'SURVEY') return 'SURVEY';
  if (clean === 'OTHERS' || clean === 'OTHER') return 'OTHERS';
  if (clean === 'MEMBERSHIP_AND_SURVEY' || clean === 'MEMBERSHIP_SURVEY') return 'MEMBERSHIP_AND_SURVEY';
  if (clean === 'MEMBERSHIP') return 'MEMBERSHIP';
  return 'OTHERS';
}

export function formatPaymentTypeDisplay(type?: string | null): string {
  if (!type) return '—';
  if (type === 'MEMBERSHIP') return 'Membership';
  if (type === 'SURVEY') return 'Survey';
  if (type === 'OTHERS' || type === 'OTHER') return 'Others';
  if (type === 'MEMBERSHIP_AND_SURVEY') return 'Membership & Survey';
  return type;
}

export const DEFAULT_VENTURES = [
  'Shamshabad Airport Paradise Colony Phase-I',
  'Shamshabad Airport Paradise Colony Phase-II',
  'Shamshabad Airport Paradise Colony Phase-III',
];

export const SRO_OPTIONS = [
  'SHADNAGAR(1411)',
  'FAROOQ NAGAR(1415)',
] as const;

export const DIGITAL_SURVEY_OPTIONS = [
  'Done',
  'Not Done',
] as const;
