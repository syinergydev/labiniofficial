import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';
import { NAV, MAIN_WA, waLink } from '../data/site';
import { asset } from '../utils/url';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Animasi buka/tutup menu mobile
  useEffect(() => {
    const p = panel.current;
    if (!p) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      gsap.set(p, { display: 'flex' });
      gsap.fromTo(p, { clipPath: 'circle(0% at calc(100% - 36px) 36px)' }, { clipPath: 'circle(150% at calc(100% - 36px) 36px)', duration: reduce ? 0 : 0.7, ease: 'power3.inOut' });
      gsap.fromTo(p.querySelectorAll('[data-m]'), { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: reduce ? 0 : 0.6, stagger: 0.06, delay: reduce ? 0 : 0.25, ease: 'power3.out' });
    } else {
      gsap.to(p, { autoAlpha: 0, duration: reduce ? 0 : 0.25, onComplete: () => { gsap.set(p, { display: 'none', clearProps: 'visibility,opacity' }); } });
    }
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  const link = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3.5 py-2 text-[14.5px] font-semibold transition-colors ${isActive ? 'bg-aqua-100 text-labini' : 'text-ink/80 hover:text-labini'}`;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50" style={{ paddingTop: 'calc(env(safe-area-inset-top, 0px) + 12px)' }}>
        <div className="container-x">
          <div
            className={`flex items-center justify-between gap-4 rounded-full border px-4 py-2 pl-5 transition-all duration-300 ${
              solid ? 'border-line bg-white/92 shadow-[0_8px_30px_-12px_rgba(15,31,61,.25)] backdrop-blur-md' : 'border-white/60 bg-white/85 backdrop-blur-md'
            }`}
          >
            <Link to="/" aria-label="LABINI, ke beranda" className="flex shrink-0 items-center">
              <img src={asset('assets/brand/logo-labini.png')} alt="LABINI" width={104} height={36} className="h-8 w-auto sm:h-9" />
            </Link>
            <nav aria-label="Navigasi utama" className="hidden items-center gap-0.5 lg:flex">
              {NAV.map((n) => (
                <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>
                  {n.label}
                </NavLink>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <a href={waLink(MAIN_WA.wa)} target="_blank" rel="noopener noreferrer" className="btn btn-primary hidden !min-h-[44px] !px-5 sm:inline-flex" data-magnetic>
                Hubungi Kami
              </a>
              <button
                type="button"
                className="grid h-11 w-11 place-items-center rounded-full bg-labini text-white lg:hidden"
                aria-label={open ? 'Tutup menu' : 'Buka menu'}
                aria-expanded={open}
                aria-controls="menu-mobile"
                onClick={() => setOpen((v) => !v)}
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        id="menu-mobile"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Menu navigasi"
        className="fixed inset-0 z-40 hidden flex-col justify-between overflow-y-auto bg-labini-800 px-6 pb-8 text-white lg:!hidden"
        style={{ paddingTop: 'calc(env(safe-area-inset-top, 0px) + 96px)' }}
      >
        <nav aria-label="Menu mobile" className="flex flex-col">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} data-m className="border-b border-white/15 py-4 text-3xl font-extrabold tracking-tight">
              {n.label}
            </Link>
          ))}
        </nav>
        <div data-m className="mt-8">
          <a href={waLink(MAIN_WA.wa)} target="_blank" rel="noopener noreferrer" className="btn btn-aqua w-full">
            Hubungi Kami lewat WhatsApp
          </a>
          <p className="mt-4 text-sm text-white/70">SEGARNYA PASTI</p>
        </div>
      </div>
    </>
  );
}
