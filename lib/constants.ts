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
