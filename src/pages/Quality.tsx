import { useState } from 'react';
import { PageHero, CertGrid, ContactCTA } from '../components/Sections';
import Lightbox from '../components/Lightbox';
import { MISI, MUTU, TBC } from '../data/site';
import { asset } from '../utils/url';

export default function Quality() {
  const [lb, setLb] = useState<number | null>(null);
  const promo = [{ src: 'assets/docs/materi-kenapa-pilih-labini.webp', alt: 'Materi promosi LABINI: Kenapa harus pilih LABINI' }];
  const docs = [
    { src: 'assets/gallery/fasilitas-interior.webp', thumb: 'assets/gallery/fasilitas-interior-thumb.webp', alt: 'Interior fasilitas produksi LABINI' },
    { src: 'assets/gallery/fasilitas-gedung.webp', thumb: 'assets/gallery/fasilitas-gedung-thumb.webp', alt: 'Gedung pabrik LABINI' },
    { src: 'assets/gallery/dokumentasi-kunjungan.webp', thumb: 'assets/gallery/dokumentasi-kunjungan-thumb.webp', alt: 'Kunjungan perusahaan di depan gedung pabrik' },
  ];
  const [lb2, setLb2] = useState<number | null>(null);
  return (
    <>
      <PageHero crumb="Kualitas" title="Kualitas dan Sertifikasi" intro="Kebijakan mutu, daftar dokumen legalitas, dan dokumentasi fasilitas produksi LABINI." image="assets/hero/interior-900.webp" />

      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <h2 data-split className="h-section">Kebijakan mutu</h2>
            <blockquote data-reveal className="mt-6 border-l-4 border-aqua pl-5 text-xl font-semibold leading-relaxed text-labini">{MUTU}</blockquote>
            <p data-reveal className="mt-3 text-sm text-slate2">Sumber: halaman FAQ website LABINI.</p>
          </div>
          <div>
            <h3 data-reveal className="text-xl font-extrabold">Komitmen yang tercantum dalam misi</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {[MISI[1], MISI[2], MISI[8], MISI[9]].map((m) => <li data-reveal key={m} className="py-3.5 text-[15px] leading-snug">{m}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="container-x">
          <h2 data-split className="h-section max-w-2xl">Dokumen legalitas dan sertifikat</h2>
          <p data-reveal className="lead mt-4 max-w-2xl">Daftar mengikuti halaman Sertifikat di website LABINI. File dokumen asli belum termasuk dalam arsip yang diterima, sehingga tidak ditampilkan atau digambar ulang. Nomor dan masa berlaku: {TBC}.</p>
          <div className="mt-10"><CertGrid detailed /></div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 data-split className="h-section">Materi promosi tentang standar produk</h2>
            <p data-reveal className="lead mt-5">LABINI menampilkan lambang standar dan sertifikasi pada materi promosinya. Materi ini adalah publikasi pemasaran, bukan dokumen sertifikat. Klaim di dalamnya: {TBC}.</p>
          </div>
          <button type="button" data-mask onClick={() => setLb(0)} aria-label="Perbesar materi promosi" className="mx-auto block aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[24px]">
            <img src={asset('assets/docs/materi-kenapa-pilih-labini.webp')} alt="Materi promosi LABINI: Kenapa harus pilih LABINI" width={1000} height={1250} loading="lazy" className="h-full w-full object-cover" />
          </button>
        </div>
        <Lightbox images={promo} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
      </section>

      <section className="section-y bg-fog">
        <div className="container-x">
          <h2 data-split className="h-section">Dokumentasi fasilitas</h2>
          <p data-reveal className="lead mt-4 max-w-2xl">Dokumentasi quality control khusus: {TBC}. Berikut foto fasilitas produksi yang tersedia.</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {docs.map((d, i) => (
              <li key={d.src}>
                <button type="button" data-mask onClick={() => setLb2(i)} aria-label={`Perbesar: ${d.alt}`} className="block aspect-[4/3] w-full overflow-hidden rounded-[22px]">
                  <img src={asset(d.thumb)} alt={d.alt} width={640} height={360} loading="lazy" className="h-full w-full object-cover" />
                </button>
              </li>
            ))}
          </ul>
          <Lightbox images={docs.map((d) => ({ src: d.src, alt: d.alt }))} index={lb2} onClose={() => setLb2(null)} onIndex={setLb2} />
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
