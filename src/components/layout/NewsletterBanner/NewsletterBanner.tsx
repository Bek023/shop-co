import { useId, useState } from 'react';
import type { FormEvent } from 'react';
import mailIcon from '../../../assets/icons/mail.svg';
import { Button } from '../../ui/Button/Button';
import { Input } from '../../ui/Input/Input';
import styles from './NewsletterBanner.module.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterBanner() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState(false);
  const [done, setDone] = useState(false);
  const headingId = useId();
  const errorId = useId();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (EMAIL_RE.test(email.trim())) {
      setError(false);
      setDone(true);
      setEmail('');
    } else {
      setError(true);
      setDone(false);
    }
  };

  return (
    <section aria-labelledby={headingId} className={styles.banner}>
      <h2 id={headingId} className={styles.heading}>
        STAY UPTO DATE ABOUT OUR LATEST OFFERS
      </h2>
      <form className={styles.form} noValidate onSubmit={handleSubmit}>
        <Input
          type="email"
          tone="white"
          aria-label="Email address"
          placeholder="Enter your email address"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setError(false);
            setDone(false);
          }}
          invalid={error}
          aria-describedby={error ? errorId : undefined}
          leftIcon={<img src={mailIcon} alt="" />}
          className={styles.email}
        />
        {error ? (
          <p id={errorId} className={styles.error}>
            Enter a valid email address
          </p>
        ) : null}
        <Button
          type="submit"
          variant="secondary"
          size="sm"
          fullWidth
          className={styles.submit}
        >
          Subscribe to Newsletter
        </Button>
        <p role="status" className={styles.status}>
          {done ? 'Thank you for subscribing!' : null}
        </p>
      </form>
    </section>
  );
}
