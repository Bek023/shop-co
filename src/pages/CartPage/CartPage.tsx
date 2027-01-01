import { useState } from 'react';
import { Link } from 'react-router';
import arrowRightWhite from '../../assets/icons/arrow-right-white.svg';
import { Breadcrumbs } from '../../components/layout/Breadcrumbs/Breadcrumbs';
import { Button } from '../../components/ui/Button/Button';
import { EmptyState } from '../../components/ui/EmptyState/EmptyState';
import { CartItem } from '../../features/cart/CartItem/CartItem';
import { OrderSummary } from '../../features/cart/OrderSummary/OrderSummary';
import { PromoForm } from '../../features/cart/OrderSummary/PromoForm';
import { findPromo } from '../../features/cart/promo';
import { useCartDetails } from '../../features/cart/useCartDetails';
import { useCart } from '../../store/cart/useCart';
import { useSession } from '../../store/session/useSession';
import { usePageTitle } from '../../hooks/usePageTitle';
import styles from './CartPage.module.css';

export function CartPage() {
  usePageTitle('Cart');
  const { lines, setQuantity, remove, applyPromo, removePromo } = useCart();
  const { user } = useSession();
  const [promoError, setPromoError] = useState<string | null>(null);
  const { items, totals, promoCode, discountPercent, loading, error, retry } =
    useCartDetails();

  const emptyCart = (
    <EmptyState
      title="Your cart is empty"
      message="Add something you like and come back here."
      action={
        <Link to="/category/all" className={styles.link}>
          Go shopping
        </Link>
      }
    />
  );

  const onApply = (code: string) => {
    const result = findPromo(code, user);
    if (result.ok) {
      setPromoError(null);
      applyPromo(result.code);
    } else {
      setPromoError(
        result.error === 'used'
          ? 'This promo code has already been used.'
          : 'This promo code does not exist.',
      );
    }
  };

  const onRemove = () => {
    setPromoError(null);
    removePromo();
  };

  return (
    <div className={styles.page}>
      <div className={styles.crumbs}>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Cart' }]} />
      </div>
      <h1>YOUR CART</h1>
      {lines.length === 0 ? (
        emptyCart
      ) : error !== null ? (
        <div role="alert" className={styles.alert}>
          <p>Something went wrong. Please try again.</p>
          <Button variant="outline" onClick={retry}>
            Try again
          </Button>
        </div>
      ) : loading ? (
        <div role="status" className={styles.loading}>
          Loading your cart
        </div>
      ) : items.length === 0 ? (
        emptyCart
      ) : (
        <div className={styles.columns}>
          <ul aria-label="Cart items" className={styles.list}>
            {items.map(({ product, line }) => {
              const key = {
                productId: line.productId,
                color: line.color,
                size: line.size,
              };
              return (
                <li key={`${line.productId}-${line.color}-${line.size}`}>
                  <CartItem
                    product={product}
                    color={line.color}
                    size={line.size}
                    quantity={line.quantity}
                    onQuantityChange={(quantity) => setQuantity(key, quantity)}
                    onRemove={() => remove(key)}
                  />
                </li>
              );
            })}
          </ul>
          <OrderSummary totals={totals} discountPercent={discountPercent}>
            <PromoForm
              appliedCode={promoCode}
              error={promoError}
              onApply={onApply}
              onRemove={onRemove}
            />
            <Link to="/checkout" className={styles.checkout}>
              Go to Checkout
              <img src={arrowRightWhite} alt="" width={24} height={24} />
            </Link>
          </OrderSummary>
        </div>
      )}
    </div>
  );
}
