import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Select } from './Select';

const options = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'low', label: 'Low price' },
  { value: 'high', label: 'High price' },
];

function setup(value = 'popular') {
  const onChange = vi.fn();
  render(
    <>
      <Select label="Sort by" options={options} value={value} onChange={onChange} />
      <button type="button">Outside</button>
    </>,
  );
  return { onChange, trigger: screen.getByRole('combobox', { name: 'Sort by' }) };
}

test('selects by click', async () => {
  const { onChange, trigger } = setup();
  expect(trigger).toHaveTextContent('Most Popular');
  expect(trigger).toHaveAttribute('aria-expanded', 'false');
  expect(screen.queryByRole('listbox')).toBeNull();
  await userEvent.click(trigger);
  expect(trigger).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByRole('option', { name: 'Most Popular' })).toHaveAttribute(
    'aria-selected',
    'true',
  );
  await userEvent.click(screen.getByRole('option', { name: 'High price' }));
  expect(onChange).toHaveBeenCalledExactlyOnceWith('high');
  expect(screen.queryByRole('listbox')).toBeNull();
});

test('selects by keyboard and keeps the focus on the trigger', async () => {
  const { onChange, trigger } = setup('low');
  trigger.focus();
  await userEvent.keyboard('{ArrowDown}');
  expect(trigger).toHaveAttribute(
    'aria-activedescendant',
    screen.getByRole('option', { name: 'Low price' }).id,
  );
  await userEvent.keyboard('{ArrowDown}{ArrowDown}');
  expect(trigger).toHaveAttribute(
    'aria-activedescendant',
    screen.getByRole('option', { name: 'High price' }).id,
  );
  await userEvent.keyboard('{Home}{Enter}');
  expect(onChange).toHaveBeenCalledExactlyOnceWith('popular');
  expect(trigger).toHaveFocus();
  expect(screen.queryByRole('listbox')).toBeNull();
});

test('closes without a change', async () => {
  const { onChange, trigger } = setup();
  await userEvent.click(trigger);
  await userEvent.keyboard('{ArrowDown}{Escape}');
  expect(screen.queryByRole('listbox')).toBeNull();
  await userEvent.click(trigger);
  await userEvent.click(screen.getByRole('button', { name: 'Outside' }));
  expect(screen.queryByRole('listbox')).toBeNull();
  await userEvent.click(trigger);
  await userEvent.click(screen.getByRole('option', { name: 'Most Popular' }));
  expect(onChange).not.toHaveBeenCalled();
});
