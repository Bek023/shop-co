import checkIcon from '../../../assets/icons/check.svg';
import checkDarkIcon from '../../../assets/icons/check-dark.svg';
import styles from './ColorSwatch.module.css';

interface ColorSwatchProps {
  color: string;
  label: string;
  selected: boolean;
  onSelect: () => void;
  light?: boolean;
}

export function ColorSwatch({
  color,
  label,
  selected,
  onSelect,
  light = false,
}: ColorSwatchProps) {
  return (
    <button
      type="button"
      className={styles.swatch}
      aria-label={label}
      aria-pressed={selected}
      style={{ backgroundColor: color }}
      onClick={onSelect}
    >
      {selected ? (
        <img className={styles.check} src={light ? checkDarkIcon : checkIcon} alt="" />
      ) : null}
    </button>
  );
}
