import { useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { readStorage, writeStorage } from '../../utils/storage';
import { cartReducer, isCartState, type CartState } from './cartReducer';
import { CartContext, type CartContextValue } from './useCart';

const STORAGE_KEY = 'shopco.cart';

const emptyCart: CartState = { lines: [], promoCode: null };

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [state, dispatch] = useReducer(cartReducer, null, () =>
    readStorage(STORAGE_KEY, isCartState, emptyCart),
  );

  useEffect(() => {
    writeStorage(STORAGE_KEY, state);
  }, [state]);

  const value = useMemo<CartContextValue>(
    () => ({
      lines: state.lines,
      promoCode: state.promoCode,
      count: state.lines.reduce((sum, line) => sum + line.quantity, 0),
      add: (line) => dispatch({ type: 'add', line }),
      remove: (key) => dispatch({ type: 'remove', key }),
      setQuantity: (key, quantity) => dispatch({ type: 'setQuantity', key, quantity }),
      applyPromo: (code) => dispatch({ type: 'applyPromo', code }),
      removePromo: () => dispatch({ type: 'removePromo' }),
      clear: () => dispatch({ type: 'clear' }),
    }),
    [state],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
