import type { ReactNode } from 'react';
import { Button } from '../../../components/ui/Button/Button';
import { FormField } from '../../../components/ui/FormField/FormField';
import { Input } from '../../../components/ui/Input/Input';
import { RadioGroup } from '../../../components/ui/RadioGroup/RadioGroup';
import { useForm } from '../../../hooks/useForm';
import type { FormErrors } from '../../../hooks/useForm';
import {
  cardExpiry as cardExpiryValidator,
  cardNumber as cardNumberValidator,
  cvc as cvcValidator,
  email as emailValidator,
  phone as phoneValidator,
  postalCode as postalCodeValidator,
  required,
} from '../../../utils/validation';
import styles from './CheckoutForm.module.css';

export interface CheckoutValues {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  country: string;
  city: string;
  street: string;
  postalCode: string;
  cardNumber: string;
  cardExpiry: string;
  cvc: string;
  paymentMethod: 'card' | 'cash';
}

interface CheckoutFormProps {
  defaultName: string;
  defaultEmail: string;
  failed: boolean;
  onSubmit: (values: CheckoutValues) => Promise<void>;
  children: (action: ReactNode) => ReactNode;
}

function validate(values: CheckoutValues): FormErrors<CheckoutValues> {
  return {
    firstName: required(values.firstName),
    lastName: required(values.lastName),
    phone: phoneValidator(values.phone),
    email: emailValidator(values.email),
    country: required(values.country),
    city: required(values.city),
    street: required(values.street),
    postalCode: postalCodeValidator(values.postalCode),
    cardNumber:
      values.paymentMethod === 'card'
        ? cardNumberValidator(values.cardNumber)
        : undefined,
    cardExpiry:
      values.paymentMethod === 'card'
        ? cardExpiryValidator(values.cardExpiry)
        : undefined,
    cvc: values.paymentMethod === 'card' ? cvcValidator(values.cvc) : undefined,
  };
}

export function CheckoutForm({
  defaultName,
  defaultEmail,
  failed,
  onSubmit,
  children,
}: CheckoutFormProps) {
  const { values, errors, submitting, setValue, handleSubmit, formRef } =
    useForm<CheckoutValues>({
      initialValues: {
        firstName: defaultName,
        lastName: '',
        phone: '',
        email: defaultEmail,
        country: '',
        city: '',
        street: '',
        postalCode: '',
        cardNumber: '',
        cardExpiry: '',
        cvc: '',
        paymentMethod: 'card',
      },
      validate,
      onSubmit,
    });

  const action = (
    <>
      {failed ? (
        <p role="alert" className={styles.error}>
          We could not place your order. Please try again.
        </p>
      ) : null}
      <Button type="submit" fullWidth disabled={submitting}>
        Place Order
      </Button>
    </>
  );

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className={styles.form}>
      <div className={styles.fields}>
        <section className={styles.block}>
          <h2>Contact</h2>
          <div className={styles.grid}>
            <FormField label="First name" error={errors.firstName} required>
              {({ invalid, ...field }) => (
                <Input
                  {...field}
                  invalid={invalid}
                  name="firstName"
                  autoComplete="given-name"
                  value={values.firstName}
                  onChange={(event) => setValue('firstName', event.target.value)}
                />
              )}
            </FormField>
            <FormField label="Last name" error={errors.lastName} required>
              {({ invalid, ...field }) => (
                <Input
                  {...field}
                  invalid={invalid}
                  name="lastName"
                  autoComplete="family-name"
                  value={values.lastName}
                  onChange={(event) => setValue('lastName', event.target.value)}
                />
              )}
            </FormField>
            <FormField label="Phone" error={errors.phone} required>
              {({ invalid, ...field }) => (
                <Input
                  {...field}
                  invalid={invalid}
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={values.phone}
                  onChange={(event) => setValue('phone', event.target.value)}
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
          </div>
        </section>
        <section className={styles.block}>
          <h2>Address</h2>
          <div className={styles.grid}>
            <FormField label="Country" error={errors.country} required>
              {({ invalid, ...field }) => (
                <Input
                  {...field}
                  invalid={invalid}
                  name="country"
                  autoComplete="country-name"
                  value={values.country}
                  onChange={(event) => setValue('country', event.target.value)}
                />
              )}
            </FormField>
            <FormField label="City" error={errors.city} required>
              {({ invalid, ...field }) => (
                <Input
                  {...field}
                  invalid={invalid}
                  name="city"
                  autoComplete="address-level2"
                  value={values.city}
                  onChange={(event) => setValue('city', event.target.value)}
                />
              )}
            </FormField>
            <FormField label="Street and house" error={errors.street} required>
              {({ invalid, ...field }) => (
                <Input
                  {...field}
                  invalid={invalid}
                  name="street"
                  autoComplete="street-address"
                  value={values.street}
                  onChange={(event) => setValue('street', event.target.value)}
                />
              )}
            </FormField>
            <FormField label="Postal code" error={errors.postalCode} required>
              {({ invalid, ...field }) => (
                <Input
                  {...field}
                  invalid={invalid}
                  name="postalCode"
                  autoComplete="postal-code"
                  value={values.postalCode}
                  onChange={(event) => setValue('postalCode', event.target.value)}
                />
              )}
            </FormField>
          </div>
        </section>
        <section className={styles.block}>
          <h2>Payment</h2>
          <RadioGroup
            label="Payment method"
            options={[
              { value: 'card', label: 'Card' },
              { value: 'cash', label: 'Cash on delivery' },
            ]}
            value={values.paymentMethod}
            onChange={(value) =>
              setValue('paymentMethod', value === 'cash' ? 'cash' : 'card')
            }
          />
          {values.paymentMethod === 'card' ? (
            <div className={styles.grid}>
              <FormField label="Card number" error={errors.cardNumber} required>
                {({ invalid, ...field }) => (
                  <Input
                    {...field}
                    invalid={invalid}
                    name="cardNumber"
                    inputMode="numeric"
                    autoComplete="cc-number"
                    value={values.cardNumber}
                    onChange={(event) => setValue('cardNumber', event.target.value)}
                  />
                )}
              </FormField>
              <FormField label="Expiry date" error={errors.cardExpiry} required>
                {({ invalid, ...field }) => (
                  <Input
                    {...field}
                    invalid={invalid}
                    name="cardExpiry"
                    autoComplete="cc-exp"
                    placeholder="MM/YY"
                    value={values.cardExpiry}
                    onChange={(event) => setValue('cardExpiry', event.target.value)}
                  />
                )}
              </FormField>
              <FormField label="CVC" error={errors.cvc} required>
                {({ invalid, ...field }) => (
                  <Input
                    {...field}
                    invalid={invalid}
                    name="cvc"
                    inputMode="numeric"
                    autoComplete="cc-csc"
                    value={values.cvc}
                    onChange={(event) => setValue('cvc', event.target.value)}
                  />
                )}
              </FormField>
            </div>
          ) : null}
        </section>
      </div>
      <div className={styles.aside}>{children(action)}</div>
    </form>
  );
}
