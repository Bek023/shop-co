import { Link } from 'react-router';
import { EmptyState } from '../../../components/ui/EmptyState/EmptyState';
import { useAsync } from '../../../hooks/useAsync';
import { getUserOrders } from '../../../services/orderService';
import type { OrderStatus } from '../../../types/order';
import { formatPrice } from '../../../utils/price';
import styles from './OrderList.module.css';

interface OrderListProps {
  userId: string;
}

const dateFormatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' });

const statusLabels: Record<OrderStatus, string> = {
  processing: 'Processing',
};

export function OrderList({ userId }: OrderListProps) {
  const { data, error, loading } = useAsync(() => getUserOrders(userId), userId);

  if (loading) {
    return (
      <div role="status" className={styles.loading}>
        Loading your orders
      </div>
    );
  }

  if (error !== null) {
    return (
      <div role="alert" className={styles.alert}>
        <p>Something went wrong. Please try again.</p>
      </div>
    );
  }

  if (data === null || data.length === 0) {
    return (
      <EmptyState
        title="You have no orders yet"
        message="When you place an order, it will appear here."
        action={
          <Link to="/category/all" className={styles.link}>
            Start shopping
          </Link>
        }
      />
    );
  }

  return (
    <table role="table" className={styles.table} aria-label="Order history">
      <thead role="rowgroup">
        <tr role="row">
          <th role="columnheader" scope="col">
            Order
          </th>
          <th role="columnheader" scope="col">
            Date
          </th>
          <th role="columnheader" scope="col">
            Total
          </th>
          <th role="columnheader" scope="col">
            Status
          </th>
        </tr>
      </thead>
      <tbody role="rowgroup">
        {data.map((order) => (
          <tr key={order.number} role="row">
            <td role="cell" data-label="Order">
              <Link to={`/order/${order.number}`}>{order.number}</Link>
            </td>
            <td role="cell" data-label="Date">
              {dateFormatter.format(new Date(order.createdAt))}
            </td>
            <td role="cell" data-label="Total">
              {formatPrice(order.totals.total)}
            </td>
            <td role="cell" data-label="Status">
              {statusLabels[order.status]}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
