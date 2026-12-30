import styles from './SizeChip.module.css';

interface SizeChipProps {
  label: string;
  selected: boolean;
  onSelect: () => void;
  size?: 'sm' | 'md';
}

export function SizeChip({ label, selected, onSelect, size = 'md' }: SizeChipProps) {
  const classes = [styles.chip, styles[size], selected ? styles.selected : '']
    .filter(Boolean)
    .join(' ');

  return (
    <button type="button" className={classes} aria-pressed={selected} onClick={onSelect}>
      {label}
    </button>
  );
}
