import { RefObject, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Memecah teks menjadi kata-kata bertopeng agar bisa dianimasikan per kata. */
function splitWords(el: HTMLElement) {
  if (el.dataset.splitDone) return Array.from(el.querySelectorAll<HTMLElement>('.w > span'));
  const label = el.textContent ?? '';
  el.setAttribute('aria-label', label);
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((n) => {
      if (n.nodeType === 3) {
        const parts = (n.textContent ?? '').split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) frag.appendChild(document.createTextNode(' '));
          else {
            const w = document.createElement('span');
            w.className = 'w';
            w.setAttribute('aria-hidden', 'true');
            w.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.12em;margin-bottom:-.12em';
            const i = document.createElement('span');
            i.style.display = 'inline-block';
            i.textContent = p;
            w.appendChild(i);
            frag.appendChild(w);
          }
        });
        n.parentNode?.replaceChild(frag, n);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  walk(el);
  el.dataset.splitDone = '1';
  return Array.from(el.querySelectorAll<HTMLElement>('.w > span'));
}

/**
 * Seluruh animasi halaman: dideteksi lewat atribut data-*.
 * data-split, data-reveal, data-mask, data-parallax, data-magnetic, data-tilt, data-hstrip.
 */
export function usePageMotion(root: RefObject<HTMLElement>, dep: unknown) {
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia(el);

    mm.add(
      {
        reduce: '(prefers-reduced-motion: reduce)',
        desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        mobile: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
      },
      (ctx) => {
        const { reduce, desktop } = ctx.conditions as { reduce: boolean; desktop: boolean; mobile: boolean };
        if (reduce) return;
        const q = <T extends HTMLElement>(s: string) => gsap.utils.toArray<T>(s, el);

        // 1. Headline stagger per kata
        q('[data-split]').forEach((h) => {
          const words = splitWords(h);
          gsap.set(words, { yPercent: 115 });
          const play = () =>
            gsap.to(words, { yPercent: 0, duration: 0.9, ease: 'power4.out', stagger: 0.045, delay: Number(h.dataset.delay || 0) });
          if (h.dataset.split === 'load') play();
          else ScrollTrigger.create({ trigger: h, start: 'top 90%', once: true, onEnter: play });
        });

        // 2. Fade-up terkontrol (batch)
        const reveals = q('[data-reveal]');
        if (reveals.length) {
          gsap.set(reveals, { autoAlpha: 0, y: desktop ? 28 : 16 });
          ScrollTrigger.batch(reveals, {
            start: 'top 92%',
            once: true,
            interval: 0.1,
            onEnter: (b) => gsap.to(b, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.09, overwrite: true }),
          });
          // pengaman: tidak ada konten yang tertinggal tersembunyi
          gsap.delayedCall(6, () => reveals.forEach((r) => { if (gsap.getProperty(r, 'autoAlpha') === 0) gsap.to(r, { autoAlpha: 1, y: 0, duration: 0.4 }); }));
        }

        // 3. Image mask + scale reveal
        q('[data-mask]').forEach((m) => {
          const img = m.querySelector('img, video');
          gsap.set(m, { clipPath: 'inset(14% 8% 14% 8% round 24px)' });
          if (img) gsap.set(img, { scale: 1.18 });
          const tl = gsap.timeline({ scrollTrigger: { trigger: m, start: 'top 88%', once: true } });
          tl.to(m, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.1, ease: 'power3.out' }, 0);
          if (img) tl.to(img, { scale: 1, duration: 1.4, ease: 'power3.out' }, 0);
        });

        if (desktop) {
          // 4. Parallax ringan
          q('[data-parallax]').forEach((p) => {
            const img = p.querySelector('img');
            if (!img) return;
            gsap.fromTo(img, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: true } });
          });

          // 5. Tombol magnetik
          q('[data-magnetic]').forEach((b) => {
            const xTo = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'power3' });
            const yTo = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'power3' });
            const move = (e: PointerEvent) => {
              const r = b.getBoundingClientRect();
              xTo((e.clientX - (r.left + r.width / 2)) * 0.25);
              yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
            };
            const leave = () => { xTo(0); yTo(0); };
            b.addEventListener('pointermove', move);
            b.addEventListener('pointerleave', leave);
          });

          // 6. Kartu produk: fisika hover
          q('[data-tilt]').forEach((c) => {
            const inner = c.querySelector<HTMLElement>('[data-tilt-img]');
            const move = (e: PointerEvent) => {
              const r = c.getBoundingClientRect();
              const px = (e.clientX - r.left) / r.width - 0.5;
              const py = (e.clientY - r.top) / r.height - 0.5;
              gsap.to(c, { rotateY: px * 5, rotateX: -py * 5, y: -6, transformPerspective: 1000, duration: 0.5, ease: 'power2.out' });
              if (inner) gsap.to(inner, { x: px * 10, y: py * 10, duration: 0.6, ease: 'power2.out' });
            };
            const leave = () => {
              gsap.to(c, { rotateY: 0, rotateX: 0, y: 0, duration: 1.1, ease: 'elastic.out(1,0.55)' });
              if (inner) gsap.to(inner, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1,0.6)' });
            };
            c.addEventListener('pointermove', move);
            c.addEventListener('pointerleave', leave);
          });

          // 7. Galeri horizontal (scrub tanpa pin)
          q('[data-hstrip]').forEach((s) => {
            const track = s.querySelector<HTMLElement>('[data-hstrip-track]');
            if (!track) return;
            const dist = () => Math.max(0, track.scrollWidth - s.clientWidth);
            gsap.fromTo(track, { x: 0 }, {
              x: () => -dist(), ease: 'none',
              scrollTrigger: { trigger: s, start: 'top 90%', end: 'bottom 20%', scrub: 0.8, invalidateOnRefresh: true },
            });
          });
        }
      },
    );

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    const t = window.setTimeout(refresh, 600);
    return () => {
      window.removeEventListener('load', refresh);
      window.clearTimeout(t);
      mm.revert();
    };
  }, [root, dep]);
}
