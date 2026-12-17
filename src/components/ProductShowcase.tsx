import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PRODUCTS, Product } from '../data/products';
import { asset } from '../utils/url';

const STYLES: Record<string, { card: string; text: string; sub: string; btn: string; wide: boolean }> = {
  'cup-220-ml': { card: 'bg-mist', text: 'text-ink', sub: 'text-slate2', btn: 'btn-primary', wide: false },
  'mini-330-ml': { card: 'bg-aqua-100', text: 'text-ink', sub: 'text-slate2', btn: 'btn-primary', wide: false },
  'medium-600-ml': { card: 'bg-labini', text: 'text-white', sub: 'text-white/80', btn: 'btn-light', wide: false },
  'family-1500-ml': { card: 'bg-white border border-line', text: 'text-ink', sub: 'text-slate2', btn: 'btn-primary', wide: true },
  'galon-19-liter': { card: 'bg-labini-800', text: 'text-white', sub: 'text-white/80', btn: 'btn-aqua', wide: true },
};

function Card({ p, variant = 'bento' }: { p: Product; variant?: 'bento' | 'plain' }) {
  const s = STYLES[p.slug];
  const wide = variant === 'bento' && s.wide;
  const span = variant === 'bento' ? (wide ? 'lg:col-span-3' : 'lg:col-span-2') : '';
  return (
    <article data-tilt data-reveal className={`group relative flex flex-row overflow-hidden rounded-[26px] sm:flex-col ${wide ? 'lg:flex-row' : ''} ${span} ${s.card}`} style={{ transformStyle: 'preserve-3d' }}>
      <Link to={`/produk/${p.slug}`} className={`block w-[38%] shrink-0 overflow-hidden sm:w-full ${wide ? 'lg:w-[46%]' : ''}`} aria-label={`${p.name} ${p.size}`} tabIndex={-1}>
        <div data-tilt-img className="aspect-[4/5] h-full w-full sm:h-auto">
          <img src={asset(p.thumb)} srcSet={`${asset(p.thumb)} 480w, ${asset(p.image)} 900w`} sizes="(min-width:1024px) 30vw, 45vw" alt={`Foto produk ${p.name} ${p.size}`} width={480} height={590} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
        </div>
      </Link>
      <div className={`flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6 ${wide ? 'lg:justify-center lg:p-9' : ''}`}>
        <div>
          <p className={`text-sm font-semibold ${s.sub}`}>{p.type} · {p.size}</p>
          <h3 className={`mt-1 text-xl font-extrabold tracking-tight sm:text-2xl ${s.text}`}>{p.name}</h3>
          <p className={`mt-2 text-[14.5px] leading-relaxed ${s.sub}`}>{p.tagline}</p>
        </div>
        <div>
          <Link to={`/produk/${p.slug}`} className={`btn ${s.btn} !min-h-[44px] !px-5 !text-sm`}>
            Lihat Detail <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
      {PRODUCTS.map((p) => (
        <Card key={p.slug} p={p} />
      ))}
    </div>
  );
}

export default function ProductShowcase() {
  return (
    <section className="section-y" aria-labelledby="judul-produk">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <h2 id="judul-produk" data-split className="h-section max-w-2xl">Pilihan Produk LABINI</h2>
          <p data-reveal className="lead max-w-md">Temukan varian kemasan LABINI yang sesuai dengan kebutuhan Anda.</p>
        </div>
        <div className="mt-10 lg:mt-14"><ProductGrid /></div>
        <div data-reveal className="mt-10 text-center">
          <Link to="/produk" className="btn btn-ghost" data-magnetic>Lihat Semua Produk</Link>
        </div>
      </div>
    </section>
  );
}
