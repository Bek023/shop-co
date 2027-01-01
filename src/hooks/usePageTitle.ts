import { useEffect } from 'react';

export function usePageTitle(title: string | null): void {
  useEffect(() => {
    if (title === null) return;
    document.title = title === '' ? 'SHOP.CO' : `${title} | SHOP.CO`;
  }, [title]);
}
