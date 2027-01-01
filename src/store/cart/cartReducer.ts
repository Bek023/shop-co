export interface CartLine {
  productId: string;
  color: string;
  size: string;
  quantity: number;
}

export type CartLineKey = Omit<CartLine, 'quantity'>;

export interface CartState {
  lines: CartLine[];
  promoCode: string | null;
}

export type CartAction =
  | { type: 'add'; line: CartLine }
  | { type: 'remove'; key: CartLineKey }
  | { type: 'setQuantity'; key: CartLineKey; quantity: number }
  | { type: 'applyPromo'; code: string }
  | { type: 'removePromo' }
  | { type: 'clear' };

const MIN_QUANTITY = 1;
const MAX_QUANTITY = 99;

function clampQuantity(quantity: number): number {
  return Math.min(Math.max(quantity, MIN_QUANTITY), MAX_QUANTITY);
}

function isSameLine(line: CartLine, key: CartLineKey): boolean {
  return (
    line.productId === key.productId && line.color === key.color && line.size === key.size
  );
}

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'add': {
      const quantity = clampQuantity(action.line.quantity);
      const existingIndex = state.lines.findIndex((line) =>
        isSameLine(line, action.line),
      );
      if (existingIndex === -1) {
        return { ...state, lines: [...state.lines, { ...action.line, quantity }] };
      }
      return {
        ...state,
        lines: state.lines.map((line, index) =>
          index === existingIndex
            ? { ...line, quantity: clampQuantity(line.quantity + quantity) }
            : line,
        ),
      };
    }
    case 'remove':
      return {
        ...state,
        lines: state.lines.filter((line) => !isSameLine(line, action.key)),
      };
    case 'setQuantity': {
      const quantity = clampQuantity(action.quantity);
      return {
        ...state,
        lines: state.lines.map((line) =>
          isSameLine(line, action.key) ? { ...line, quantity } : line,
        ),
      };
    }
    case 'applyPromo':
      return { ...state, promoCode: action.code };
    case 'removePromo':
      return { ...state, promoCode: null };
    case 'clear':
      return { lines: [], promoCode: null };
  }
}

export function isCartState(value: unknown): value is CartState {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const candidate = value as Partial<Record<'lines' | 'promoCode', unknown>>;
  if (!Array.isArray(candidate.lines)) return false;
  const linesValid = candidate.lines.every((line: unknown) => {
    if (typeof line !== 'object' || line === null || Array.isArray(line)) return false;
    const item = line as Record<string, unknown>;
    return (
      typeof item.productId === 'string' &&
      typeof item.color === 'string' &&
      typeof item.size === 'string' &&
      typeof item.quantity === 'number' &&
      Number.isInteger(item.quantity) &&
      item.quantity >= MIN_QUANTITY &&
      item.quantity <= MAX_QUANTITY
    );
  });
  if (!linesValid) return false;
  return typeof candidate.promoCode === 'string' || candidate.promoCode === null;
}
