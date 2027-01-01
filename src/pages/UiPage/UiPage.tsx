import { Accordion } from '../../components/ui/Accordion/Accordion';
import { Button } from '../../components/ui/Button/Button';
import { Checkbox } from '../../components/ui/Checkbox/Checkbox';
import { ColorSwatch } from '../../components/ui/ColorSwatch/ColorSwatch';
import { DiscountBadge } from '../../components/ui/DiscountBadge/DiscountBadge';
import { Drawer } from '../../components/ui/Drawer/Drawer';
import { EmptyState } from '../../components/ui/EmptyState/EmptyState';
import { FormField } from '../../components/ui/FormField/FormField';
import { Input } from '../../components/ui/Input/Input';
import { Pagination } from '../../components/ui/Pagination/Pagination';
import { PasswordInput } from '../../components/ui/PasswordInput/PasswordInput';
import { QuantityStepper } from '../../components/ui/QuantityStepper/QuantityStepper';
import { RadioGroup } from '../../components/ui/RadioGroup/RadioGroup';
import { RangeSlider } from '../../components/ui/RangeSlider/RangeSlider';
import { Rating } from '../../components/ui/Rating/Rating';
import { Select } from '../../components/ui/Select/Select';
import { SizeChip } from '../../components/ui/SizeChip/SizeChip';
import { Tabs } from '../../components/ui/Tabs/Tabs';
import { Toast } from '../../components/ui/Toast/Toast';
import { ProductCard } from '../../features/catalog/ProductCard/ProductCard';
import { products } from '../../data/products';
import { useState } from 'react';
import { usePageTitle } from '../../hooks/usePageTitle';
import styles from './UiPage.module.css';

export function UiPage() {
  usePageTitle('UI components');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [quantity, setQuantity] = useState(1);
  const [smallQuantity, setSmallQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('#00c12b');
  const [selectedSize, setSelectedSize] = useState('Medium');
  const [selectedSmallSize, setSelectedSmallSize] = useState('XX-Small');
  const [pillSort, setPillSort] = useState('latest');
  const [textSort, setTextSort] = useState('popular');
  const [catalogPage, setCatalogPage] = useState(4);
  const [priceRange, setPriceRange] = useState<[number, number]>([50, 200]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [toastVariant, setToastVariant] = useState<'success' | 'error' | null>(null);

  return (
    <div className={styles.page}>
      <h1>UI components</h1>

      <section className={styles.section}>
        <h2>DiscountBadge</h2>
        <div className={styles.row}>
          <DiscountBadge percent={19} />
        </div>
      </section>

      <section className={styles.section}>
        <h2>Button</h2>
        <div className={styles.row}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
        </div>
        <div className={styles.row}>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
        <div className={styles.row}>
          <Button disabled>Disabled</Button>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Rating</h2>
        <div className={styles.row}>
          <Rating value={5} />
          <Rating value={4.5} />
          <Rating value={3} />
          <Rating value={4.5} showValue={false} />
        </div>
      </section>

      <section className={styles.section}>
        <h2>ProductCard</h2>
        <div className={styles.row}>
          {products.map((product) => (
            <div key={product.id} style={{ width: 295 }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2>Input</h2>
        <div className={styles.row}>
          <Input aria-label="Search" placeholder="Search" />
          <Input aria-label="Search white" tone="white" placeholder="Search" />
          <Input aria-label="Email" placeholder="Email" invalid />
          <Input aria-label="Search disabled" placeholder="Search" disabled />
        </div>
      </section>

      <section className={styles.section}>
        <h2>FormField</h2>
        <div className={styles.row}>
          <FormField label="Email" required>
            {(field) => <Input {...field} />}
          </FormField>
          <FormField label="Password" error="Wrong password" required>
            {(field) => <Input {...field} type="password" />}
          </FormField>
        </div>
      </section>

      <section className={styles.section}>
        <h2>PasswordInput</h2>
        <div className={styles.row}>
          <PasswordInput aria-label="Password" />
          <PasswordInput aria-label="Password disabled" disabled />
        </div>
      </section>

      <section className={styles.section}>
        <h2>Checkbox</h2>
        <div className={styles.row}>
          <Checkbox label="Unchecked" />
          <Checkbox label="Checked" defaultChecked />
          <Checkbox label="Error" error="This field is required" />
          <Checkbox label="Disabled" disabled />
        </div>
      </section>

      <section className={styles.section}>
        <h2>RadioGroup</h2>
        <div className={styles.row}>
          <RadioGroup
            label="Payment method"
            options={[
              { value: 'card', label: 'Card' },
              { value: 'cash', label: 'Cash on delivery' },
            ]}
            value={paymentMethod}
            onChange={setPaymentMethod}
          />
        </div>
      </section>

      <section className={styles.section}>
        <h2>QuantityStepper</h2>
        <div className={styles.row}>
          <QuantityStepper value={quantity} onChange={setQuantity} />
          <QuantityStepper value={smallQuantity} onChange={setSmallQuantity} size="sm" />
        </div>
      </section>

      <section className={styles.section}>
        <h2>ColorSwatch</h2>
        <div className={styles.row}>
          <ColorSwatch
            color="#00c12b"
            label="Green"
            selected={selectedColor === '#00c12b'}
            onSelect={() => setSelectedColor('#00c12b')}
          />
          <ColorSwatch
            color="#063af5"
            label="Blue"
            selected={selectedColor === '#063af5'}
            onSelect={() => setSelectedColor('#063af5')}
          />
          <ColorSwatch
            color="#ffffff"
            label="White"
            light
            selected={selectedColor === '#ffffff'}
            onSelect={() => setSelectedColor('#ffffff')}
          />
          <ColorSwatch
            color="#000000"
            label="Black"
            selected={selectedColor === '#000000'}
            onSelect={() => setSelectedColor('#000000')}
          />
        </div>
      </section>

      <section className={styles.section}>
        <h2>SizeChip</h2>
        <div className={styles.row}>
          {['Small', 'Medium', 'Large', 'X-Large'].map((size) => (
            <SizeChip
              key={size}
              label={size}
              selected={selectedSize === size}
              onSelect={() => setSelectedSize(size)}
            />
          ))}
        </div>
        <div className={styles.row}>
          {['XX-Small', 'Large'].map((size) => (
            <SizeChip
              key={size}
              size="sm"
              label={size}
              selected={selectedSmallSize === size}
              onSelect={() => setSelectedSmallSize(size)}
            />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2>Tabs</h2>
        <div className={styles.row}>
          <Tabs
            label="Product information"
            items={[
              { id: 'details', label: 'Product Details', content: 'Details text' },
              { id: 'reviews', label: 'Rating & Reviews', content: 'Reviews text' },
              { id: 'faqs', label: 'FAQs', content: 'FAQ text' },
            ]}
          />
        </div>
      </section>

      <section className={styles.section}>
        <h2>Accordion</h2>
        <div className={styles.row}>
          <div style={{ width: 247 }}>
            <Accordion title="Open section">
              <p>Visible content</p>
            </Accordion>
          </div>
          <div style={{ width: 247 }}>
            <Accordion title="Closed section" defaultOpen={false}>
              <p>Hidden content</p>
            </Accordion>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Select</h2>
        <div className={styles.row}>
          <Select
            label="Sort by"
            variant="pill"
            options={[
              { value: 'latest', label: 'Latest' },
              { value: 'oldest', label: 'Oldest' },
            ]}
            value={pillSort}
            onChange={setPillSort}
          />
        </div>
        <div className={styles.row} style={{ justifyContent: 'flex-end' }}>
          <Select
            label="Sort by"
            variant="text"
            options={[
              { value: 'popular', label: 'Most Popular' },
              { value: 'price-low', label: 'Price: Low to High' },
              { value: 'price-high', label: 'Price: High to Low' },
              { value: 'rating', label: 'Rating' },
            ]}
            value={textSort}
            onChange={setTextSort}
          />
        </div>
      </section>

      <section className={styles.section}>
        <h2>Pagination</h2>
        <div className={styles.row}>
          <Pagination page={catalogPage} totalPages={10} onChange={setCatalogPage} />
        </div>
      </section>

      <section className={styles.section}>
        <h2>RangeSlider</h2>
        <div className={styles.row}>
          <div style={{ width: 247 }}>
            <RangeSlider
              label="Price"
              min={0}
              max={250}
              value={priceRange}
              onChange={setPriceRange}
              formatValue={(price) => `$${price}`}
            />
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Drawer</h2>
        <div className={styles.row}>
          <Button onClick={() => setMenuOpen(true)}>Open menu</Button>
          <Button variant="outline" onClick={() => setFiltersOpen(true)}>
            Open filters
          </Button>
        </div>
        <Drawer open={menuOpen} onClose={() => setMenuOpen(false)} title="Menu">
          <p>Navigation links</p>
        </Drawer>
        <Drawer
          open={filtersOpen}
          onClose={() => setFiltersOpen(false)}
          title="Filters"
          side="bottom"
        >
          <p>Filter options</p>
        </Drawer>
      </section>

      <section className={styles.section}>
        <h2>EmptyState</h2>
        <EmptyState
          title="Your cart is empty"
          message="Add something you like."
          action={<Button variant="outline">Go shopping</Button>}
        />
      </section>

      <section className={styles.section}>
        <h2>Toast</h2>
        <div className={styles.row}>
          <Button onClick={() => setToastVariant('success')}>Show success</Button>
          <Button onClick={() => setToastVariant('error')}>Show error</Button>
        </div>
        {toastVariant ? (
          <Toast
            message={
              toastVariant === 'success'
                ? 'Product added to cart'
                : 'Failed to add product to cart'
            }
            variant={toastVariant}
            onClose={() => setToastVariant(null)}
          />
        ) : null}
      </section>
    </div>
  );
}
