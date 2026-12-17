import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { asset } from '../utils/url';

const SLIDES = [
  { key: 'gedung', alt: 'Gedung pabrik LABINI dengan logo di bagian depan', pos: '58% 50%' },
  { key: 'interior', alt: 'Interior fasilitas produksi LABINI dengan mesin pengisian', pos: '50% 50%' },
  { key: 'kunjungan', alt: 'Kunjungan perusahaan di depan gedung pabrik LABINI', pos: '50% 55%' },
];
const INTERVAL = 5.8;

export default function Hero() {
  const wrap = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLDivElement | null)[]>([]);
  const fills = useRef<(HTMLSpanElement | null)[]>([]);
  const cur = useRef(0);
  const prog = useRef<gsap.core.Tween | null>(null);
  const hold = useRef({ user: false, hover: false });
  const reduce = useRef(typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [active, setActive] = useState(0);
  const [userPaused, setUserPaused] = useState(reduce.current);

  const sync = () => prog.current?.paused(hold.current.user || hold.current.hover || document.hidden);

  const startProgress = useCallback((i: number, goNext: () => void) => {
    prog.current?.kill();
    fills.current.forEach((f) => f && gsap.set(f, { scaleX: 0 }));
    const f = fills.current[i];
    if (!f) return;
    prog.current = gsap.to(f, { scaleX: 1, duration: INTERVAL, ease: 'none', onComplete: goNext });
    sync();
  }, []);

  const goTo = useCallback(
    (n: number) => {
      const from = cur.current;
      const to = (n + SLIDES.length) % SLIDES.length;
      if (to === from) { startProgress(to, () => goTo(to + 1)); return; }
      const a = slides.current[from];
      const b = slides.current[to];
      if (!a || !b) return;
      const imgB = b.querySelector('img');
      const imgA = a.querySelector('img');
      gsap.set(b, { autoAlpha: 1, zIndex: 2 });
      gsap.set(a, { zIndex: 1 });
      if (reduce.current) {
        gsap.set(a, { autoAlpha: 0 });
      } else {
        gsap.fromTo(b, { opacity: 0 }, { opacity: 1, duration: 1.5, ease: 'power2.inOut' });
        gsap.fromTo(imgB, { scale: 1.12 }, { scale: 1, duration: 9, ease: 'none' });
        gsap.to(a, { duration: 0.01, delay: 1.5, autoAlpha: 0, onComplete: () => { if (imgA) gsap.killTweensOf(imgA); } });
      }
      cur.current = to;
      setActive(to);
      startProgress(to, () => goTo(to + 1));
    },
    [startProgress],
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      const first = slides.current[0];
      slides.current.forEach((s, i) => s && gsap.set(s, { autoAlpha: i === 0 ? 1 : 0, zIndex: i === 0 ? 2 : 0 }));
      if (first && !reduce.current) {
        gsap.fromTo(wrap.current, { clipPath: 'inset(6% 4% 6% 4% round 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.4, ease: 'power3.out' });
        gsap.fromTo(first.querySelector('img'), { scale: 1.2 }, { scale: 1, duration: 9, ease: 'power2.out' });
        gsap.from('[data-hero-in]', { y: 26, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, delay: 0.7 });
      }
      startProgress(0, () => goTo(1));
      if (reduce.current) prog.current?.pause();
    }, wrap);
    const vis = () => sync();
    document.addEventListener('visibilitychange', vis);
    return () => { ctx.revert(); prog.current?.kill(); document.removeEventListener('visibilitychange', vis); };
  }, [goTo, startProgress]);

  const toggle = () => {
    hold.current.user = !hold.current.user;
    setUserPaused(hold.current.user);
    sync();
  };
  const manual = (n: number) => goTo(n);

  return (
    <section aria-roledescription="carousel" aria-label="Foto fasilitas LABINI" className="px-3 pb-0 pt-[88px] sm:px-5 lg:px-8 lg:pt-[96px]">
      <div
        ref={wrap}
        className="relative mx-auto h-[calc(100svh-100px)] min-h-[520px] max-h-[760px] w-full max-w-[1480px] overflow-hidden rounded-[28px] bg-labini-800 sm:max-h-[820px] lg:aspect-video lg:h-auto lg:max-h-none lg:min-h-0 lg:rounded-[36px]"
        onMouseEnter={() => { hold.current.hover = true; sync(); }}
        onMouseLeave={() => { hold.current.hover = false; sync(); }}
        onFocus={() => { hold.current.hover = true; sync(); }}
        onBlur={() => { hold.current.hover = false; sync(); }}
      >
        {SLIDES.map((s, i) => (
          <div key={s.key} ref={(el) => { slides.current[i] = el; }} className="absolute inset-0" role="group" aria-roledescription="slide" aria-label={`${i + 1} dari ${SLIDES.length}`} aria-hidden={active !== i}>
            <img
              src={asset(`assets/hero/${s.key}-1600.webp`)}
              srcSet={`${asset(`assets/hero/${s.key}-900.webp`)} 900w, ${asset(`assets/hero/${s.key}-1600.webp`)} 1600w`}
              sizes="(min-width:1480px) 1480px, 100vw"
              alt={s.alt}
              width={1600}
              height={900}
              className="h-full w-full object-cover will-change-transform"
              style={{ objectPosition: s.pos }}
              decoding="async"
              {...(i === 0 ? { fetchPriority: 'high' as const } : {})}
            />
          </div>
        ))}

        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-navy/85 via-labini-800/35 to-labini-800/10 lg:bg-gradient-to-r lg:from-navy/85 lg:via-labini-800/45 lg:to-transparent" />

        <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 pb-24 sm:p-10 sm:pb-28 lg:justify-center lg:p-16 lg:pb-16">
          <div className="max-w-[40rem] text-white">
            <p data-hero-in className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-[13px] font-bold tracking-wide backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-aqua" /> SEGARNYA PASTI
            </p>
            <h1 data-split="load" data-delay="0.6" className="mt-5 text-[clamp(1.7rem,4.3vw,3.7rem)] font-extrabold leading-[1.07] tracking-tight">
              Air Mineral Berkualitas, Kesegaran untuk Setiap Momen.
            </h1>
            <p data-hero-in className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/90 sm:text-lg">
              LABINI menghadirkan air minum dalam kemasan untuk menemani kebutuhan keluarga, aktivitas, dan berbagai kebutuhan sehari-hari.
            </p>
            <div data-hero-in className="mt-7 flex flex-wrap gap-3">
              <Link to="/tentang-kami" className="btn btn-light" data-magnetic>Kenali LABINI</Link>
              <Link to="/produk" className="btn btn-ghost-onblue" data-magnetic>Jelajahi Produk</Link>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 p-5 sm:p-8">
          <div className="flex flex-1 items-center gap-2 sm:max-w-xs" role="tablist" aria-label="Pilih slide">
            {SLIDES.map((s, i) => (
              <button key={s.key} type="button" role="tab" aria-selected={active === i} aria-label={`Slide ${i + 1}`} onClick={() => manual(i)} className="group flex h-6 flex-1 items-center">
                <span className="relative block h-[3px] w-full overflow-hidden rounded-full bg-white/35">
                  <span ref={(el) => { fills.current[i] = el; }} className="absolute inset-0 origin-left rounded-full bg-white" style={{ transform: 'scaleX(0)' }} />
                  {active !== i && <span className="absolute inset-0 rounded-full bg-white/0 group-hover:bg-white/40" />}
                </span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" aria-label={userPaused ? 'Putar slideshow' : 'Jeda slideshow'} onClick={toggle} className="grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/30">
              {userPaused ? <Play size={18} /> : <Pause size={18} />}
            </button>
            <button type="button" aria-label="Slide sebelumnya" onClick={() => manual(cur.current - 1)} className="grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/30"><ChevronLeft size={20} /></button>
            <button type="button" aria-label="Slide berikutnya" onClick={() => manual(cur.current + 1)} className="grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/30"><ChevronRight size={20} /></button>
          </div>
        </div>
        <p className="sr-only" aria-live="polite">Slide {active + 1} dari {SLIDES.length}</p>
      </div>
    </section>
  );
}
