import { PageHero, ArticleCard, ContactCTA } from '../components/Sections';
import { ARTICLES } from '../data/content';

export default function Articles() {
  return (
    <>
      <PageHero crumb="Artikel" title="Artikel dan Informasi" intro="Informasi LABINI, edukasi air minum, dokumentasi perusahaan, dan informasi produk." />
      <section className="section-y">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.map((a, i) => <ArticleCard key={a.slug} a={a} large={i === 0} />)}
          </div>
          <p data-reveal className="mt-8 text-sm text-slate2">Artikel disusun dari materi yang tersedia pada arsip LABINI. Halaman blog pada website lama tidak berisi artikel.</p>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
