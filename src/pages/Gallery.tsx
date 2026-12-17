import { useMemo, useState } from 'react';
import { PageHero, ContactCTA } from '../components/Sections';
import Lightbox from '../components/Lightbox';
import { GALLERY, GalleryCategory, VIDEOS } from '../data/content';
import { asset } from '../utils/url';

const TABS: ('Semua' | GalleryCategory)[] = ['Semua', 'Fasilitas pabrik', 'Dokumentasi perusahaan', 'Kegiatan', 'Produk', 'Video'];

export default function Gallery() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Semua');
  const [lb, setLb] = useState<number | null>(null);
  const items = useMemo(() => (tab === 'Semua' ? GALLERY : tab === 'Video' ? [] : GALLERY.filter((g) => g.category === tab)), [tab]);
  const showVideos = tab === 'Semua' || tab === 'Video';
  return (
    <>
      <PageHero crumb="Galeri" title="Galeri LABINI" intro="Foto fasilitas pabrik, dokumentasi perusahaan, kegiatan, produk, dan video." />
      <section className="section-y">
        <div className="container-x">
          <div role="tablist" aria-label="Kategori galeri" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0 hstrip-scroll">
            {TABS.map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} type="button" className={`btn !min-h-[44px] shrink-0 !px-5 !text-sm ${tab === t ? 'btn-primary' : 'btn-ghost'}`}>{t}</button>
            ))}
          </div>

          {items.length > 0 && (
            <div className="masonry mt-8">
              {items.map((g, i) => (
                <button key={g.id} type="button" onClick={() => setLb(i)} aria-label={`Perbesar: ${g.caption}`} className="group relative block w-full overflow-hidden rounded-[20px] bg-mist text-left">
                  <img src={asset(g.thumb)} alt={g.caption} width={g.w} height={g.h} loading="lazy" className="w-full transition-transform duration-700 group-hover:scale-[1.03]" style={{ aspectRatio: `${g.w}/${g.h}` }} />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/80 to-transparent p-4 pt-10 text-[13px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{g.caption}</span>
                </button>
              ))}
            </div>
          )}

          {showVideos && (
            <div className={items.length ? 'mt-16' : 'mt-8'}>
              <h2 className="h-card">Video</h2>
              <div className="mt-6 grid max-w-3xl grid-cols-2 gap-4 sm:gap-6">
                {VIDEOS.map((v) => (
                  <figure key={v.id} className="overflow-hidden rounded-[22px] bg-navy">
                    <video className="aspect-[9/16] w-full bg-navy object-cover" controls preload="metadata" playsInline poster={asset(v.poster)} aria-label={v.title}>
                      <source src={asset(v.src)} type="video/mp4" />
                    </video>
                    <figcaption className="bg-white p-4"><p className="font-bold">{v.title}</p><p className="mt-1 text-sm text-slate2">{v.desc}</p></figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}
        </div>
        <Lightbox images={items.map((g) => ({ src: g.src, alt: g.caption }))} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
      </section>
      <ContactCTA />
    </>
  );
}
