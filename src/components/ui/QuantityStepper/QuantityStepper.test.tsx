import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QuantityStepper } from './QuantityStepper';

test('changes the value by one', async () => {
  const onChange = vi.fn();
  render(<QuantityStepper value={3} onChange={onChange} />);
  expect(screen.getByRole('group', { name: 'Quantity' })).toHaveTextContent('3');
  await userEvent.click(screen.getByRole('button', { name: 'Increase quantity' }));
  await userEvent.click(screen.getByRole('button', { name: 'Decrease quantity' }));
  expect(onChange.mock.calls).toEqual([[4], [2]]);
});

test('stops at the limits', () => {
  const { rerender } = render(<QuantityStepper value={1} onChange={() => {}} />);
  expect(screen.getByRole('button', { name: 'Decrease quantity' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Increase quantity' })).toBeEnabled();
  rerender(<QuantityStepper value={5} max={5} onChange={() => {}} />);
  expect(screen.getByRole('button', { name: 'Increase quantity' })).toBeDisabled();
});
