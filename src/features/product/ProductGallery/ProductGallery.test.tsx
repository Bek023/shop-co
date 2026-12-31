import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProductGallery } from './ProductGallery';

const images = ['/one.webp', '/two.webp', '/three.webp'];
const main = () => screen.getByRole('img', { name: 'Courage T-shirt' });

test('shows the first image and a button for every image', () => {
  render(<ProductGallery images={images} name="Courage T-shirt" />);
  expect(main()).toHaveAttribute('src', '/one.webp');
  const buttons = screen.getAllByRole('button');
  expect(buttons.map((button) => button.getAttribute('aria-label'))).toEqual([
    'Show image 1 of 3',
    'Show image 2 of 3',
    'Show image 3 of 3',
  ]);
  expect(buttons.map((button) => button.getAttribute('aria-pressed'))).toEqual([
    'true',
    'false',
    'false',
  ]);
});

test('changes the main image', async () => {
  render(<ProductGallery images={images} name="Courage T-shirt" />);
  const second = screen.getByRole('button', { name: 'Show image 2 of 3' });
  await userEvent.click(second);
  expect(main()).toHaveAttribute('src', '/two.webp');
  expect(second).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('button', { name: 'Show image 1 of 3' })).toHaveAttribute(
    'aria-pressed',
    'false',
  );
});

test('has no small images when there is only one', () => {
  render(<ProductGallery images={['/one.webp']} name="Courage T-shirt" />);
  expect(main()).toHaveAttribute('src', '/one.webp');
  expect(screen.queryByRole('button')).toBeNull();
});
