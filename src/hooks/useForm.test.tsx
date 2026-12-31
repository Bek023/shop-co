import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useForm } from './useForm';

interface Values {
  name: string;
  city: string;
}

const validate = (values: Values) => ({
  name: values.name === '' ? 'Name is required' : undefined,
  city: values.city === '' ? 'City is required' : undefined,
});

function Form({ onSubmit }: { onSubmit: (values: Values) => Promise<void> | void }) {
  const form = useForm<Values>({
    initialValues: { name: '', city: '' },
    validate,
    onSubmit,
  });
  return (
    <form ref={form.formRef} onSubmit={form.handleSubmit} noValidate>
      <input
        name="name"
        aria-label="Name"
        value={form.values.name}
        onChange={(event) => form.setValue('name', event.target.value)}
      />
      <p>{form.errors.name}</p>
      <input
        name="city"
        aria-label="City"
        value={form.values.city}
        onChange={(event) => form.setValue('city', event.target.value)}
      />
      <p>{form.errors.city}</p>
      <button disabled={form.submitting}>Send</button>
    </form>
  );
}
const send = () => userEvent.click(screen.getByRole('button', { name: 'Send' }));

test('shows the errors only after sending and focuses the first one', async () => {
  const onSubmit = vi.fn();
  render(<Form onSubmit={onSubmit} />);
  await userEvent.type(screen.getByLabelText('Name'), 'A');
  await userEvent.clear(screen.getByLabelText('Name'));
  expect(screen.queryByText('Name is required')).toBeNull();
  await send();
  expect(screen.getByText('Name is required')).toBeInTheDocument();
  expect(screen.getByText('City is required')).toBeInTheDocument();
  expect(screen.getByLabelText('Name')).toHaveFocus();
  expect(onSubmit).not.toHaveBeenCalled();
});

test('updates the errors while typing after a failed try', async () => {
  render(<Form onSubmit={vi.fn()} />);
  await send();
  await userEvent.type(screen.getByLabelText('Name'), 'Sam');
  expect(screen.queryByText('Name is required')).toBeNull();
  expect(screen.getByText('City is required')).toBeInTheDocument();
  await send();
  expect(screen.getByLabelText('City')).toHaveFocus();
  await userEvent.clear(screen.getByLabelText('Name'));
  expect(screen.getByText('Name is required')).toBeInTheDocument();
});

test('sends once until it is finished', async () => {
  let finish = () => {};
  const onSubmit = vi.fn(
    () =>
      new Promise<void>((resolve) => {
        finish = resolve;
      }),
  );
  render(<Form onSubmit={onSubmit} />);
  await userEvent.type(screen.getByLabelText('Name'), 'Sam');
  await userEvent.type(screen.getByLabelText('City'), 'Oslo{Enter}');
  await userEvent.type(screen.getByLabelText('City'), '{Enter}');
  expect(onSubmit).toHaveBeenCalledTimes(1);
  expect(onSubmit).toHaveBeenCalledWith({ name: 'Sam', city: 'Oslo' });
  expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled();
  await act(async () => finish());
  expect(screen.getByRole('button', { name: 'Send' })).toBeEnabled();
  await send();
  expect(onSubmit).toHaveBeenCalledTimes(2);
  await act(async () => finish());
});
