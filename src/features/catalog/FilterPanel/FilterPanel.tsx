import { useState } from 'react';
import { Accordion } from '../../../components/ui/Accordion/Accordion';
import { Button } from '../../../components/ui/Button/Button';
import { ColorSwatch } from '../../../components/ui/ColorSwatch/ColorSwatch';
import { RangeSlider } from '../../../components/ui/RangeSlider/RangeSlider';
import { SizeChip } from '../../../components/ui/SizeChip/SizeChip';
import { colorOptions } from '../../../data/colors';
import type { DressStyle, ProductType } from '../../../types/product';
import filterIcon from '../../../assets/icons/filter.svg';
import chevronDownIcon from '../../../assets/icons/chevron-down.svg';
import { toSearchParams } from '../catalogQuery';
import type { CatalogQuery } from '../catalogQuery';
import styles from './FilterPanel.module.css';

const PRICE_MIN = 0;
const PRICE_MAX = 250;

const typeOptions: { slug: ProductType; name: string }[] = [
  { slug: 't-shirts', name: 'T-shirts' },
  { slug: 'shorts', name: 'Shorts' },
  { slug: 'shirts', name: 'Shirts' },
  { slug: 'hoodie', name: 'Hoodie' },
  { slug: 'jeans', name: 'Jeans' },
];

const styleOptions: { slug: DressStyle; name: string }[] = [
  { slug: 'casual', name: 'Casual' },
  { slug: 'formal', name: 'Formal' },
  { slug: 'party', name: 'Party' },
  { slug: 'gym', name: 'Gym' },
];

const sizeOptions = [
  'XX-Small',
  'X-Small',
  'Small',
  'Medium',
  'Large',
  'X-Large',
  'XX-Large',
  '3X-Large',
  '4X-Large',
];

function toggle<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter((entry) => entry !== item) : [...list, item];
}

interface OptionButtonProps {
  label: string;
  selected: boolean;
  onSelect: () => void;
}

function OptionButton({ label, selected, onSelect }: OptionButtonProps) {
  return (
    <button
      type="button"
      className={styles.option}
      aria-pressed={selected}
      onClick={onSelect}
    >
      {label}
      <img src={chevronDownIcon} alt="" />
    </button>
  );
}

interface FilterPanelProps {
  query: CatalogQuery;
  onApply: (query: CatalogQuery) => void;
  showHeader?: boolean;
}

export function FilterPanel({ query, onApply, showHeader = true }: FilterPanelProps) {
  return (
    <FilterForm
      key={`${query.style ?? ''}|${toSearchParams(query).toString()}`}
      query={query}
      onApply={onApply}
      showHeader={showHeader}
    />
  );
}

function FilterForm({ query, onApply, showHeader }: FilterPanelProps) {
  const [draft, setDraft] = useState(query);

  const priceValue: [number, number] = [
    Math.min(draft.minPrice ?? PRICE_MIN, PRICE_MAX),
    Math.min(draft.maxPrice ?? PRICE_MAX, PRICE_MAX),
  ];

  const changePrice = ([low, high]: [number, number]) => {
    setDraft({
      ...draft,
      minPrice: low === PRICE_MIN ? undefined : low,
      maxPrice: high === PRICE_MAX ? undefined : high,
    });
  };

  return (
    <div className={showHeader ? `${styles.panel} ${styles.framed}` : styles.panel}>
      {showHeader ? (
        <div className={styles.header}>
          <h2>Filters</h2>
          <img src={filterIcon} alt="" />
        </div>
      ) : null}
      <div className={`${styles.section} ${styles.types}`}>
        <ul className={styles.list}>
          {typeOptions.map((option) => (
            <li key={option.slug}>
              <OptionButton
                label={option.name}
                selected={draft.type === option.slug}
                onSelect={() =>
                  setDraft({
                    ...draft,
                    type: draft.type === option.slug ? undefined : option.slug,
                  })
                }
              />
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.section}>
        <Accordion title="Price">
          <div className={styles.price}>
            <RangeSlider
              label="Price"
              min={PRICE_MIN}
              max={PRICE_MAX}
              value={priceValue}
              onChange={changePrice}
              formatValue={(value) => `$${value}`}
            />
          </div>
        </Accordion>
      </div>
      <div className={styles.section}>
        <Accordion title="Colors">
          <div role="group" aria-label="Colors" className={styles.colors}>
            {colorOptions.map((color) => (
              <ColorSwatch
                key={color.slug}
                color={color.hex}
                label={color.name}
                selected={draft.colors.includes(color.slug)}
                light={color.light}
                onSelect={() =>
                  setDraft({ ...draft, colors: toggle(draft.colors, color.slug) })
                }
              />
            ))}
          </div>
        </Accordion>
      </div>
      <div className={styles.section}>
        <Accordion title="Size">
          <div role="group" aria-label="Size" className={styles.sizes}>
            {sizeOptions.map((size) => (
              <SizeChip
                key={size}
                size="sm"
                label={size}
                selected={draft.sizes.includes(size)}
                onSelect={() => setDraft({ ...draft, sizes: toggle(draft.sizes, size) })}
              />
            ))}
          </div>
        </Accordion>
      </div>
      <div className={`${styles.section} ${styles.dressStyles}`}>
        <Accordion title="Dress Style">
          <ul className={styles.list}>
            {styleOptions.map((option) => (
              <li key={option.slug}>
                <OptionButton
                  label={option.name}
                  selected={draft.styles.includes(option.slug)}
                  onSelect={() =>
                    setDraft({ ...draft, styles: toggle(draft.styles, option.slug) })
                  }
                />
              </li>
            ))}
          </ul>
        </Accordion>
      </div>
      <Button
        fullWidth
        className={styles.apply}
        onClick={() => onApply({ ...draft, page: 1 })}
      >
        Apply Filter
      </Button>
    </div>
  );
}
