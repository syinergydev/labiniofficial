import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ARTICLES, getArticle } from '../data/content';
import { asset } from '../utils/url';
import { ArticleCard } from '../components/Sections';
import NotFound from './NotFound';

export default function ArticleDetail() {
  const { slug } = useParams();
  const a = getArticle(slug);
  if (!a) return <NotFound />;
  const more = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 3);
  return (
    <>
      <article className="pt-28 sm:pt-36">
        <div className="container-x">
          <Link to="/artikel" className="inline-flex items-center gap-2 text-sm font-semibold text-labini"><ArrowLeft size={16} /> Semua artikel</Link>
          <header className="mx-auto mt-6 max-w-3xl">
            <p className="text-sm font-semibold text-labini">{a.category}{a.date ? ` · ${a.date}` : ''}</p>
            <h1 data-split="load" className="h-display mt-3 !text-[clamp(1.9rem,4.4vw,3.3rem)]">{a.title}</h1>
          </header>
          <figure data-mask className="mx-auto mt-8 max-w-3xl overflow-hidden rounded-[26px] bg-mist">
            <img src={asset(a.image)} alt={a.imageAlt} width={1000} height={800} className="max-h-[70svh] w-full object-contain" />
          </figure>
          <div data-reveal className="prose-lab mx-auto mt-10 max-w-2xl">
            {a.body.map((p) => <p key={p}>{p}</p>)}
            {a.list && <ol className="mb-4 list-decimal space-y-2 pl-6 text-base text-slate2">{a.list.map((l) => <li key={l}>{l}</li>)}</ol>}
          </div>
        </div>
      </article>
      <section className="section-y bg-fog mt-16">
        <div className="container-x">
          <h2 data-split className="h-section">Artikel lainnya</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{more.map((m) => <ArticleCard key={m.slug} a={m} />)}</div>
        </div>
      </section>
    </>
  );
}
