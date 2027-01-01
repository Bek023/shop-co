import { useId, useState, type FormEvent } from 'react';
import tagIcon from '../../../assets/icons/tag.svg';
import { Button } from '../../../components/ui/Button/Button';
import { Input } from '../../../components/ui/Input/Input';
import styles from './PromoForm.module.css';

interface PromoFormProps {
  appliedCode: string | null;
  error: string | null;
  onApply: (code: string) => void;
  onRemove: () => void;
}

export function PromoForm({ appliedCode, error, onApply, onRemove }: PromoFormProps) {
  const [value, setValue] = useState('');
  const errorId = useId();

  if (appliedCode !== null) {
    return (
      <div className={styles.applied}>
        <p>
          Promo code <strong>{appliedCode}</strong>
        </p>
        <button type="button" aria-label="Remove promo code" onClick={onRemove}>
          Remove
        </button>
      </div>
    );
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onApply(value.trim());
  };

  return (
    <form noValidate onSubmit={handleSubmit}>
      <div className={styles.row}>
        <Input
          aria-label="Promo code"
          placeholder="Add promo code"
          leftIcon={<img src={tagIcon} alt="" width={24} height={24} />}
          invalid={error !== null}
          aria-describedby={error !== null ? errorId : undefined}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          autoComplete="off"
        />
        <Button type="submit" className={styles.apply}>
          Apply
        </Button>
      </div>
      {error !== null ? (
        <p id={errorId} role="alert" className={styles.error}>
          {error}
        </p>
      ) : null}
    </form>
  );
}
