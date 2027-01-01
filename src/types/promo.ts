export interface PromoCode {
  code: string;
  percent: number;
}

export type PromoResult =
  { ok: true; code: string; percent: number } | { ok: false; error: 'unknown' | 'used' };
