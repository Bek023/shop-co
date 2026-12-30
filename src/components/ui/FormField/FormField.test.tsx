import { render, screen } from '@testing-library/react';
import { Input } from '../Input/Input';
import { FormField } from './FormField';

test('connects the label to the field', () => {
  render(<FormField label="Email">{(field) => <Input {...field} />}</FormField>);
  const input = screen.getByRole('textbox', { name: 'Email' });
  expect(input).not.toBeRequired();
  expect(input).not.toHaveAttribute('aria-describedby');
});

test('describes the field with the error', () => {
  render(
    <FormField label="Email" error="Enter a valid email" required>
      {(field) => <Input {...field} />}
    </FormField>,
  );
  const input = screen.getByRole('textbox', { name: /^Email/ });
  expect(input).toBeRequired();
  expect(input).toHaveAttribute('aria-invalid', 'true');
  expect(input).toHaveAccessibleDescription('Enter a valid email');
});

test('gives every field its own id', () => {
  render(
    <>
      <FormField label="One">{(field) => <Input {...field} />}</FormField>
      <FormField label="Two">{(field) => <Input {...field} />}</FormField>
    </>,
  );
  expect(screen.getByLabelText('One').id).not.toBe(screen.getByLabelText('Two').id);
});
