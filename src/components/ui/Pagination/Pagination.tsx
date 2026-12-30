import arrowLeftIcon from '../../../assets/icons/arrow-left.svg';
import arrowRightIcon from '../../../assets/icons/arrow-right.svg';
import { getPageItems } from '../../../utils/pagination';
import styles from './Pagination.module.css';

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const items = getPageItems(page, totalPages);

  const handlePageChange = (nextPage: number) => {
    if (nextPage !== page) {
      onChange(nextPage);
    }
  };

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <button
        type="button"
        className={styles.edgeButton}
        aria-label="Previous page"
        disabled={page === 1}
        onClick={() => handlePageChange(page - 1)}
      >
        <img className={styles.icon} src={arrowLeftIcon} alt="" />
        <span className={styles.edgeLabel}>Previous</span>
      </button>
      <ul className={styles.pages}>
        {items.map((item, index) =>
          item === 'ellipsis' ? (
            <li key={`ellipsis-${index}`}>
              <span className={styles.ellipsis} aria-hidden="true">
                …
              </span>
            </li>
          ) : (
            <li key={item}>
              <button
                type="button"
                className={
                  item === page
                    ? `${styles.pageButton} ${styles.active}`
                    : styles.pageButton
                }
                aria-label={`Page ${item}`}
                aria-current={item === page ? 'page' : undefined}
                onClick={() => handlePageChange(item)}
              >
                {item}
              </button>
            </li>
          ),
        )}
      </ul>
      <button
        type="button"
        className={styles.edgeButton}
        aria-label="Next page"
        disabled={page === totalPages}
        onClick={() => handlePageChange(page + 1)}
      >
        <span className={styles.edgeLabel}>Next</span>
        <img className={styles.icon} src={arrowRightIcon} alt="" />
      </button>
    </nav>
  );
}
