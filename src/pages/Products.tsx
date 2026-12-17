import { PageHero, ContactCTA } from '../components/Sections';
import { ProductGrid } from '../components/ProductShowcase';
import { PRODUCTS } from '../data/products';
import { TBC } from '../data/site';

export default function Products() {
  return (
    <>
      <PageHero crumb="Produk" title="Pilihan Produk LABINI" intro="Lima varian kemasan untuk kebutuhan yang berbeda: dari gelas 220 ml sampai galon 19 liter." />
      <section className="section-y">
        <div className="container-x">
          <ProductGrid />
        </div>
      </section>
      <section className="pb-16 sm:pb-24">
        <div className="container-x">
          <h2 data-split className="h-section">Perbandingan ukuran</h2>
          <div data-reveal className="mt-8 overflow-x-auto rounded-[22px] border border-line">
            <table className="w-full min-w-[560px] text-left text-[15px]">
              <caption className="sr-only">Perbandingan varian produk LABINI</caption>
              <thead className="bg-mist text-sm"><tr><th className="p-4 font-bold">Produk</th><th className="p-4 font-bold">Kemasan</th><th className="p-4 font-bold">Ukuran</th><th className="p-4 font-bold">Isi per dus</th></tr></thead>
              <tbody className="divide-y divide-line">
                {PRODUCTS.map((p) => (
                  <tr key={p.slug}><th scope="row" className="p-4 font-bold">{p.name}</th><td className="p-4">{p.type}</td><td className="p-4">{p.size}</td><td className="p-4 text-slate2">{p.perCarton === TBC ? 'Perlu konfirmasi' : p.perCarton}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
