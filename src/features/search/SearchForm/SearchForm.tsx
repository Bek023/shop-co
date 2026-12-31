import { useState } from 'react';
import type { FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router';
import searchIcon from '../../../assets/icons/search-muted.svg';
import { Input } from '../../../components/ui/Input/Input';
import styles from './SearchForm.module.css';

function SearchField({ initial }: { initial: string }) {
  const [value, setValue] = useState(initial);
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const q = value.trim();
    if (q.length < 2) return;
    navigate(`/search?${new URLSearchParams({ q }).toString()}`);
  };

  return (
    <form role="search" className={styles.form} onSubmit={handleSubmit}>
      <Input
        type="search"
        aria-label="Search for products"
        placeholder="Search for products"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        leftIcon={<img src={searchIcon} alt="" />}
      />
    </form>
  );
}

export function SearchForm() {
  const { pathname, search } = useLocation();
  const initial =
    pathname === '/search' ? (new URLSearchParams(search).get('q') ?? '') : '';

  return <SearchField key={initial} initial={initial} />;
}
