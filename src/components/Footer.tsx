import { Link } from 'react-router-dom';
import { BrandIcon } from './Icons';
import { ADDRESSES, BRAND, CONTACTS, NAV, SOCIALS, waLink } from '../data/site';
import { PRODUCTS } from '../data/products';
import { asset } from '../utils/url';

export default function Footer() {
  return (
    <footer className="bg-labini-800 text-white" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-10">
        <div>
          <img src={asset('assets/brand/logo-labini-putih.png')} alt="LABINI" width={150} height={52} className="h-11 w-auto" loading="lazy" />
          <p className="mt-5 text-lg font-bold">Segarnya Pasti</p>
          <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/75">
            LABINI memproduksi air minum dalam kemasan dari Sampang, Jawa Timur, dalam lima varian: gelas, botol, dan galon.
          </p>
        </div>

        <nav aria-label="Navigasi footer">
          <h2 className="text-sm font-bold text-aqua">Navigasi</h2>
          <ul className="mt-4 space-y-3 text-[15px] text-white/85">
            {NAV.map((n) => (
              <li key={n.to}><Link className="hover:text-white hover:underline" to={n.to}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Daftar produk">
          <h2 className="text-sm font-bold text-aqua">Produk</h2>
          <ul className="mt-4 space-y-3 text-[15px] text-white/85">
            {PRODUCTS.map((p) => (
              <li key={p.slug}><Link className="hover:text-white hover:underline" to={`/produk/${p.slug}`}>{p.name} {p.size}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold text-aqua">Kontak</h2>
          <ul className="mt-4 space-y-3 text-[15px] text-white/85">
            {CONTACTS.map((c) => (
              <li key={c.id}>
                <a className="hover:text-white hover:underline" href={waLink(c.wa)} target="_blank" rel="noopener noreferrer">
                  {c.label}: {c.display}
                </a>
              </li>
            ))}
            <li><a className="break-all hover:text-white hover:underline" href={`mailto:${BRAND.email}`}>{BRAND.email}</a></li>
            <li className="leading-relaxed text-white/65">{ADDRESSES.factory.oneLine}</li>
          </ul>
          <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Media sosial LABINI">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-aqua hover:text-navy"
                >
                  <BrandIcon name={s.id} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container-x flex flex-col gap-2 py-6 text-[13px] text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 LABINI. All Rights Reserved.</p>
          <p className="max-w-xl sm:text-right">
            Halaman ini adalah konsep website demo yang dibuat oleh SynergyDev, bukan website resmi LABINI yang sudah dipublikasikan.
          </p>
        </div>
      </div>
    </footer>
  );
}
