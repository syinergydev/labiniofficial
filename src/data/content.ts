import { TBC } from './site';

export type GalleryCategory = 'Fasilitas pabrik' | 'Dokumentasi perusahaan' | 'Kegiatan' | 'Produk' | 'Video';
export type GalleryItem = {
  id: string;
  src: string;
  thumb: string;
  w: number;
  h: number;
  caption: string;
  category: Exclude<GalleryCategory, 'Video'>;
};
const g = (n: string) => `assets/gallery/${n}.webp`;
const gt = (n: string) => `assets/gallery/${n}-thumb.webp`;

export const GALLERY: GalleryItem[] = [
  { id: 'interior', src: g('fasilitas-interior'), thumb: gt('fasilitas-interior'), w: 1200, h: 675, caption: 'Interior fasilitas produksi LABINI', category: 'Fasilitas pabrik' },
  { id: 'gedung', src: g('fasilitas-gedung'), thumb: gt('fasilitas-gedung'), w: 1200, h: 675, caption: 'Gedung pabrik LABINI', category: 'Fasilitas pabrik' },
  { id: 'gedung-halaman', src: g('fasilitas-gedung-halaman'), thumb: gt('fasilitas-gedung-halaman'), w: 1200, h: 1200, caption: 'Tampak depan gedung dan halaman pabrik', category: 'Fasilitas pabrik' },
  { id: 'truk', src: g('fasilitas-truk'), thumb: gt('fasilitas-truk'), w: 938, h: 1600, caption: 'Armada di halaman pabrik', category: 'Fasilitas pabrik' },
  { id: 'kunjungan', src: g('dokumentasi-kunjungan'), thumb: gt('dokumentasi-kunjungan'), w: 1200, h: 675, caption: 'Kunjungan perusahaan di depan gedung pabrik', category: 'Dokumentasi perusahaan' },
  { id: 'company-visit', src: g('dokumentasi-company-visit'), thumb: gt('dokumentasi-company-visit'), w: 980, h: 1600, caption: 'Company visit di area pabrik', category: 'Dokumentasi perusahaan' },
  { id: 'armada', src: g('dokumentasi-armada'), thumb: gt('dokumentasi-armada'), w: 903, h: 1599, caption: 'Dokumentasi kegiatan bersama armada LABINI', category: 'Dokumentasi perusahaan' },
  { id: 'pertemuan', src: g('dokumentasi-pertemuan'), thumb: gt('dokumentasi-pertemuan'), w: 1200, h: 542, caption: 'Dokumentasi kebersamaan tim LABINI', category: 'Dokumentasi perusahaan' },
  { id: 'buka-bersama', src: g('kegiatan-buka-bersama'), thumb: gt('kegiatan-buka-bersama'), w: 1200, h: 1372, caption: 'Buka bersama Team LABINI dan owner, Ramadhan', category: 'Kegiatan' },
  { id: 'tahun-baru', src: g('kegiatan-tahun-baru'), thumb: gt('kegiatan-tahun-baru'), w: 1024, h: 1280, caption: 'Ucapan Selamat Tahun Baru 2026 dari Team LABINI', category: 'Kegiatan' },
  { id: 'botol-closeup', src: g('produk-botol-closeup'), thumb: gt('produk-botol-closeup'), w: 1200, h: 1200, caption: 'Botol LABINI, tampak dekat', category: 'Produk' },
  { id: 'promo', src: g('promo-segarnya-pasti'), thumb: gt('promo-segarnya-pasti'), w: 904, h: 1600, caption: 'Visual promosi Segarnya Pasti', category: 'Produk' },
];

export type VideoItem = { id: string; src: string; poster: string; title: string; desc: string };
export const VIDEOS: VideoItem[] = [
  { id: 'pabrik', src: 'assets/video/pabrik-labini.mp4', poster: 'assets/video/pabrik-labini-poster.jpg', title: 'Gedung dan area pabrik LABINI', desc: 'Cuplikan video gedung dan halaman pabrik LABINI.' },
  { id: 'segarnya-pasti', src: 'assets/video/segarnya-pasti.mp4', poster: 'assets/video/segarnya-pasti-poster.jpg', title: 'Segarnya Pasti', desc: 'Video promosi bertema Segarnya Pasti (visual dibuat dengan bantuan AI).' },
];

export type Cert = { id: string; title: string; note: string; image?: string };
export const CERTS: Cert[] = [
  { id: 'sni', title: 'Sertifikat SNI PT. MUBA', note: TBC },
  { id: 'halal', title: 'Sertifikat Halal LABINI PT. MUBA', note: TBC },
  { id: 'nib', title: 'NIB PT. MUBA Grup', note: TBC },
  { id: 'cppob', title: 'Izin CPPOB PT. MUBA', note: TBC },
  { id: 'rba', title: 'Izin RBA PT', note: TBC },
  { id: 'tataruang', title: 'Izin Tata Ruang PUPR', note: TBC },
];

export type Article = {
  slug: string;
  title: string;
  category: 'Informasi LABINI' | 'Edukasi air minum' | 'Dokumentasi perusahaan' | 'Informasi produk';
  date?: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  body: string[];
  list?: string[];
};
const a = (n: string) => `assets/articles/${n}.webp`;
export const ARTICLES: Article[] = [
  {
    slug: 'tips-minum-air-yang-baik-dan-benar',
    title: 'Tips minum air yang baik dan benar',
    category: 'Edukasi air minum',
    image: a('tips-minum-air'),
    imageAlt: 'Materi edukasi LABINI tentang tips minum air yang baik dan benar',
    excerpt: 'Lima kebiasaan sederhana saat minum yang dibagikan LABINI dalam materi edukasinya.',
    body: [
      'Dalam salah satu materi edukasinya, LABINI membagikan lima kebiasaan sederhana saat minum air. Kebiasaan ini mudah diterapkan sehari-hari di rumah, di sekolah, maupun di kantor.',
    ],
    list: ['Minum dalam posisi duduk', 'Pakai tangan kanan', 'Baca basmalah', 'Minum secara perlahan', 'Baca hamdalah setelah minum'],
  },
  {
    slug: 'buka-bersama-team-labini-dan-owner',
    title: 'Buka bersama Team LABINI dan owner di bulan Ramadhan',
    category: 'Dokumentasi perusahaan',
    image: a('buka-bersama'),
    imageAlt: 'Dokumentasi buka bersama Team LABINI dan owner Wirausaha Sukses',
    excerpt: 'Dokumentasi kebersamaan Team LABINI dan owner Wirausaha Sukses dalam acara buka bersama Ramadhan.',
    body: [
      'Team LABINI dan owner Wirausaha Sukses berkumpul dalam acara buka bersama di bulan Ramadhan. Dokumentasi menampilkan suasana kebersamaan tim.',
      'Tanggal dan lokasi acara: ' + TBC + '.',
    ],
  },
  {
    slug: 'selamat-tahun-baru-2026',
    title: 'Selamat Tahun Baru 2026 dari Team LABINI',
    category: 'Informasi LABINI',
    date: '2026',
    image: a('tahun-baru-2026'),
    imageAlt: 'Ucapan Selamat Tahun Baru 2026 dari Team LABINI',
    excerpt: 'Ucapan tahun baru dari Team LABINI, disertai harapan berkah, manfaat, dan kebahagiaan.',
    body: [
      'Memasuki tahun 2026, Team LABINI menyampaikan ucapan selamat tahun baru. Harapannya, tahun ini membawa lebih banyak perubahan baik serta terkabulnya impian dan harapan.',
    ],
  },
  {
    slug: 'segarnya-ada-di-setiap-varian',
    title: 'Segarnya ada di setiap varian LABINI',
    category: 'Informasi produk',
    image: a('varian'),
    imageAlt: 'Materi promosi LABINI: segarnya ada di setiap varian',
    excerpt: 'LABINI tersedia dalam lima varian kemasan, dari gelas 220 ml sampai galon 19 liter.',
    body: [
      'LABINI tersedia dalam lima varian kemasan: Cup 220 ml, Mini 330 ml, Medium 600 ml, Family 1.500 ml, dan Galon 19 liter.',
      'Setiap ukuran dirancang untuk kebutuhan yang berbeda, dari acara dan perjalanan sampai persediaan di rumah atau kantor.',
    ],
  },
  {
    slug: 'hari-pendidikan-nasional-2024',
    title: 'Hari Pendidikan Nasional, 2 Mei 2024',
    category: 'Informasi LABINI',
    date: '2 Mei 2024',
    image: a('pendidikan'),
    imageAlt: 'Ucapan Hari Pendidikan Nasional dari LABINI',
    excerpt: 'Ucapan LABINI pada Hari Pendidikan Nasional 2 Mei 2024.',
    body: ['Pada 2 Mei 2024, LABINI menyampaikan ucapan Selamat Hari Pendidikan Nasional melalui media sosialnya.'],
  },
  {
    slug: 'hari-lingkungan-hidup-sedunia-2024',
    title: 'Hari Lingkungan Hidup Sedunia, 5 Juni 2024',
    category: 'Edukasi air minum',
    date: '5 Juni 2024',
    image: a('lingkungan'),
    imageAlt: 'Ucapan Hari Lingkungan Hidup Sedunia dari LABINI',
    excerpt: 'Ucapan LABINI pada Hari Lingkungan Hidup Sedunia 5 Juni 2024.',
    body: ['Pada 5 Juni 2024, LABINI menyampaikan ucapan Selamat Hari Lingkungan Hidup Sedunia melalui media sosialnya.'],
  },
];
export const getArticle = (slug?: string) => ARTICLES.find((x) => x.slug === slug);
