import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText, Mail, MapPin, MessageCircle, Phone, ShoppingBag } from 'lucide-react';
import { ADDRESSES, BRAND, CONTACTS, MISI, MUTU, SHOPEE, SOCIALS, waLink } from '../data/site';
import { ARTICLES, Article, CERTS, GALLERY, VIDEOS } from '../data/content';
import { asset } from '../utils/url';
import { BrandIcon } from './Icons';
import Lightbox from './Lightbox';

/* ---------- Komitmen kualitas (editorial) ---------- */
export function QualityEditorial() {
  const points = [
    { t: 'Kepuasan pelanggan', d: 'Menjadi prioritas dalam kebijakan mutu LABINI.' },
    { t: 'Penyempurnaan berkelanjutan', d: 'Terus menyempurnakan proses produksi sesuai standar yang berlaku.' },
    { t: 'Pelayanan yang meningkat', d: 'Tercantum dalam misi: senantiasa meningkatkan kualitas pelayanan.' },
  ];
  return (
    <section className="section-y overflow-hidden" aria-labelledby="judul-mutu">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div className="relative pb-16 sm:pb-24">
          <div data-parallax data-mask className="aspect-[4/3.4] overflow-hidden rounded-[28px] sm:aspect-[4/3]">
            <img src={asset('assets/gallery/fasilitas-interior.webp')} alt="Interior fasilitas produksi LABINI" width={1200} height={675} loading="lazy" className="h-full w-full scale-[1.14] object-cover" />
          </div>
          <div data-mask className="absolute -bottom-0 right-0 aspect-[4/3] w-[52%] overflow-hidden rounded-[22px] border-[6px] border-white shadow-xl sm:-right-4">
            <img src={asset('assets/gallery/dokumentasi-kunjungan.webp')} alt="Kunjungan perusahaan di depan gedung pabrik LABINI" width={1200} height={675} loading="lazy" className="h-full w-full object-cover" />
          </div>
        </div>
        <div>
          <h2 id="judul-mutu" data-split className="h-section">Komitmen LABINI untuk Kualitas</h2>
          <blockquote data-reveal className="mt-6 border-l-4 border-aqua pl-5 text-lg font-semibold leading-relaxed text-labini sm:text-xl">
            {MUTU}
            <footer className="mt-2 text-sm font-medium text-slate2">Kebijakan mutu AMDK LABINI</footer>
          </blockquote>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {points.map((p) => (
              <li data-reveal key={p.t} className="py-4">
                <p className="font-bold">{p.t}</p>
                <p className="text-[15px] text-slate2">{p.d}</p>
              </li>
            ))}
          </ul>
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <Link to="/kualitas" className="btn btn-primary" data-magnetic>Lihat Kualitas dan Sertifikasi</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Video dan dokumentasi ---------- */
export function MediaSection() {
  const strip = GALLERY.filter((g) => ['interior', 'gedung', 'kunjungan', 'pertemuan', 'buka-bersama', 'company-visit'].includes(g.id));
  const [lb, setLb] = useState<number | null>(null);
  return (
    <section className="section-y bg-mist" aria-labelledby="judul-video">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <h2 id="judul-video" data-split className="h-section">Video dan Dokumentasi</h2>
            <p data-reveal className="lead mt-5 max-w-lg">Cuplikan video gedung pabrik dan visual Segarnya Pasti, ditambah dokumentasi foto fasilitas dan kegiatan LABINI.</p>
            <div data-reveal className="mt-7"><Link to="/galeri" className="btn btn-primary" data-magnetic>Buka Galeri Lengkap</Link></div>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {VIDEOS.map((v) => (
              <figure data-reveal key={v.id} className="overflow-hidden rounded-[22px] bg-navy">
                <video className="aspect-[9/16] w-full bg-navy object-cover" controls preload="metadata" playsInline poster={asset(v.poster)} aria-label={v.title}>
                  <source src={asset(v.src)} type="video/mp4" />
                  Peramban Anda tidak mendukung pemutar video.
                </video>
                <figcaption className="bg-white p-3.5 text-[13px] font-semibold leading-snug sm:text-sm">{v.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-14 lg:mt-20" data-hstrip>
        <div className="hstrip-scroll overflow-x-auto overscroll-x-contain scroll-smooth px-5 pb-2 lg:overflow-hidden lg:px-10" style={{ scrollSnapType: 'x proximity' }}>
          <div data-hstrip-track className="flex w-max gap-4 lg:gap-6">
            {strip.map((g) => {
              const idx = strip.indexOf(g);
              return (
                <button key={g.id} type="button" onClick={() => setLb(idx)} aria-label={`Perbesar: ${g.caption}`} className="group relative h-60 shrink-0 overflow-hidden rounded-[22px] sm:h-72 lg:h-80" style={{ aspectRatio: `${Math.min(g.w / g.h, 1.78)}`, scrollSnapAlign: 'start' }}>
                  <img src={asset(g.thumb)} alt={g.caption} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <Lightbox images={strip.map((g) => ({ src: g.src, alt: g.caption }))} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </section>
  );
}

/* ---------- Sertifikat ---------- */
export function CertGrid({ detailed = false }: { detailed?: boolean }) {
  const [lb, setLb] = useState<number | null>(null);
  const withImg = CERTS.filter((c) => c.image);
  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CERTS.map((c) => (
          <li data-reveal key={c.id} className="flex gap-4 rounded-[22px] border border-line bg-white p-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-aqua-100 text-labini"><FileText size={22} /></span>
            <div className="min-w-0">
              <h3 className="font-bold leading-snug">{c.title}</h3>
              {c.image ? (
                <button type="button" className="mt-2 text-sm font-semibold text-labini underline underline-offset-4" onClick={() => setLb(withImg.indexOf(c))}>Lihat dokumen</button>
              ) : (
                <p className="mt-1.5 text-sm leading-snug text-slate2">Dokumen asli belum tersedia pada arsip. <span className="font-semibold text-labini">{c.note}.</span></p>
              )}
            </div>
          </li>
        ))}
      </ul>
      {detailed && (
        <p className="mt-5 text-sm text-slate2">Daftar di atas mengikuti judul dokumen pada halaman Sertifikat di website lama. Foto dokumen dapat ditambahkan pada data <code>CERTS</code> (berkas <code>src/data/content.ts</code>) dan otomatis tampil dengan fitur perbesar.</p>
      )}
      <Lightbox images={withImg.map((c) => ({ src: c.image!, alt: c.title }))} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </>
  );
}

export function CertPreview() {
  return (
    <section className="section-y" aria-labelledby="judul-sert">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <h2 id="judul-sert" data-split className="h-section max-w-2xl">Sertifikasi dan Dokumentasi Kualitas</h2>
          <p data-reveal className="lead max-w-md">Daftar dokumen legalitas LABINI sesuai arsip website. Dokumen asli akan ditampilkan setelah dikonfirmasi pihak LABINI.</p>
        </div>
        <div className="mt-10"><CertGrid /></div>
        <div data-reveal className="mt-8"><Link to="/kualitas" className="btn btn-ghost" data-magnetic>Selengkapnya</Link></div>
      </div>
    </section>
  );
}

/* ---------- Artikel ---------- */
export function ArticleCard({ a, large = false }: { a: Article; large?: boolean }) {
  return (
    <article data-reveal className={`group overflow-hidden rounded-[24px] border border-line bg-white ${large ? 'lg:col-span-2 lg:grid lg:grid-cols-2' : ''}`}>
      <Link to={`/artikel/${a.slug}`} className="block overflow-hidden bg-mist" tabIndex={-1} aria-hidden="true">
        <img src={asset(a.image)} alt="" width={1000} height={700} loading="lazy" className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${large ? 'h-full min-h-[260px]' : 'aspect-[4/3]'}`} />
      </Link>
      <div className="p-6">
        <p className="text-sm font-semibold text-labini">{a.category}{a.date ? ` · ${a.date}` : ''}</p>
        <h3 className="mt-2 text-xl font-extrabold leading-snug tracking-tight"><Link to={`/artikel/${a.slug}`} className="hover:text-labini">{a.title}</Link></h3>
        <p className="mt-2 text-[15px] leading-relaxed text-slate2">{a.excerpt}</p>
        <Link to={`/artikel/${a.slug}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-labini">Baca selengkapnya <ArrowUpRight size={16} /></Link>
      </div>
    </article>
  );
}

export function ArticlePreview() {
  return (
    <section className="section-y bg-fog" aria-labelledby="judul-artikel">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <h2 id="judul-artikel" data-split className="h-section">Artikel dan Informasi</h2>
          <Link to="/artikel" className="btn btn-ghost self-start lg:self-auto">Semua Artikel</Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.slice(0, 3).map((a) => <ArticleCard key={a.slug} a={a} />)}
        </div>
      </div>
    </section>
  );
}

/* ---------- Kontak ---------- */
export function ContactDetails() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {[ADDRESSES.factory, ADDRESSES.warehouse].map((ad) => (
        <div data-reveal key={ad.label} className="overflow-hidden rounded-[24px] border border-line bg-white">
          <div className="aspect-[16/10] w-full bg-mist">
            <iframe title={`Peta ${ad.label}`} src={ad.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full border-0" />
          </div>
          <div className="p-6">
            <h3 className="flex items-center gap-2 text-lg font-extrabold"><MapPin size={20} className="text-labini" />{ad.label}</h3>
            <address className="mt-2 not-italic leading-relaxed text-slate2">{ad.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
            <a href={ad.mapsLink} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-4 !min-h-[44px] !text-sm">Buka di Google Maps <ArrowUpRight size={16} /></a>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ContactChannels() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {CONTACTS.map((c) => (
        <div data-reveal key={c.id} className="rounded-[22px] border border-line bg-white p-5">
          <p className="text-sm font-semibold text-slate2">{c.label}</p>
          <p className="mt-1 text-lg font-extrabold tracking-tight">{c.display}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={waLink(c.wa)} target="_blank" rel="noopener noreferrer" className="btn btn-primary !min-h-[44px] !px-4 !text-sm"><MessageCircle size={16} /> WhatsApp</a>
            <a href={`tel:${c.tel}`} className="btn btn-ghost !min-h-[44px] !px-4 !text-sm"><Phone size={16} /> Telepon</a>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ContactCTA() {
  return (
    <section className="section-y" aria-labelledby="judul-kontak">
      <div className="container-x">
        <div className="overflow-hidden rounded-[32px] bg-labini px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <h2 id="judul-kontak" data-split className="h-section">Hubungi Tim LABINI</h2>
              <p data-reveal className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">Tanyakan produk, kebutuhan pemesanan, atau informasi distribusi. Tim kami siap membantu lewat WhatsApp dan email.</p>
              <div data-reveal className="mt-7 flex flex-wrap gap-3">
                <a href={waLink(CONTACTS[1].wa)} target="_blank" rel="noopener noreferrer" className="btn btn-light" data-magnetic><MessageCircle size={18} /> Konsultasi via WhatsApp</a>
                <a href={SHOPEE} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-onblue" data-magnetic><ShoppingBag size={18} /> Belanja di Shopee</a>
              </div>
            </div>
            <ul data-reveal className="space-y-3 text-[15px]">
              <li className="flex gap-3"><MapPin size={20} className="mt-0.5 shrink-0 text-aqua" /><span>{ADDRESSES.factory.oneLine}</span></li>
              <li className="flex gap-3"><MapPin size={20} className="mt-0.5 shrink-0 text-aqua" /><span>{ADDRESSES.warehouse.oneLine}</span></li>
              <li className="flex gap-3"><Mail size={20} className="shrink-0 text-aqua" /><a className="break-all underline underline-offset-4" href={`mailto:${BRAND.email}`}>{BRAND.email}</a></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SocialList() {
  return (
    <ul className="flex flex-wrap gap-3">
      {SOCIALS.map((s) => (
        <li key={s.label}>
          <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-line bg-white px-4 text-sm font-semibold hover:border-labini hover:text-labini">
            <BrandIcon name={s.id} className="h-4 w-4" /> {s.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Header halaman dalam ---------- */
export function PageHero({ title, intro, crumb, image }: { title: string; intro?: string; crumb: string; image?: string }) {
  return (
    <section className="relative overflow-hidden bg-mist pt-32 sm:pt-40">
      <div className="container-x pb-12 sm:pb-16">
        <nav aria-label="Jejak halaman" className="text-sm text-slate2"><Link to="/" className="hover:text-labini">Beranda</Link> <span aria-hidden="true">/</span> <span className="font-semibold text-ink">{crumb}</span></nav>
        <div className="mt-5 grid items-end gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h1 data-split="load" className="h-display max-w-3xl">{title}</h1>
            {intro && <p data-reveal className="lead mt-5 max-w-2xl">{intro}</p>}
          </div>
          {image && (
            <div data-mask className="hidden aspect-[16/10] overflow-hidden rounded-[24px] lg:block">
              <img src={asset(image)} alt="" width={1200} height={675} className="h-full w-full object-cover" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export { MISI };
