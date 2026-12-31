const REQUIRED = 'This field is required.';

export function required(value: string): string | undefined {
  return value.trim() === '' ? REQUIRED : undefined;
}

export function email(value: string): string | undefined {
  const missing = required(value);
  if (missing !== undefined) return missing;
  const trimmed = value.trim();
  const parts = trimmed.split('@');
  const domain = parts[1] ?? '';
  const domainParts = domain.split('.');
  if (
    /\s/.test(trimmed) ||
    parts.length !== 2 ||
    parts[0] === '' ||
    domainParts.length < 2 ||
    domainParts.some((part) => part === '')
  ) {
    return 'Enter a valid email address.';
  }
  return undefined;
}

export function minLength(length: number): (value: string) => string | undefined {
  return (value: string) => {
    if (required(value) !== undefined) return REQUIRED;
    return value.length < length ? `Use at least ${length} characters.` : undefined;
  };
}

export function phone(value: string): string | undefined {
  const missing = required(value);
  if (missing !== undefined) return missing;
  const trimmed = value.trim();
  const digits = trimmed.match(/\d/g) ?? [];
  if (!/^\+?[\d\s()[\]-]+$/.test(trimmed) || digits.length < 7 || digits.length > 15) {
    return 'Enter a valid phone number.';
  }
  return undefined;
}

export function postalCode(value: string): string | undefined {
  const missing = required(value);
  if (missing !== undefined) return missing;
  const trimmed = value.trim();
  if (!/^[A-Za-z0-9 -]{3,10}$/.test(trimmed) || !/[A-Za-z0-9]/.test(trimmed)) {
    return 'Enter a valid postal code.';
  }
  return undefined;
}

function luhnValid(digits: string): boolean {
  let sum = 0;
  let double = false;
  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let digit = Number(digits[i]);
    if (double) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    double = !double;
    sum += digit;
  }
  return sum % 10 === 0;
}

export function cardNumber(value: string): string | undefined {
  const missing = required(value);
  if (missing !== undefined) return missing;
  const digits = value.trim().replace(/ /g, '');
  if (!/^\d{13,19}$/.test(digits) || !luhnValid(digits)) {
    return 'Enter a valid card number.';
  }
  return undefined;
}

export function cardExpiry(value: string, now: Date = new Date()): string | undefined {
  const missing = required(value);
  if (missing !== undefined) return missing;
  const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(value.trim());
  if (match === null) return 'Use the MM/YY format.';
  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  if (
    year < now.getFullYear() ||
    (year === now.getFullYear() && month < now.getMonth() + 1)
  ) {
    return 'This card has expired.';
  }
  return undefined;
}

export function cvc(value: string): string | undefined {
  const missing = required(value);
  if (missing !== undefined) return missing;
  return /^\d{3,4}$/.test(value.trim()) ? undefined : 'Enter a valid security code.';
}
