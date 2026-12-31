import { PERSONAL_PROMO_PERCENT, promoCodes } from '../../data/promoCodes';
import type { PromoResult } from '../../types/promo';
import type { PublicUser } from '../../types/user';

function normalize(code: string): string {
  return code.replace(/\s+/g, '').toUpperCase();
}

export function findPromo(code: string, user: PublicUser | null): PromoResult {
  const normalized = normalize(code);
  if (normalized === '') return { ok: false, error: 'unknown' };
  const common = promoCodes.find((promo) => normalize(promo.code) === normalized);
  if (common !== undefined) {
    return { ok: true, code: common.code, percent: common.percent };
  }
  if (user !== null) {
    const personal = normalize(user.promoCode);
    if (personal !== '' && personal === normalized) {
      if (user.promoUsed) return { ok: false, error: 'used' };
      return { ok: true, code: user.promoCode, percent: PERSONAL_PROMO_PERCENT };
    }
  }
  return { ok: false, error: 'unknown' };
}
