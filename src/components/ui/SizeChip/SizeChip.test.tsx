import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SizeChip } from './SizeChip';

test('reports the selected state', async () => {
  const onSelect = vi.fn();
  const { rerender } = render(
    <SizeChip label="Large" selected={false} onSelect={onSelect} />,
  );
  const chip = screen.getByRole('button', { name: 'Large' });
  expect(chip).toHaveAttribute('aria-pressed', 'false');
  expect(chip).toHaveClass('chip', 'md');
  expect(chip).not.toHaveClass('selected');
  await userEvent.click(chip);
  expect(onSelect).toHaveBeenCalledTimes(1);
  rerender(<SizeChip label="Large" selected size="sm" onSelect={onSelect} />);
  expect(chip).toHaveAttribute('aria-pressed', 'true');
  expect(chip).toHaveClass('selected', 'sm');
});
