import { useId } from 'react';
import { Link } from 'react-router';
import { dressStyles } from '../../../data/dressStyles';
import styles from './DressStyleGrid.module.css';

export function DressStyleGrid() {
  const headingId = useId();

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.heading}>
        BROWSE BY DRESS STYLE
      </h2>
      <ul className={styles.list}>
        {dressStyles.map(({ slug, name, image }) => (
          <li key={slug}>
            <Link to={`/category/${slug}`} className={styles.tile}>
              <span className={styles.name}>{name}</span>
              <img src={image} alt="" loading="lazy" className={styles.image} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
