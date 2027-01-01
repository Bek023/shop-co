import type { DressStyle } from '../types/product';
import casual from '../assets/images/styles/casual.webp';
import formal from '../assets/images/styles/formal.webp';
import gym from '../assets/images/styles/gym.webp';
import party from '../assets/images/styles/party.webp';

export interface DressStyleInfo {
  slug: DressStyle;
  name: string;
  image: string;
}

export const dressStyles: DressStyleInfo[] = [
  { slug: 'casual', name: 'Casual', image: casual },
  { slug: 'formal', name: 'Formal', image: formal },
  { slug: 'party', name: 'Party', image: party },
  { slug: 'gym', name: 'Gym', image: gym },
];
