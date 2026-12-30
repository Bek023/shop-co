import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { RadioGroup } from './RadioGroup';

const options = [
  { value: 'card', label: 'Card' },
  { value: 'cash', label: 'Cash on delivery' },
];

function Example({ onChange }: { onChange?: (value: string) => void }) {
  const [value, setValue] = useState('card');
  return (
    <RadioGroup
      label="Payment method"
      options={options}
      value={value}
      onChange={(next) => {
        setValue(next);
        onChange?.(next);
      }}
    />
  );
}

test('selects one option', async () => {
  const onChange = vi.fn();
  render(<Example onChange={onChange} />);
  expect(screen.getByRole('group', { name: 'Payment method' })).toBeInTheDocument();
  expect(screen.getByRole('radio', { name: 'Card' })).toBeChecked();
  await userEvent.click(screen.getByText('Cash on delivery'));
  expect(onChange).toHaveBeenCalledWith('cash');
  expect(screen.getByRole('radio', { name: 'Card' })).not.toBeChecked();
});

test('two groups do not share a name', () => {
  render(
    <>
      <Example />
      <Example />
    </>,
  );
  const names = screen.getAllByRole('radio').map((radio) => radio.getAttribute('name'));
  expect(new Set(names).size).toBe(2);
});
