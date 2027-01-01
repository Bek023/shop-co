import { useEffect, useRef, useState } from 'react';

interface AsyncState<T> {
  key: string;
  data: T | null;
  error: Error | null;
}

interface UseAsyncResult<T> {
  data: T | null;
  error: Error | null;
  loading: boolean;
}

export function useAsync<T>(load: () => Promise<T>, key: string): UseAsyncResult<T> {
  const [state, setState] = useState<AsyncState<T> | null>(null);
  const loadRef = useRef(load);

  useEffect(() => {
    loadRef.current = load;
  });

  useEffect(() => {
    let cancelled = false;
    loadRef
      .current()
      .then((data) => {
        if (!cancelled) {
          setState({ key, data, error: null });
        }
      })
      .catch((value: unknown) => {
        if (cancelled) return;
        const error = value instanceof Error ? value : new Error(String(value));
        setState({ key, data: null, error });
      });
    return () => {
      cancelled = true;
    };
  }, [key]);

  if (state === null || state.key !== key) {
    return { data: null, error: null, loading: true };
  }
  return { data: state.data, error: state.error, loading: false };
}
