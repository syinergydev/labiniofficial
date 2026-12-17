import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import seo from '../data/seo.json';
import { SITE_URL } from '../data/site';

const meta = (sel: string, attr: string, key: string, value: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(sel);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
};

export default function Seo({ override }: { override?: { title: string; description: string } }) {
  const { pathname } = useLocation();
  useEffect(() => {
    const key = pathname.replace(/\/$/, '') || '/';
    const data = override ?? (seo as Record<string, { title: string; description: string }>)[key] ?? {
      title: 'Halaman tidak ditemukan | LABINI',
      description: 'Halaman yang Anda cari tidak ditemukan.',
    };
    document.title = data.title;
    meta('meta[name="description"]', 'name', 'description', data.description);
    meta('meta[property="og:title"]', 'property', 'og:title', data.title);
    meta('meta[property="og:description"]', 'property', 'og:description', data.description);
    const url = SITE_URL.replace(/\/$/, '') + key;
    meta('meta[property="og:url"]', 'property', 'og:url', url);
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = url;
  }, [pathname, override]);
  return null;
}
