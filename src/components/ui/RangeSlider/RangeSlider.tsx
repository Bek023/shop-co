import styles from './RangeSlider.module.css';

interface RangeSliderProps {
  label: string;
  min: number;
  max: number;
  step?: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
  formatValue?: (value: number) => string;
}

function percentOf(value: number, min: number, max: number) {
  return ((value - min) / (max - min)) * 100;
}

function thumbOffset(percent: number) {
  return `calc(${percent}% + (${10 - percent * 0.2}px))`;
}

export function RangeSlider({
  label,
  min,
  max,
  step = 1,
  value,
  onChange,
  formatValue = String,
}: RangeSliderProps) {
  const [low, high] = value;
  const lowPercent = percentOf(low, min, max);
  const highPercent = percentOf(high, min, max);
  const minZIndex = low > (min + max) / 2 ? 3 : 1;

  return (
    <div className={styles.slider} role="group" aria-label={label}>
      <div className={styles.track}>
        <div
          className={styles.range}
          style={{
            left: thumbOffset(lowPercent),
            right: `calc(100% - ${thumbOffset(highPercent)})`,
          }}
        />
      </div>
      <input
        className={styles.input}
        style={{ zIndex: minZIndex }}
        type="range"
        aria-label="Minimum"
        aria-valuetext={formatValue(low)}
        min={min}
        max={max}
        step={step}
        value={low}
        onChange={(event) => onChange([Math.min(Number(event.target.value), high), high])}
      />
      <input
        className={styles.input}
        style={{ zIndex: 2 }}
        type="range"
        aria-label="Maximum"
        aria-valuetext={formatValue(high)}
        min={min}
        max={max}
        step={step}
        value={high}
        onChange={(event) => onChange([low, Math.max(Number(event.target.value), low)])}
      />
      <span
        className={styles.valueLabel}
        aria-hidden="true"
        style={{ left: thumbOffset(lowPercent) }}
      >
        {formatValue(low)}
      </span>
      <span
        className={styles.valueLabel}
        aria-hidden="true"
        style={{ left: thumbOffset(highPercent) }}
      >
        {formatValue(high)}
      </span>
    </div>
  );
}
