import { Link } from 'react-router-dom';
import { ArrowUpRight, Factory, Droplets, MapPin, Building2 } from 'lucide-react';
import { ADDRESSES, BRAND } from '../data/site';

export default function VideoProfile() {
  const facts = [
    { icon: Building2, k: 'Produsen', v: `${BRAND.producer} (nama pada dokumen izin LABINI)` },
    { icon: Droplets, k: 'Produk', v: 'Air minum dalam kemasan: gelas, botol, dan galon' },
    { icon: Factory, k: 'Pabrik', v: 'Kecamatan Sokobanah, Kabupaten Sampang, Jawa Timur' },
    { icon: MapPin, k: 'Distribusi', v: 'Gudang di Tambak Wedi, Surabaya' },
  ];
  return (
    <section className="section-y bg-mist" aria-labelledby="judul-profil">
      <div className="container-x">
        <h2 id="judul-profil" data-split className="h-section max-w-3xl">Mengenal Lebih Dekat LABINI</h2>
        <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-2 lg:items-stretch lg:gap-8">
          <div data-reveal className="flex flex-col justify-center">
            <div className="overflow-hidden rounded-[24px] bg-navy shadow-[0_30px_60px_-30px_rgba(10,27,77,.5)]">
              <div className="relative aspect-video w-full">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${BRAND.youtubeProfileId}?rel=0`}
                  title="Video company profile LABINI"
                  loading="lazy"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
            <p className="mt-3 text-sm text-slate2">Video company profile LABINI. Putar langsung di halaman ini.</p>
          </div>

          <div data-reveal className="flex flex-col justify-center rounded-[24px] bg-white p-7 sm:p-10">
            <h3 className="h-card !text-2xl sm:!text-3xl">Lebih Dekat dengan LABINI</h3>
            <p className="mt-4 text-base leading-relaxed text-slate2">
              LABINI adalah merek air minum dalam kemasan dengan slogan <strong className="text-labini">Segarnya Pasti</strong>. Produknya tersedia dalam lima ukuran, dari gelas 220 ml hingga galon 19 liter.
            </p>
            <dl className="mt-6 divide-y divide-line">
              {facts.map(({ icon: Icon, k, v }) => (
                <div key={k} className="flex gap-4 py-3.5">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-aqua-100 text-labini"><Icon size={18} /></span>
                  <div>
                    <dt className="text-sm font-bold text-ink">{k}</dt>
                    <dd className="text-[15px] leading-snug text-slate2">{v}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-xs text-slate2/80">Alamat lengkap: {ADDRESSES.factory.oneLine}.</p>
            <div className="mt-6">
              <Link to="/tentang-kami" className="btn btn-primary" data-magnetic>
                Selengkapnya Tentang Kami <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
