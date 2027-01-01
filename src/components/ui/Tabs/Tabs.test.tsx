import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Tabs } from './Tabs';

const items = [
  { id: 'details', label: 'Product Details', content: 'Details text' },
  { id: 'reviews', label: 'Rating & Reviews', content: 'Reviews text' },
  { id: 'faqs', label: 'FAQs', content: 'FAQ text' },
];

test('switches the panel by click', async () => {
  render(<Tabs label="Product" items={items} />);
  expect(screen.getByRole('tablist', { name: 'Product' })).toBeInTheDocument();
  expect(screen.getByRole('tabpanel', { name: 'Product Details' })).toHaveTextContent(
    'Details text',
  );
  await userEvent.click(screen.getByRole('tab', { name: 'FAQs' }));
  const panel = screen.getByRole('tabpanel', { name: 'FAQs' });
  expect(panel).toHaveTextContent('FAQ text');
  expect(screen.queryByText('Details text')).toBeNull();
  expect(screen.getByRole('tab', { name: 'FAQs' })).toHaveAttribute(
    'aria-controls',
    panel.id,
  );
});

test('moves with the keyboard', async () => {
  render(<Tabs label="Product" items={items} defaultTabId="reviews" />);
  await userEvent.tab();
  expect(screen.getByRole('tab', { name: 'Rating & Reviews' })).toHaveFocus();
  await userEvent.keyboard('{ArrowRight}{ArrowRight}');
  const first = screen.getByRole('tab', { name: 'Product Details' });
  expect(first).toHaveFocus();
  expect(first).toHaveAttribute('aria-selected', 'true');
  await userEvent.keyboard('{ArrowLeft}');
  expect(screen.getByRole('tab', { name: 'FAQs' })).toHaveFocus();
  await userEvent.keyboard('{Home}');
  expect(first).toHaveFocus();
  await userEvent.keyboard('{End}');
  expect(screen.getByRole('tab', { name: 'FAQs' })).toHaveAttribute('tabindex', '0');
  expect(first).toHaveAttribute('tabindex', '-1');
});
