import { fireEvent, render, screen } from '@testing-library/react';
import { RangeSlider } from './RangeSlider';

function setup(value: [number, number] = [50, 200]) {
  const onChange = vi.fn();
  render(
    <RangeSlider
      label="Price"
      min={0}
      max={250}
      value={value}
      onChange={onChange}
      formatValue={(price) => `$${price}`}
    />,
  );
  return {
    onChange,
    low: screen.getByRole('slider', { name: 'Minimum' }),
    high: screen.getByRole('slider', { name: 'Maximum' }),
  };
}

test('has two labelled sliders', () => {
  const { low, high } = setup();
  expect(screen.getByRole('group', { name: 'Price' })).toHaveTextContent('$50');
  expect(low).toHaveValue('50');
  expect(high).toHaveValue('200');
  expect(high).toHaveAttribute('aria-valuetext', '$200');
  expect(low).toHaveAttribute('max', '250');
  expect(high).toHaveAttribute('min', '0');
});

test('changes one end', () => {
  const { onChange, low, high } = setup();
  fireEvent.change(low, { target: { value: '80' } });
  fireEvent.change(high, { target: { value: '150' } });
  expect(onChange.mock.calls).toEqual([[[80, 200]], [[50, 150]]]);
});

test('the ends do not cross', () => {
  const { onChange, low, high } = setup();
  fireEvent.change(low, { target: { value: '230' } });
  fireEvent.change(high, { target: { value: '20' } });
  expect(onChange.mock.calls).toEqual([[[200, 200]], [[50, 50]]]);
});
