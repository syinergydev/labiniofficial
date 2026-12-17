import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MessageCircle, ShoppingBag } from 'lucide-react';
import { getProduct, PRODUCTS } from '../data/products';
import { MAIN_WA, SHOPEE, waLink } from '../data/site';
import { asset } from '../utils/url';
import NotFound from './NotFound';

export default function ProductDetail() {
  const { slug } = useParams();
  const p = getProduct(slug);
  if (!p) return <NotFound />;
  const related = PRODUCTS.filter((x) => x.slug !== p.slug);
  const msg = `Halo LABINI, saya tertarik dengan ${p.name} ${p.size}. Bisa dibantu informasi pemesanannya?`;
  return (
    <>
      <section className="bg-mist pt-28 sm:pt-36">
        <div className="container-x pb-14 sm:pb-20">
          <Link to="/produk" className="inline-flex items-center gap-2 text-sm font-semibold text-labini"><ArrowLeft size={16} /> Semua produk</Link>
          <div className="mt-6 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div data-mask className="mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[28px] bg-white lg:max-w-none">
              <img src={asset(p.image)} alt={`Foto produk ${p.name} ${p.size}`} width={900} height={1107} className="h-full w-full object-cover" />
            </div>
            <div>
              <p className="tag">{p.type} · {p.size}</p>
              <h1 data-split="load" className="h-display mt-3">{p.name}</h1>
              <p data-reveal className="mt-4 text-xl font-semibold text-labini">{p.size}</p>
              <div data-reveal className="prose-lab mt-6">{p.description.map((d) => <p key={d}>{d}</p>)}</div>
              <dl data-reveal className="mt-4 grid gap-4 rounded-[20px] bg-white p-5 sm:grid-cols-2">
                <div><dt className="text-sm font-semibold text-slate2">Ukuran</dt><dd className="font-bold">{p.size}</dd></div>
                <div><dt className="text-sm font-semibold text-slate2">Isi per dus</dt><dd className="font-bold">{p.perCarton}</dd></div>
              </dl>
              <div data-reveal className="mt-7 flex flex-wrap gap-3">
                <a href={waLink(MAIN_WA.wa, msg)} target="_blank" rel="noopener noreferrer" className="btn btn-primary" data-magnetic><MessageCircle size={18} /> Pesan via WhatsApp</a>
                <a href={SHOPEE} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" data-magnetic><ShoppingBag size={18} /> Beli di Shopee</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <h2 data-split className="h-section">Kegunaan</h2>
          <ul className="grid gap-3 sm:grid-cols-3">
            {p.uses.map((u) => <li data-reveal key={u} className="rounded-[20px] bg-aqua-100 p-5 font-bold text-labini-800">{u}</li>)}
          </ul>
        </div>
      </section>

      <section className="section-y bg-fog">
        <div className="container-x">
          <h2 data-split className="h-section">Produk terkait</h2>
          <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {related.map((r) => (
              <li data-reveal key={r.slug}>
                <Link to={`/produk/${r.slug}`} className="group block overflow-hidden rounded-[22px] border border-line bg-white">
                  <img src={asset(r.thumb)} alt={`${r.name} ${r.size}`} width={480} height={590} loading="lazy" className="aspect-[4/4.2] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="p-4"><p className="font-extrabold">{r.name}</p><p className="text-sm text-slate2">{r.size}</p></div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
