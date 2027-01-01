import { render, screen } from '@testing-library/react';
import { EmptyState } from './EmptyState';

test('shows the message and the action', () => {
  render(
    <EmptyState
      title="Your cart is empty"
      message="Add something you like."
      action={<button type="button">Go shopping</button>}
    />,
  );
  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
    'Your cart is empty',
  );
  expect(screen.getByText('Add something you like.').tagName).toBe('P');
  expect(screen.getByRole('button', { name: 'Go shopping' })).toBeInTheDocument();
});
