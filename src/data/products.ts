import { TBC } from './site';

export type Product = {
  slug: string;
  name: string;
  short: string;
  size: string;
  type: 'Gelas' | 'Botol' | 'Galon';
  image: string;
  thumb: string;
  tagline: string;
  description: string[];
  uses: string[];
  perCarton: string;
};

const img = (s: string) => `assets/products/${s}.webp`;
const thumb = (s: string) => `assets/products/${s}-thumb.webp`;

export const PRODUCTS: Product[] = [
  {
    slug: 'cup-220-ml',
    name: 'LABINI Cup',
    short: 'Cup',
    size: '220 ml',
    type: 'Gelas',
    image: img('cup-220-ml'),
    thumb: thumb('cup-220-ml'),
    tagline: 'Kemasan gelas untuk sekali minum.',
    description: [
      'LABINI Cup adalah air minum dalam kemasan gelas 220 ml. Ukurannya ringkas dan mudah disajikan tanpa perlu gelas tambahan.',
      'Cocok untuk kebutuhan yang menuntut penyajian cepat dan rapi.',
    ],
    uses: ['Acara dan pertemuan', 'Rapat dan kantor', 'Penyajian untuk tamu'],
    perCarton: TBC,
  },
  {
    slug: 'mini-330-ml',
    name: 'LABINI Mini',
    short: 'Mini',
    size: '330 ml',
    type: 'Botol',
    image: img('mini-330-ml'),
    thumb: thumb('mini-330-ml'),
    tagline: 'Botol kecil, mudah dibawa ke mana saja.',
    description: [
      'LABINI Mini hadir dalam botol 330 ml, ukuran paling ringkas di antara varian botol LABINI.',
      'Ukurannya pas untuk tas, laci kerja, atau kebutuhan minum singkat.',
    ],
    uses: ['Aktivitas harian', 'Perjalanan singkat', 'Konsumsi acara'],
    perCarton: TBC,
  },
  {
    slug: 'medium-600-ml',
    name: 'LABINI Medium',
    short: 'Medium',
    size: '600 ml',
    type: 'Botol',
    image: img('medium-600-ml'),
    thumb: thumb('medium-600-ml'),
    tagline: 'Ukuran botol paling serbaguna.',
    description: [
      'LABINI Medium adalah botol 600 ml untuk kebutuhan minum sehari-hari, di rumah, di kantor, maupun di perjalanan.',
      'Ukuran ini menjadi pilihan utama untuk aktivitas yang lebih panjang.',
    ],
    uses: ['Kebutuhan sehari-hari', 'Olahraga dan aktivitas luar', 'Perjalanan'],
    perCarton: TBC,
  },
  {
    slug: 'family-1500-ml',
    name: 'LABINI Family',
    short: 'Family',
    size: '1.500 ml',
    type: 'Botol',
    image: img('family-1500-ml'),
    thumb: thumb('family-1500-ml'),
    tagline: 'Botol besar untuk dibagi bersama keluarga.',
    description: [
      'LABINI Family adalah botol 1.500 ml yang dirancang untuk kebutuhan minum bersama di rumah.',
      'Cocok disimpan di meja makan atau dibawa saat bepergian bersama keluarga.',
    ],
    uses: ['Meja makan keluarga', 'Perjalanan keluarga', 'Persediaan di rumah'],
    perCarton: TBC,
  },
  {
    slug: 'galon-19-liter',
    name: 'LABINI Galon',
    short: 'Galon',
    size: '19 Liter',
    type: 'Galon',
    image: img('galon-19-liter'),
    thumb: thumb('galon-19-liter'),
    tagline: 'Persediaan besar untuk rumah dan kantor.',
    description: [
      'LABINI Galon berisi 19 liter air minum, cocok untuk dispenser di rumah, kantor, maupun tempat usaha.',
      'Satu galon memenuhi kebutuhan minum banyak orang dalam waktu lama.',
    ],
    uses: ['Dispenser rumah', 'Kantor dan tempat usaha', 'Kebutuhan banyak orang'],
    perCarton: 'Dijual per galon',
  },
];

export const getProduct = (slug?: string) => PRODUCTS.find((p) => p.slug === slug);
