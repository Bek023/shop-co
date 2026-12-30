import { render, screen } from '@testing-library/react';
import { DiscountBadge } from './DiscountBadge';

test('shows the percent with a minus sign', () => {
  render(<DiscountBadge percent={19} />);
  expect(screen.getByText('-19%')).toBeInTheDocument();
});

test('renders nothing without a discount', () => {
  const { container } = render(<DiscountBadge percent={0} />);
  expect(container).toBeEmptyDOMElement();
});
