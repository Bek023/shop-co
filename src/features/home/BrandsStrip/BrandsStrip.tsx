import calvinKlein from '../../../assets/images/brands/calvin-klein.webp';
import gucci from '../../../assets/images/brands/gucci.webp';
import prada from '../../../assets/images/brands/prada.webp';
import versace from '../../../assets/images/brands/versace.webp';
import zara from '../../../assets/images/brands/zara.webp';
import styles from './BrandsStrip.module.css';

const BRANDS = [
  { name: 'Versace', src: versace, width: 168, height: 36 },
  { name: 'Zara', src: zara, width: 92, height: 38 },
  { name: 'Gucci', src: gucci, width: 158, height: 36 },
  { name: 'Prada', src: prada, width: 196, height: 32 },
  { name: 'Calvin Klein', src: calvinKlein, width: 209, height: 36 },
];

export function BrandsStrip() {
  return (
    <section id="brands" aria-label="Brands" className={styles.strip}>
      <div className={styles.container}>
        <ul className={styles.list}>
          {BRANDS.map(({ name, src, width, height }) => (
            <li key={name}>
              <img
                src={src}
                alt={name}
                width={width}
                height={height}
                className={name === 'Zara' ? styles.zara : styles.image}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
