export const VALID_LICENSE_CODES = [
  'TAROT-2026-ALFA',
  'TAROT-2026-BETA',
  'TAROT-2026-GAMA',
  'TAROT-2026-DLTA',
  'TAROT-2026-EPSN',
  'TAROT-2026-ZETA',
  'TAROT-2026-TETA',
  'TAROT-2026-IOTA',
  'TAROT-2026-KAPA',
  'TAROT-2026-LMDA'
];

export const isValidLicense = (code: string): boolean => {
  return VALID_LICENSE_CODES.includes(code.trim().toUpperCase());
};
