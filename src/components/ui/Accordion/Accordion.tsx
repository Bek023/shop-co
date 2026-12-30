import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import chevronDownIcon from '../../../assets/icons/chevron-down.svg';
import styles from './Accordion.module.css';

interface AccordionProps {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

export function Accordion({ title, defaultOpen = true, children }: AccordionProps) {
  const id = useId();
  const contentId = `${id}-content`;
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={styles.accordion}>
      <h3 className={styles.heading}>
        <button
          type="button"
          className={styles.trigger}
          aria-expanded={open}
          aria-controls={contentId}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span>{title}</span>
          <img
            className={open ? `${styles.icon} ${styles.iconOpen}` : styles.icon}
            src={chevronDownIcon}
            alt=""
          />
        </button>
      </h3>
      <div id={contentId} hidden={!open} className={styles.content}>
        {children}
      </div>
    </div>
  );
}
