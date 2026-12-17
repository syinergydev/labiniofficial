# LABINI — Konsep Website Demo (SynergyDev)

Website multi-halaman (React + Vite + TypeScript + Tailwind + GSAP/ScrollTrigger). Ini konsep demo, bukan website resmi LABINI.

## Menjalankan
```
npm install
npm run dev        # pengembangan, http://localhost:5173
npm run build      # hasil di folder dist/
npm run preview
```

## Deploy (belum dilakukan; tunggu persetujuan)
- **Netlify**: build `npm run build`, publish `dist` (sudah ada netlify.toml dan _redirects).
- **GitHub Pages**: `VITE_BASE=/nama-repo/ npm run build`, lalu unggah isi `dist/` (404.html sudah dibuat otomatis).
- Variabel opsional: `VITE_SITE_URL` (URL situs untuk canonical dan sitemap), `VITE_INDEXABLE=true` (izinkan mesin pencari; default noindex karena demo).

## Struktur
`src/components` komponen, `src/pages` halaman, `src/layouts`, `src/data` (site.ts kontak/alamat, products.ts, content.ts galeri/artikel/sertifikat, seo.json), `src/hooks/useMotion.ts` (semua animasi GSAP), `public/assets` (foto, logo, video yang sudah dioptimalkan), `scripts/postbuild.mjs`.

## Mengganti konten
- Foto sertifikat: isi `image` pada `CERTS` di `src/data/content.ts`.
- Isi per dus: ubah `perCarton` di `src/data/products.ts`.
- Aset asli tidak dihapus; file sumber tetap ada pada ZIP asli.

## Perlu konfirmasi dari pihak LABINI
Tahun berdiri; nama badan usaha (PT. MUBA / PT. MUBA Grup); file dan nomor sertifikat (SNI, Halal, NIB, CPPOB, RBA, Tata Ruang); klaim BPOM/ISO pada materi promosi; isi per dus tiap produk; nomor WhatsApp (website lama memakai nomor berbeda dari yang diberikan); titik Google Maps pada tautan pendek; tanggal artikel dan kegiatan.
