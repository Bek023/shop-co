import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router';
import cartIcon from '../../../assets/icons/cart.svg';
import chevronDownIcon from '../../../assets/icons/chevron-down.svg';
import userIcon from '../../../assets/icons/user.svg';
import { SearchForm } from '../../../features/search/SearchForm/SearchForm';
import { useCart } from '../../../store/cart/useCart';
import { useSession } from '../../../store/session/useSession';
import { CartBadge } from '../CartBadge/CartBadge';
import styles from './Header.module.css';

const SHOP_LINKS = [
  { label: 'Casual', to: '/category/casual' },
  { label: 'Formal', to: '/category/formal' },
  { label: 'Party', to: '/category/party' },
  { label: 'Gym', to: '/category/gym' },
  { label: 'All products', to: '/category/all' },
];

export function Header() {
  const { count } = useCart();
  const { user } = useSession();
  const [open, setOpen] = useState(false);
  const shopItemRef = useRef<HTMLLIElement>(null);
  const shopButtonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent): void => {
      if (!shopItemRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      shopButtonRef.current?.focus();
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <header>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          SHOP.CO
        </Link>
        <nav aria-label="Main">
          <ul className={styles.menu}>
            <li ref={shopItemRef} className={styles.shopItem}>
              <button
                type="button"
                ref={shopButtonRef}
                className={styles.shopButton}
                aria-expanded={open}
                aria-controls={listId}
                onClick={() => setOpen((value) => !value)}
              >
                Shop
                <img src={chevronDownIcon} alt="" className={styles.chevron} />
              </button>
              {open ? (
                <ul id={listId} className={styles.shopList}>
                  {SHOP_LINKS.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className={styles.shopLink}
                        onClick={() => setOpen(false)}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
            <li>
              <Link to="/category/all?sale=1">On Sale</Link>
            </li>
            <li>
              <Link to="/category/all?new=1">New Arrivals</Link>
            </li>
            <li>
              <Link to="/#brands">Brands</Link>
            </li>
          </ul>
        </nav>
        <div className={styles.search}>
          <SearchForm />
        </div>
        <div className={styles.icons}>
          <Link
            to="/cart"
            className={styles.iconLink}
            aria-label={count === 1 ? 'Cart, 1 item' : `Cart, ${count} items`}
          >
            <img src={cartIcon} alt="" className={styles.icon} />
            <CartBadge count={count} />
          </Link>
          <Link
            to={user ? '/profile' : '/login'}
            className={styles.iconLink}
            aria-label={user ? 'Profile' : 'Log in'}
          >
            <img src={userIcon} alt="" className={styles.icon} />
          </Link>
        </div>
      </div>
    </header>
  );
}
