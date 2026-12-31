export interface ColorOption {
  slug: string;
  name: string;
  hex: string;
  light: boolean;
}

export const colorOptions: ColorOption[] = [
  { slug: 'green', name: 'Green', hex: '#00c12b', light: false },
  { slug: 'red', name: 'Red', hex: '#f50606', light: false },
  { slug: 'yellow', name: 'Yellow', hex: '#f5dd06', light: true },
  { slug: 'orange', name: 'Orange', hex: '#f57906', light: false },
  { slug: 'cyan', name: 'Cyan', hex: '#06caf5', light: true },
  { slug: 'blue', name: 'Blue', hex: '#063af5', light: false },
  { slug: 'purple', name: 'Purple', hex: '#7d06f5', light: false },
  { slug: 'pink', name: 'Pink', hex: '#f506a4', light: false },
  { slug: 'white', name: 'White', hex: '#ffffff', light: true },
  { slug: 'black', name: 'Black', hex: '#000000', light: false },
];
