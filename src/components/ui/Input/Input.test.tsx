import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './Input';

test('passes native props and typing through', async () => {
  const onChange = vi.fn();
  render(
    <Input aria-label="Email" type="email" placeholder="Enter" onChange={onChange} />,
  );
  const input = screen.getByRole('textbox', { name: 'Email' });
  await userEvent.type(input, 'ab');
  expect(input).toHaveValue('ab');
  expect(input).toHaveAttribute('type', 'email');
  expect(onChange).toHaveBeenCalledTimes(2);
});

test('sets the wrapper classes', () => {
  const { container } = render(<Input aria-label="a" tone="white" className="extra" />);
  expect(container.firstElementChild).toHaveClass('input', 'white', 'extra');
  expect(container.firstElementChild).not.toHaveClass('gray');
  expect(container.firstElementChild?.className).not.toMatch(/undefined|false/);
});

test('marks an invalid field', () => {
  const { rerender } = render(<Input aria-label="a" />);
  expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid');
  rerender(<Input aria-label="a" invalid />);
  expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
});

test('hides the icon from screen readers but not the right element', () => {
  render(
    <Input
      aria-label="a"
      leftIcon={<svg data-testid="icon" />}
      rightElement={<button type="button">Clear</button>}
    />,
  );
  expect(screen.getByTestId('icon').parentElement).toHaveAttribute('aria-hidden', 'true');
  expect(screen.getByRole('button', { name: 'Clear' })).toBeInTheDocument();
});
