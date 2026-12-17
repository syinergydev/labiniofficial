// Dijalankan otomatis setelah `vite build`:
//  - membuat salinan index.html per rute dengan title/description/canonical yang benar (SEO + deep link statis)
//  - membuat 404.html (fallback GitHub Pages), sitemap.xml, dan robots.txt
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const seo = JSON.parse(fs.readFileSync('src/data/seo.json', 'utf8'));
const site = (process.env.VITE_SITE_URL || 'https://demo.example.com').replace(/\/$/, '');
const base = (process.env.VITE_BASE || '/').replace(/\/?$/, '/');
const indexable = process.env.VITE_INDEXABLE === 'true';
const tpl = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const robotsMeta = indexable ? 'index, follow' : 'noindex, nofollow';
const render = (route, d) => {
  const url = site + (route === '/' ? '' : route);
  let h = tpl
    .replace(/<title>.*?<\/title>/s, `<title>${esc(d.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(d.description)}" />`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(d.title)}" />`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(d.description)}" />`)
    .replace(/<meta name="robots"[^>]*>/, `<meta name="robots" content="${robotsMeta}" />`);
  const extra = `\n    <link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />`;
  const pre = route === '/' ? `\n    <link rel="preload" as="image" href="${base}assets/hero/gedung-1600.webp" imagesrcset="${base}assets/hero/gedung-900.webp 900w, ${base}assets/hero/gedung-1600.webp 1600w" imagesizes="(min-width:1480px) 1480px, 100vw" />` : '';
  h = h.replace('</head>', `${extra}${pre}\n  </head>`);
  return h;
};

for (const [route, d] of Object.entries(seo)) {
  const html = render(route, d);
  if (route === '/') fs.writeFileSync(path.join(dist, 'index.html'), html);
  else {
    const dir = path.join(dist, route);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), html);
  }
}
fs.writeFileSync(path.join(dist, '404.html'), render('/404', { title: 'Halaman tidak ditemukan | LABINI', description: 'Halaman yang Anda cari tidak ditemukan.' }));

const urls = Object.keys(seo).map((r) => `  <url><loc>${site}${r === '/' ? '' : r}</loc></url>`).join('\n');
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  indexable
    ? `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`
    : `# Konsep website demo: tidak untuk diindeks mesin pencari.\nUser-agent: *\nDisallow: /\n\nSitemap: ${site}/sitemap.xml\n`,
);
console.log(`postbuild: ${Object.keys(seo).length} rute, base=${base}, indexable=${indexable}`);
