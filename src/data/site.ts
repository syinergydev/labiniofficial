export const TBC = 'Perlu konfirmasi dari pihak LABINI';

export const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://demo.example.com';

export const BRAND = {
  name: 'LABINI',
  tagline: 'SEGARNYA PASTI',
  category: 'Air Minum Dalam Kemasan (AMDK)',
  producer: 'PT. MUBA',
  email: 'marketinglabini@gmail.com',
  youtubeProfileId: 'z9WgIHXuBP0',
  youtubeProfileUrl: 'https://youtu.be/z9WgIHXuBP0',
  website: 'https://labiniofficial.com',
};

export const ADDRESSES = {
  factory: {
    label: 'Pabrik LABINI',
    lines: ['Jl. Bandan, Lonkoduk, Bira Timur', 'Kec. Sokobanah, Kab. Sampang', 'Jawa Timur 69262'],
    oneLine: 'Jl. Bandan, Lonkoduk, Bira Timur, Kec. Sokobanah, Kab. Sampang, Jawa Timur 69262',
    mapsLink: 'https://maps.app.goo.gl/BmQedBuDSokVABETA',
    embed:
      'https://www.google.com/maps?q=' +
      encodeURIComponent('Jl. Bandan, Lonkoduk, Bira Timur, Sokobanah, Sampang, Jawa Timur 69262') +
      '&output=embed',
  },
  warehouse: {
    label: 'Gudang Distribusi Surabaya',
    lines: ['Jl. Tambak Wedi Lebar Blok M No. 5', 'Tambak Wedi, Kec. Kenjeran', 'Surabaya, Jawa Timur 60126'],
    oneLine: 'Jl. Tambak Wedi Lebar Blok M No. 5, Tambak Wedi, Kec. Kenjeran, Surabaya, Jawa Timur 60126',
    mapsLink:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('Jl. Tambak Wedi Lebar Blok M No. 5, Tambak Wedi, Kenjeran, Surabaya 60126'),
    embed:
      'https://www.google.com/maps?q=' +
      encodeURIComponent('Jl. Tambak Wedi Lebar Blok M No. 5, Tambak Wedi, Kenjeran, Surabaya 60126') +
      '&output=embed',
  },
};

export type ContactItem = { id: string; label: string; display: string; tel: string; wa: string };
export const CONTACTS: ContactItem[] = [
  { id: 'pabrik', label: 'Pabrik', display: '+62 852-3130-4613', tel: '+6285231304613', wa: '6285231304613' },
  { id: 'marketing', label: 'Marketing Pusat', display: '+62 878-5175-4498', tel: '+6287851754498', wa: '6287851754498' },
  { id: 'surabaya', label: 'Area Surabaya', display: '+62 857-3082-5165', tel: '+6285730825165', wa: '6285730825165' },
];

export const waLink = (wa: string, text = 'Halo LABINI, saya ingin bertanya tentang produk LABINI.') =>
  `https://wa.me/${wa}?text=${encodeURIComponent(text)}`;
export const MAIN_WA = CONTACTS[1];

export type SocialId = 'instagram' | 'facebook' | 'tiktok' | 'youtube' | 'shopee';
export const SOCIALS: { id: SocialId; label: string; href: string }[] = [
  { id: 'instagram', label: 'Instagram Pusat', href: 'https://www.instagram.com/labini.official' },
  { id: 'instagram', label: 'Instagram Sampang', href: 'https://www.instagram.com/labiniofficial' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/share/1E8KcW8MpS/' },
  { id: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@labini.official' },
  { id: 'youtube', label: 'YouTube', href: 'https://youtube.com/@labiniofficial' },
  { id: 'shopee', label: 'Shopee', href: 'https://s.shopee.co.id/6fjfdDPnMM' },
];
export const SHOPEE = 'https://s.shopee.co.id/6fjfdDPnMM';

export const NAV = [
  { to: '/', label: 'Beranda' },
  { to: '/tentang-kami', label: 'Tentang Kami' },
  { to: '/produk', label: 'Produk' },
  { to: '/kualitas', label: 'Kualitas' },
  { to: '/galeri', label: 'Galeri' },
  { to: '/artikel', label: 'Artikel' },
  { to: '/kontak', label: 'Kontak' },
];

export const MUTU =
  'Mengutamakan kepuasan pelanggan dan senantiasa melaksanakan penyempurnaan dalam memproduksi air minum dalam kemasan sesuai dengan standar yang berlaku.';
export const VISI = 'Menjadi perusahaan yang maju, berdaya saing, dan membangun.';
export const MISI = [
  'Memenuhi kebutuhan air bersih, sehat, dan suci',
  'Senantiasa meningkatkan kualitas dan kuantitas produk',
  'Senantiasa meningkatkan kualitas pelayanan',
  'Senantiasa meningkatkan kesejahteraan karyawan',
  'Senantiasa berkontribusi dalam kemandirian ekonomi pesantren',
  'Mendorong peningkatan kualitas SDM',
  'Mendorong peningkatan produktivitas kerja',
  'Mendorong pengamalan nilai-nilai Islam',
  'Mendorong dan mengembangkan perilaku positif antar karyawan',
  'Membudayakan hidup bersih',
  'Melibatkan masyarakat sekitar dalam menjalankan dan mengembangkan usaha',
  'Membangun budaya kerja yang baik',
];
