import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Checkbox } from './Checkbox';

test('toggles by the label and the keyboard', async () => {
  render(<Checkbox label="I agree" />);
  const box = screen.getByRole('checkbox', { name: 'I agree' });
  await userEvent.click(screen.getByText('I agree'));
  expect(box).toBeChecked();
  box.focus();
  await userEvent.keyboard(' ');
  expect(box).not.toBeChecked();
});

test('shows the error text', () => {
  render(<Checkbox label="I agree" error="Required" />);
  const box = screen.getByRole('checkbox', { name: 'I agree' });
  expect(box).toHaveAttribute('aria-invalid', 'true');
  expect(box).toHaveAccessibleDescription('Required');
});

test('works as a controlled field', async () => {
  const onChange = vi.fn();
  render(<Checkbox label="I agree" checked={false} onChange={onChange} />);
  await userEvent.click(screen.getByRole('checkbox'));
  expect(onChange).toHaveBeenCalledTimes(1);
});
