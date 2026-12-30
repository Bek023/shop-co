import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Pagination } from './Pagination';

test('marks the current page and changes it', async () => {
  const onChange = vi.fn();
  render(<Pagination page={2} totalPages={10} onChange={onChange} />);
  expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument();
  const current = screen.getByRole('button', { name: 'Page 2' });
  expect(current).toHaveAttribute('aria-current', 'page');
  await userEvent.click(current);
  expect(onChange).not.toHaveBeenCalled();
  await userEvent.click(screen.getByRole('button', { name: 'Page 9' }));
  await userEvent.click(screen.getByRole('button', { name: 'Previous page' }));
  await userEvent.click(screen.getByRole('button', { name: 'Next page' }));
  expect(onChange.mock.calls).toEqual([[9], [1], [3]]);
});

test('disables the ends', () => {
  const { rerender, container } = render(
    <Pagination page={1} totalPages={3} onChange={() => {}} />,
  );
  expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Next page' })).toBeEnabled();
  rerender(<Pagination page={3} totalPages={3} onChange={() => {}} />);
  expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();
  rerender(<Pagination page={1} totalPages={1} onChange={() => {}} />);
  expect(container).toBeEmptyDOMElement();
});
