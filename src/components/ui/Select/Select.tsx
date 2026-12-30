import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import chevronDownIcon from '../../../assets/icons/chevron-down.svg';
import styles from './Select.module.css';

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  label: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  variant?: 'pill' | 'text';
}

export function Select({
  label,
  options,
  value,
  onChange,
  variant = 'pill',
}: SelectProps) {
  const id = useId();
  const listboxId = `${id}-listbox`;
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);

  const selectedIndex = options.findIndex((option) => option.value === value);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : undefined;

  const close = () => {
    setOpen(false);
    setActiveIndex(-1);
  };

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        close();
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [open]);

  const openList = () => {
    setOpen(true);
    setActiveIndex(selectedIndex);
  };

  const selectOption = (optionValue: string) => {
    if (optionValue !== value) {
      onChange(optionValue);
    }
    close();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
        event.preventDefault();
        openList();
      }
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActiveIndex((prev) => Math.min(prev + 1, options.length - 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex((prev) => Math.max(prev - 1, 0));
        break;
      case 'Home':
        event.preventDefault();
        setActiveIndex(0);
        break;
      case 'End':
        event.preventDefault();
        setActiveIndex(options.length - 1);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (activeOption) {
          selectOption(activeOption.value);
        } else {
          close();
        }
        break;
      case 'Escape':
        event.preventDefault();
        close();
        break;
      case 'Tab':
        close();
        break;
    }
  };

  const activeOption = open && activeIndex >= 0 ? options[activeIndex] : undefined;

  return (
    <div className={styles.root} ref={rootRef}>
      <button
        type="button"
        role="combobox"
        className={`${styles.trigger} ${styles[variant]}`}
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-activedescendant={
          activeOption ? `${listboxId}-${activeOption.value}` : undefined
        }
        onClick={() => (open ? close() : openList())}
        onKeyDown={handleKeyDown}
      >
        <span>{selected ? selected.label : ''}</span>
        <img className={styles.icon} src={chevronDownIcon} alt="" />
      </button>
      {open ? (
        <ul className={styles.listbox} id={listboxId} role="listbox" aria-label={label}>
          {options.map((option, index) => (
            <li
              key={option.value}
              id={`${listboxId}-${option.value}`}
              role="option"
              aria-selected={option.value === value}
              className={`${styles.option} ${index === activeIndex ? styles.optionActive : ''} ${
                option.value === value ? styles.optionSelected : ''
              }`}
              onClick={() => selectOption(option.value)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
