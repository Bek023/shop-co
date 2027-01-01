import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router';
import { Button } from '../../components/ui/Button/Button';
import { FormField } from '../../components/ui/FormField/FormField';
import { Input } from '../../components/ui/Input/Input';
import { PasswordInput } from '../../components/ui/PasswordInput/PasswordInput';
import { AuthCard } from '../../features/auth/AuthCard/AuthCard';
import { useForm } from '../../hooks/useForm';
import type { FormErrors } from '../../hooks/useForm';
import { useSession } from '../../store/session/useSession';
import { usePageTitle } from '../../hooks/usePageTitle';
import { email, required } from '../../utils/validation';
import styles from './LoginPage.module.css';

interface LoginValues {
  email: string;
  password: string;
}

function validate(values: LoginValues): FormErrors<LoginValues> {
  return {
    email: email(values.email),
    password: required(values.password),
  };
}

function getTarget(state: unknown): string {
  if (
    typeof state === 'object' &&
    state !== null &&
    'from' in state &&
    typeof state.from === 'string' &&
    /^\/(?![/\\])/.test(state.from)
  ) {
    return state.from;
  }
  return '/';
}

export function LoginPage() {
  usePageTitle('Log In');
  const { user, login } = useSession();
  const location = useLocation();
  const [wasSignedIn] = useState(user !== null);
  const [failed, setFailed] = useState(false);
  const { values, errors, submitting, setValue, handleSubmit, formRef } =
    useForm<LoginValues>({
      initialValues: { email: '', password: '' },
      validate,
      onSubmit: async (next) => {
        setFailed(false);
        const result = await login(next);
        if (!result.ok) {
          setFailed(true);
        }
      },
    });

  if (wasSignedIn) {
    return <Navigate to="/profile" replace />;
  }

  if (user !== null) {
    return <Navigate to={getTarget(location.state)} replace />;
  }

  return (
    <AuthCard
      title="Log In"
      footer={
        <>
          New to SHOP.CO? <Link to="/sign-up">Sign Up</Link>
        </>
      }
    >
      <form ref={formRef} onSubmit={handleSubmit} noValidate className={styles.form}>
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
              autoComplete="current-password"
              value={values.password}
              onChange={(event) => setValue('password', event.target.value)}
            />
          )}
        </FormField>
        {failed ? (
          <p role="alert" className={styles.error}>
            Wrong email or password
          </p>
        ) : null}
        <Button type="submit" fullWidth disabled={submitting}>
          Log In
        </Button>
      </form>
    </AuthCard>
  );
}
