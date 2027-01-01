import { Link } from 'react-router';
import { Drawer } from '../../ui/Drawer/Drawer';
import styles from './MobileMenu.module.css';
import { SHOP_LINKS } from './shopLinks';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <Drawer open={open} onClose={onClose} title="Menu" side="left">
      <nav aria-label="Mobile" className={styles.nav}>
        <h3 className={styles.heading}>Shop</h3>
        <ul className={styles.list}>
          {SHOP_LINKS.map((link) => (
            <li key={link.to}>
              <Link to={link.to} className={styles.link} onClick={onClose}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <hr className={styles.divider} />
        <ul className={styles.list}>
          <li>
            <Link to="/category/all?sale=1" className={styles.link} onClick={onClose}>
              On Sale
            </Link>
          </li>
          <li>
            <Link to="/category/all?new=1" className={styles.link} onClick={onClose}>
              New Arrivals
            </Link>
          </li>
          <li>
            <Link to="/#brands" className={styles.link} onClick={onClose}>
              Brands
            </Link>
          </li>
        </ul>
      </nav>
    </Drawer>
  );
}
