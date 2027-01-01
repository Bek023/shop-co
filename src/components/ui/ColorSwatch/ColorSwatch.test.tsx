import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ColorSwatch } from './ColorSwatch';

test('is a labelled toggle with the given color', async () => {
  const onSelect = vi.fn();
  render(
    <ColorSwatch color="#063af5" label="Blue" selected={false} onSelect={onSelect} />,
  );
  const swatch = screen.getByRole('button', { name: 'Blue' });
  expect(swatch).toHaveAttribute('aria-pressed', 'false');
  expect(swatch).toHaveStyle({ backgroundColor: '#063af5' });
  expect(swatch.querySelector('img')).toBeNull();
  await userEvent.click(swatch);
  expect(onSelect).toHaveBeenCalledTimes(1);
});

test('shows a check that is visible on light and dark colors', () => {
  const { rerender } = render(
    <ColorSwatch color="#000000" label="Black" selected onSelect={() => {}} />,
  );
  const button = screen.getByRole('button');
  expect(button).toHaveAttribute('aria-pressed', 'true');
  const darkSource = button.querySelector('img')?.getAttribute('src');
  rerender(
    <ColorSwatch color="#ffffff" label="White" selected light onSelect={() => {}} />,
  );
  expect(button.querySelector('img')?.getAttribute('src')).not.toBe(darkSource);
});
