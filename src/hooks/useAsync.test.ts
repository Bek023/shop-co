import { act, renderHook, waitFor } from '@testing-library/react';
import { useAsync } from './useAsync';

test('loads the data', async () => {
  const { result } = renderHook(() => useAsync(() => Promise.resolve('ready'), 'one'));
  expect(result.current).toEqual({ data: null, error: null, loading: true });
  await waitFor(() => expect(result.current.loading).toBe(false));
  expect(result.current).toEqual({ data: 'ready', error: null, loading: false });
});

test('returns the error', async () => {
  const { result } = renderHook(() =>
    useAsync(() => Promise.reject(new Error('Failed')), 'one'),
  );
  await waitFor(() => expect(result.current.loading).toBe(false));
  expect(result.current.data).toBeNull();
  expect(result.current.error?.message).toBe('Failed');
});

test('ignores an old answer and does not load again on a rerender', async () => {
  const answers: Record<string, (value: string) => void> = {};
  const load = vi.fn(
    (key: string) => new Promise<string>((done) => (answers[key] = done)),
  );
  const { result, rerender } = renderHook(({ id }) => useAsync(() => load(id), id), {
    initialProps: { id: 'one' },
  });
  rerender({ id: 'one' });
  expect(load).toHaveBeenCalledTimes(1);
  rerender({ id: 'two' });
  expect(load).toHaveBeenCalledTimes(2);
  await act(async () => answers.two?.('second'));
  await act(async () => answers.one?.('first'));
  expect(result.current).toEqual({ data: 'second', error: null, loading: false });
  rerender({ id: 'three' });
  expect(result.current).toEqual({ data: null, error: null, loading: true });
});
