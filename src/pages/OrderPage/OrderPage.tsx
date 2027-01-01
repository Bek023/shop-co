import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { Breadcrumbs } from '../../components/layout/Breadcrumbs/Breadcrumbs';
import { Button } from '../../components/ui/Button/Button';
import { OrderSummary } from '../../features/cart/OrderSummary/OrderSummary';
import { colorOptions } from '../../data/colors';
import { useAsync } from '../../hooks/useAsync';
import { usePageTitle } from '../../hooks/usePageTitle';
import { getOrder } from '../../services/orderService';
import { useSession } from '../../store/session/useSession';
import { formatPrice } from '../../utils/price';
import { NotFoundPage } from '../NotFoundPage/NotFoundPage';
import styles from './OrderPage.module.css';

const dateFormatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' });

const paymentLabels = {
  card: 'Card',
  cash: 'Cash on delivery',
};

export function OrderPage() {
  const { number = '' } = useParams();
  const { user } = useSession();
  const [attempt, setAttempt] = useState(0);
  const {
    data: order,
    error,
    loading,
  } = useAsync(() => getOrder(number), `order-${number}-${attempt}`);

  const visible =
    order !== null && (order.userId === undefined || order.userId === user?.id);

  usePageTitle(visible ? `Order ${number}` : null);

  if (loading) {
    return (
      <div className={styles.page}>
        <div role="status" className={styles.loading}>
          Loading your order
        </div>
      </div>
    );
  }

  if (error !== null) {
    return (
      <div className={styles.page}>
        <div role="alert" className={styles.alert}>
          <p>Something went wrong. Please try again.</p>
          <Button variant="outline" onClick={() => setAttempt((value) => value + 1)}>
            Try again
          </Button>
        </div>
      </div>
    );
  }

  if (order === null || (order.userId !== undefined && order.userId !== user?.id)) {
    return <NotFoundPage />;
  }

  return (
    <div className={styles.page}>
      <div className={styles.crumbs}>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Order' }]} />
      </div>
      <h1>Thank you for your order</h1>
      <div className={styles.columns}>
        <div className={styles.main}>
          <dl className={styles.details}>
            <div>
              <dt>Order number</dt>
              <dd>{number}</dd>
            </div>
            <div>
              <dt>Date</dt>
              <dd>{dateFormatter.format(new Date(order.createdAt))}</dd>
            </div>
            <div>
              <dt>Payment method</dt>
              <dd>{paymentLabels[order.paymentMethod]}</dd>
            </div>
            <div>
              <dt>Contact</dt>
              <dd>
                <p>
                  {order.contact.firstName} {order.contact.lastName}
                </p>
                <p>{order.contact.phone}</p>
                <p>{order.contact.email}</p>
              </dd>
            </div>
            <div>
              <dt>Delivery address</dt>
              <dd>
                <p>{order.address.street}</p>
                <p>
                  {order.address.city}, {order.address.postalCode}
                </p>
                <p>{order.address.country}</p>
              </dd>
            </div>
          </dl>
          <ul aria-label="Order items" className={styles.list}>
            {order.lines.map((line) => {
              const color =
                colorOptions.find((option) => option.slug === line.color)?.name ??
                line.color;
              return (
                <li key={`${line.productId}-${line.color}-${line.size}`}>
                  <div className={styles.info}>
                    <p className={styles.name}>{line.name}</p>
                    <p className={styles.option}>
                      {line.size}, {color}, Qty {line.quantity}
                    </p>
                  </div>
                  <p className={styles.price}>
                    {formatPrice(line.price * line.quantity)}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
        <OrderSummary totals={order.totals} discountPercent={order.discountPercent}>
          <Link to="/" className={styles.link}>
            Continue Shopping
          </Link>
        </OrderSummary>
      </div>
    </div>
  );
}
