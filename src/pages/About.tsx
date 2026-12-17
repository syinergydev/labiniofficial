import { Link } from 'react-router-dom';
import { PageHero, ContactCTA } from '../components/Sections';
import { ADDRESSES, BRAND, MISI, MUTU, TBC, VISI } from '../data/site';
import { asset } from '../utils/url';

export default function About() {
  return (
    <>
      <PageHero crumb="Tentang Kami" title="Tentang LABINI" intro="LABINI adalah merek air minum dalam kemasan dengan slogan Segarnya Pasti, diproduksi di Sampang, Jawa Timur." image="assets/hero/gedung-900.webp" />

      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <h2 data-split className="h-section">Profil perusahaan</h2>
            <div className="prose-lab mt-6" data-reveal>
              <p>LABINI memproduksi air minum dalam kemasan (AMDK) dalam lima varian: gelas 220 ml, botol 330 ml, 600 ml, 1.500 ml, dan galon 19 liter.</p>
              <p>Berdasarkan judul dokumen izin dan sertifikat pada website LABINI, badan usaha yang tercantum adalah {BRAND.producer} (pada satu dokumen tertulis PT. MUBA Grup).</p>
              <p>Pabrik berada di Kecamatan Sokobanah, Kabupaten Sampang, dan gudang distribusi berada di Tambak Wedi, Surabaya.</p>
            </div>
            <dl data-reveal className="mt-6 grid gap-4 rounded-[22px] bg-mist p-6 sm:grid-cols-2">
              {[
                ['Merek', BRAND.name],
                ['Slogan', 'Segarnya Pasti'],
                ['Kategori', BRAND.category],
                ['Tahun berdiri', TBC],
              ].map(([k, v]) => (
                <div key={k}><dt className="text-sm font-semibold text-slate2">{k}</dt><dd className="mt-0.5 font-bold">{v}</dd></div>
              ))}
            </dl>
          </div>
          <div data-parallax data-mask className="aspect-[4/5] overflow-hidden rounded-[28px]">
            <img src={asset('assets/gallery/dokumentasi-company-visit.webp')} alt="Kunjungan perusahaan di area pabrik LABINI" width={980} height={1600} loading="lazy" className="h-full w-full scale-[1.12] object-cover" />
          </div>
        </div>
      </section>

      <section className="section-y bg-labini text-white">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <h2 data-split className="h-section">Visi dan kebijakan mutu</h2>
            <p data-reveal className="mt-6 text-xl font-bold leading-snug sm:text-2xl">“{VISI}”</p>
            <p data-reveal className="mt-2 text-sm text-white/70">Visi LABINI</p>
            <p data-reveal className="mt-8 text-base leading-relaxed text-white/85">{MUTU}</p>
            <p data-reveal className="mt-2 text-sm text-white/70">Kebijakan mutu AMDK LABINI</p>
          </div>
          <div>
            <h3 data-reveal className="text-xl font-extrabold">Misi</h3>
            <ol className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {MISI.map((m) => (
                <li data-reveal key={m} className="flex gap-3 border-t border-white/20 pt-3 text-[15px] leading-snug">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-aqua" />{m}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <h2 data-split className="h-section max-w-2xl">Dokumentasi perusahaan</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ['assets/gallery/fasilitas-gedung.webp', 'Gedung pabrik LABINI', 'aspect-[16/10]'],
              ['assets/gallery/dokumentasi-pertemuan.webp', 'Dokumentasi kebersamaan tim LABINI', 'aspect-[16/10]'],
              ['assets/gallery/kegiatan-buka-bersama.webp', 'Buka bersama Team LABINI dan owner', 'aspect-[16/10]'],
            ].map(([src, alt, ar]) => (
              <figure data-mask key={src} className={`overflow-hidden rounded-[22px] ${ar}`}>
                <img src={asset(src)} alt={alt} width={1200} height={750} loading="lazy" className="h-full w-full object-cover" />
              </figure>
            ))}
          </div>
          <p data-reveal className="mt-6 text-sm text-slate2">Sejarah perusahaan dan tahun berdiri: {TBC}. Alamat pabrik: {ADDRESSES.factory.oneLine}.</p>
          <div data-reveal className="mt-6 flex flex-wrap gap-3">
            <Link to="/galeri" className="btn btn-ghost">Lihat Galeri</Link>
            <Link to="/kualitas" className="btn btn-primary">Kualitas dan Sertifikasi</Link>
          </div>
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="container-x">
          <h2 data-split className="h-section">Company profile</h2>
          <div data-reveal className="mt-8 mx-auto max-w-4xl overflow-hidden rounded-[24px] bg-navy">
            <div className="relative aspect-video">
              <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${BRAND.youtubeProfileId}?rel=0`} title="Video company profile LABINI" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
            </div>
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
