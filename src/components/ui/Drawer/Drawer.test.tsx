import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { Drawer } from './Drawer';

function Example() {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Open
      </button>
      <Drawer open={open} onClose={() => setOpen(false)} title="Filters">
        <button type="button" onClick={() => setCount(count + 1)}>
          Count {count}
        </button>
      </Drawer>
    </>
  );
}

async function openDrawer() {
  const view = render(<Example />);
  await userEvent.click(screen.getByRole('button', { name: 'Open' }));
  return { ...view, dialog: screen.getByRole('dialog', { name: 'Filters' }) };
}

test('is closed by default', () => {
  render(<Example />);
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(document.body.style.overflow).toBe('');
});

test('traps the focus and returns it', async () => {
  const { dialog } = await openDrawer();
  expect(dialog).toHaveAttribute('aria-modal', 'true');
  expect(dialog).toHaveFocus();
  expect(document.body.style.overflow).toBe('hidden');
  await userEvent.tab();
  expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
  await userEvent.tab();
  await userEvent.tab();
  expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
  await userEvent.tab({ shift: true });
  expect(screen.getByRole('button', { name: 'Count 0' })).toHaveFocus();
  await userEvent.keyboard('{Escape}');
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(screen.getByRole('button', { name: 'Open' })).toHaveFocus();
  expect(document.body.style.overflow).toBe('');
});

test('shift tab from the dialog itself stays inside', async () => {
  await openDrawer();
  await userEvent.tab({ shift: true });
  expect(screen.getByRole('button', { name: 'Count 0' })).toHaveFocus();
});

test('a rerender does not steal the focus', async () => {
  await openDrawer();
  await userEvent.click(screen.getByRole('button', { name: 'Count 0' }));
  expect(screen.getByRole('button', { name: 'Count 1' })).toHaveFocus();
});

test('closes by the button and the backdrop, not by its content', async () => {
  const { dialog } = await openDrawer();
  await userEvent.click(screen.getByRole('heading', { name: 'Filters' }));
  expect(dialog).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'Close' }));
  expect(screen.queryByRole('dialog')).toBeNull();
  await userEvent.click(screen.getByRole('button', { name: 'Open' }));
  const backdrop = screen.getByRole('dialog').parentElement;
  if (!backdrop) throw new Error('No backdrop');
  await userEvent.click(backdrop);
  expect(screen.queryByRole('dialog')).toBeNull();
});
