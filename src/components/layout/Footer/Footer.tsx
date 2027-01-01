import { Link } from 'react-router';
import facebookIcon from '../../../assets/icons/social/facebook.webp';
import githubIcon from '../../../assets/icons/social/github.webp';
import instagramIcon from '../../../assets/icons/social/instagram.webp';
import twitterIcon from '../../../assets/icons/social/twitter.webp';
import payments from '../../../assets/images/payments.webp';
import { NewsletterBanner } from '../NewsletterBanner/NewsletterBanner';
import styles from './Footer.module.css';

const COLUMNS: { title: string; links: string[] }[] = [
  { title: 'COMPANY', links: ['About', 'Features', 'Works', 'Career'] },
  {
    title: 'HELP',
    links: [
      'Customer Support',
      'Delivery Details',
      'Terms & Conditions',
      'Privacy Policy',
    ],
  },
  { title: 'FAQ', links: ['Account', 'Manage Deliveries', 'Orders', 'Payments'] },
  {
    title: 'RESOURCES',
    links: ['Free eBooks', 'Development Tutorial', 'How to - Blog', 'Youtube Playlist'],
  },
];

const SOCIALS = [
  { label: 'Twitter', href: 'https://twitter.com', icon: twitterIcon },
  { label: 'Facebook', href: 'https://facebook.com', icon: facebookIcon },
  { label: 'Instagram', href: 'https://instagram.com', icon: instagramIcon },
  { label: 'GitHub', href: 'https://github.com', icon: githubIcon },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <NewsletterBanner />
        <div className={styles.row}>
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              SHOP.CO
            </Link>
            <p className={styles.description}>
              We have clothes that suits your style and which you&apos;re proud to wear.
              From women to men.
            </p>
            <ul className={styles.social}>
              {SOCIALS.map(({ label, href, icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
                    <img src={icon} alt="" width={28} height={28} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {COLUMNS.map(({ title, links }) => (
            <nav key={title} aria-label={title} className={styles.column}>
              <h3 className={styles.columnTitle}>{title}</h3>
              <ul className={styles.columnList}>
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      to={link === 'Account' || link === 'Orders' ? '/profile' : '/'}
                      className={styles.columnLink}
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className={styles.bottom}>
          <p className={styles.copyright}>Shop.co © 2000-2023, All Rights Reserved</p>
          <img
            src={payments}
            width={288}
            height={40}
            alt="Visa, Mastercard, PayPal, Apple Pay, Google Pay"
          />
        </div>
      </div>
    </footer>
  );
}
