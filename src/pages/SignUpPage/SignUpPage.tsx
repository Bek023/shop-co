import { useState } from 'react';
import { Link, Navigate } from 'react-router';
import { Button } from '../../components/ui/Button/Button';
import { Checkbox } from '../../components/ui/Checkbox/Checkbox';
import { FormField } from '../../components/ui/FormField/FormField';
import { Input } from '../../components/ui/Input/Input';
import { PasswordInput } from '../../components/ui/PasswordInput/PasswordInput';
import { AuthCard } from '../../features/auth/AuthCard/AuthCard';
import { useForm } from '../../hooks/useForm';
import type { FormErrors } from '../../hooks/useForm';
import { useSession } from '../../store/session/useSession';
import { useToast } from '../../store/toast/useToast';
import { usePageTitle } from '../../hooks/usePageTitle';
import { email, minLength, required } from '../../utils/validation';
import styles from './SignUpPage.module.css';

interface SignUpValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}

function validate(values: SignUpValues): FormErrors<SignUpValues> {
  return {
    name: required(values.name),
    email: email(values.email),
    password: minLength(8)(values.password),
    confirmPassword:
      required(values.confirmPassword) ??
      (values.confirmPassword !== values.password
        ? 'The passwords do not match.'
        : undefined),
    terms: values.terms ? undefined : 'Please accept the terms.',
  };
}

export function SignUpPage() {
  usePageTitle('Sign Up');
  const { user, register } = useSession();
  const { showToast } = useToast();
  const [wasSignedIn] = useState(user !== null);
  const { values, errors, submitting, setValue, setErrors, handleSubmit, formRef } =
    useForm<SignUpValues>({
      initialValues: {
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        terms: false,
      },
      validate,
      onSubmit: async (next) => {
        const result = await register({
          name: next.name.trim(),
          email: next.email,
          password: next.password,
        });
        if (!result.ok) {
          setErrors({ email: 'This email is already registered.' });
        }
      },
    });

  if (wasSignedIn) {
    return <Navigate to="/profile" replace />;
  }

  if (user !== null) {
    const copyPromo = async (): Promise<void> => {
      try {
        await navigator.clipboard.writeText(user.promoCode);
        showToast('Promo code copied');
      } catch {
        showToast('Could not copy the code', 'error');
      }
    };

    return (
      <AuthCard title={`Welcome, ${user.name}!`}>
        <div className={styles.success}>
          <p>Here is your promo code for 20% off your first order.</p>
          <div className={styles.promoRow}>
            <span className={styles.code}>{user.promoCode}</span>
            <Button size="sm" variant="outline" onClick={copyPromo}>
              Copy
            </Button>
          </div>
          <Link to="/category/all" className={styles.shop}>
            Start shopping
          </Link>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Sign Up"
      footer={
        <>
          Already have an account? <Link to="/login">Log In</Link>
        </>
      }
    >
      <form ref={formRef} onSubmit={handleSubmit} noValidate className={styles.form}>
        <FormField label="Name" error={errors.name} required>
          {({ invalid, ...field }) => (
            <Input
              {...field}
              invalid={invalid}
              name="name"
              autoComplete="name"
              value={values.name}
              onChange={(event) => setValue('name', event.target.value)}
            />
          )}
        </FormField>
        <FormField label="Email" error={errors.email} required>
          {({ invalid, ...field }) => (
            <Input
              {...field}
              invalid={invalid}
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(event) => setValue('email', event.target.value)}
            />
          )}
        </FormField>
        <FormField label="Password" error={errors.password} required>
          {({ invalid, ...field }) => (
            <PasswordInput
              {...field}
              invalid={invalid}
              name="password"
              autoComplete="new-password"
              value={values.password}
              onChange={(event) => setValue('password', event.target.value)}
            />
          )}
        </FormField>
        <FormField label="Confirm password" error={errors.confirmPassword} required>
          {({ invalid, ...field }) => (
            <PasswordInput
              {...field}
              invalid={invalid}
              name="confirmPassword"
              autoComplete="new-password"
              value={values.confirmPassword}
              onChange={(event) => setValue('confirmPassword', event.target.value)}
            />
          )}
        </FormField>
        <Checkbox
          name="terms"
          label="I agree to the terms"
          error={errors.terms}
          checked={values.terms}
          onChange={(event) => setValue('terms', event.target.checked)}
        />
        <Button type="submit" fullWidth disabled={submitting}>
          Create Account
        </Button>
      </form>
    </AuthCard>
  );
}
