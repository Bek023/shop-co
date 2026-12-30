import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Accordion } from './Accordion';

test('opens and closes', async () => {
  render(<Accordion title="Colors">Red</Accordion>);
  const button = screen.getByRole('button', { name: 'Colors' });
  expect(screen.getByRole('heading', { level: 3, name: 'Colors' })).toContainElement(
    button,
  );
  expect(button).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByText('Red')).toBeVisible();
  expect(
    document.getElementById(button.getAttribute('aria-controls') ?? ''),
  ).toHaveTextContent('Red');
  await userEvent.click(button);
  expect(button).toHaveAttribute('aria-expanded', 'false');
  expect(screen.getByText('Red')).not.toBeVisible();
});

test('keeps the state of its content', async () => {
  render(
    <Accordion title="Size" defaultOpen={false}>
      <input aria-label="note" />
    </Accordion>,
  );
  const button = screen.getByRole('button', { name: 'Size' });
  await userEvent.click(button);
  await userEvent.type(screen.getByLabelText('note'), 'abc');
  await userEvent.click(button);
  await userEvent.click(button);
  expect(screen.getByLabelText('note')).toHaveValue('abc');
});
