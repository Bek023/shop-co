import { Link } from 'react-router';
import hero from '../../../assets/images/home/hero.webp';
import heroMobile from '../../../assets/images/home/hero-mobile.webp';
import styles from './Hero.module.css';

const STATS = [
  { value: '200+', label: 'International Brands' },
  { value: '2,000+', label: 'High-Quality Products' },
  { value: '30,000+', label: 'Happy Customers' },
];

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.heading}>FIND CLOTHES THAT MATCHES YOUR STYLE</h1>
          <p className={styles.description}>
            Browse through our diverse range of meticulously crafted garments, designed to
            bring out your individuality and cater to your sense of style.
          </p>
          <Link to="/category/all" className={styles.shopLink}>
            Shop Now
          </Link>
          <ul className={styles.stats}>
            {STATS.map(({ value, label }) => (
              <li key={label} className={styles.stat}>
                <span className={styles.statValue}>{value}</span>
                <span className={styles.statLabel}>{label}</span>
              </li>
            ))}
          </ul>
        </div>
        <picture className={styles.picture}>
          <source
            media="(max-width: 767px)"
            srcSet={heroMobile}
            width={390}
            height={448}
          />
          <img
            src={hero}
            className={styles.image}
            alt="Two people in black denim jackets"
            width={720}
            height={663}
            fetchPriority="high"
          />
        </picture>
      </div>
    </section>
  );
}
