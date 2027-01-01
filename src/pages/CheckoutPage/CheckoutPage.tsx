import { useState } from 'react';
import { Navigate } from 'react-router';
import { Breadcrumbs } from '../../components/layout/Breadcrumbs/Breadcrumbs';
import { Button } from '../../components/ui/Button/Button';
import { OrderSummary } from '../../features/cart/OrderSummary/OrderSummary';
import { useCartDetails } from '../../features/cart/useCartDetails';
import {
  CheckoutForm,
  type CheckoutValues,
} from '../../features/checkout/CheckoutForm/CheckoutForm';
import { colorOptions } from '../../data/colors';
import { createOrder } from '../../services/orderService';
import { useCart } from '../../store/cart/useCart';
import { useSession } from '../../store/session/useSession';
import { usePageTitle } from '../../hooks/usePageTitle';
import { formatPrice } from '../../utils/price';
import styles from './CheckoutPage.module.css';

export function CheckoutPage() {
  usePageTitle('Checkout');
  const { lines, clear } = useCart();
  const { user, refresh } = useSession();
  const { items, totals, promoCode, discountPercent, loading, error, retry } =
    useCartDetails();
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  const placeOrder = async (values: CheckoutValues) => {
    setFailed(false);
    try {
      const order = await createOrder({
        userId: user?.id,
        lines: items.map(({ product, line }) => ({
          productId: line.productId,
          name: product.name,
          color: line.color,
          size: line.size,
          quantity: line.quantity,
          price: product.price,
        })),
        contact: {
          firstName: values.firstName.trim(),
          lastName: values.lastName.trim(),
          phone: values.phone.trim(),
          email: values.email.trim(),
        },
        address: {
          country: values.country.trim(),
          city: values.city.trim(),
          street: values.street.trim(),
          postalCode: values.postalCode.trim(),
        },
        paymentMethod: values.paymentMethod,
        totals,
        discountPercent,
        promoCode,
      });
      setOrderNumber(order.number);
      clear();
      refresh();
    } catch {
      setFailed(true);
    }
  };

  if (orderNumber !== null) {
    return <Navigate to={`/order/${orderNumber}`} replace />;
  }

  if (lines.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  if (!loading && error === null && items.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  return (
    <div className={styles.page}>
      <div className={styles.crumbs}>
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Cart', to: '/cart' },
            { label: 'Checkout' },
          ]}
        />
      </div>
      <h1>CHECKOUT</h1>
      {error !== null ? (
        <div role="alert" className={styles.alert}>
          <p>Something went wrong. Please try again.</p>
          <Button variant="outline" onClick={retry}>
            Try again
          </Button>
        </div>
      ) : loading ? (
        <div role="status" className={styles.loading}>
          Loading your order
        </div>
      ) : (
        <CheckoutForm
          defaultName={user?.name ?? ''}
          defaultEmail={user?.email ?? ''}
          failed={failed}
          onSubmit={placeOrder}
        >
          {(action) => (
            <div className={styles.side}>
              <ul aria-label="Order items" className={styles.list}>
                {items.map(({ product, line }) => {
                  const color =
                    colorOptions.find((option) => option.slug === line.color)?.name ??
                    line.color;
                  return (
                    <li key={`${line.productId}-${line.color}-${line.size}`}>
                      <img src={product.images[0]} alt="" className={styles.image} />
                      <div className={styles.info}>
                        <p className={styles.name}>{product.name}</p>
                        <p className={styles.option}>
                          {line.size}, {color}, Qty {line.quantity}
                        </p>
                      </div>
                      <p className={styles.price}>
                        {formatPrice(product.price * line.quantity)}
                      </p>
                    </li>
                  );
                })}
              </ul>
              <OrderSummary totals={totals} discountPercent={discountPercent}>
                {action}
              </OrderSummary>
            </div>
          )}
        </CheckoutForm>
      )}
    </div>
  );
}
