import { Button } from '../../components/ui/Button/Button';
import { OrderList } from '../../features/profile/OrderList/OrderList';
import { useSession } from '../../store/session/useSession';
import { usePageTitle } from '../../hooks/usePageTitle';
import styles from './ProfilePage.module.css';

export function ProfilePage() {
  usePageTitle('My Profile');
  const { user, logout } = useSession();

  if (user === null) {
    return null;
  }

  return (
    <div className={styles.page}>
      <h1>My Profile</h1>
      <section className={styles.user}>
        <div className={styles.details}>
          <p className={styles.name}>{user.name}</p>
          <p className={styles.email}>{user.email}</p>
          {user.promoUsed === false ? (
            <p className={styles.promo}>
              Your promo code: <span className={styles.code}>{user.promoCode}</span>
            </p>
          ) : null}
        </div>
        <Button variant="outline" onClick={logout}>
          Log Out
        </Button>
      </section>
      <h2 className={styles.heading}>Order history</h2>
      <OrderList userId={user.id} />
    </div>
  );
}
