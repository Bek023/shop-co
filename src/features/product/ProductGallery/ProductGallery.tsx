import { useState } from 'react';
import styles from './ProductGallery.module.css';

interface ProductGalleryProps {
  images: string[];
  name: string;
}

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [selected, setSelected] = useState(0);

  return (
    <div
      className={
        images.length > 1 ? styles.gallery : `${styles.gallery} ${styles.single}`
      }
    >
      {images.length > 1 ? (
        <ul className={styles.thumbs}>
          {images.map((image, index) => (
            <li key={`${image}-${index}`}>
              <button
                type="button"
                className={styles.thumbButton}
                aria-label={`Show image ${index + 1} of ${images.length}`}
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
              >
                <img
                  className={styles.image}
                  src={image}
                  alt=""
                  width={283}
                  height={286}
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <div className={styles.main}>
        <img
          className={styles.image}
          src={images[selected]}
          alt={name}
          width={283}
          height={286}
        />
      </div>
    </div>
  );
}
