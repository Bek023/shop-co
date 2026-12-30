import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';

test('is a primary medium button of type "button" by default', () => {
  render(<Button>Shop Now</Button>);
  const button = screen.getByRole('button', { name: 'Shop Now' });
  expect(button).toHaveAttribute('type', 'button');
  expect(button).toHaveClass('button', 'primary', 'md');
});

test('applies variant, size, fullWidth and className', () => {
  render(
    <Button variant="outline" size="lg" fullWidth className="extra">
      View All
    </Button>,
  );
  expect(screen.getByRole('button')).toHaveClass('outline', 'lg', 'fullWidth', 'extra');
  expect(screen.getByRole('button')).not.toHaveClass('primary');
});

test('passes native props through', async () => {
  const onClick = vi.fn();
  render(
    <Button type="submit" onClick={onClick} aria-label="Send">
      Go
    </Button>,
  );
  const button = screen.getByRole('button', { name: 'Send' });
  await userEvent.click(button);
  expect(button).toHaveAttribute('type', 'submit');
  expect(onClick).toHaveBeenCalledTimes(1);
});

test('does not fire when disabled', async () => {
  const onClick = vi.fn();
  render(
    <Button disabled onClick={onClick}>
      Apply
    </Button>,
  );
  await userEvent.click(screen.getByRole('button'));
  expect(onClick).not.toHaveBeenCalled();
});

test('renders icons around the text and hides them from screen readers', () => {
  render(
    <Button leftIcon={<svg data-testid="left" />} rightIcon={<svg data-testid="right" />}>
      Checkout
    </Button>,
  );
  expect(screen.getByRole('button', { name: 'Checkout' })).toBeInTheDocument();
  expect(screen.getByTestId('left').parentElement).toHaveAttribute('aria-hidden', 'true');
  expect(screen.getByTestId('right').parentElement).toHaveAttribute(
    'aria-hidden',
    'true',
  );
});
