import { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { asset } from '../utils/url';

export type LightboxImage = { src: string; alt: string; caption?: string };

export default function Lightbox({ images, index, onClose, onIndex }: { images: LightboxImage[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const go = useCallback((d: number) => { if (index !== null) onIndex((index + d + images.length) % images.length); }, [index, images.length, onIndex]);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = ''; prev?.focus?.(); };
  }, [open, go, onClose]);

  if (index === null) return null;
  const img = images[index];
  return (
    <div role="dialog" aria-modal="true" aria-label="Pratinjau gambar" className="fixed inset-0 z-[80] flex flex-col bg-navy/95 backdrop-blur-sm" onClick={onClose}>
      <div className="flex items-center justify-between p-4 text-white" onClick={(e) => e.stopPropagation()}>
        <p className="text-sm text-white/70">{index + 1} / {images.length}</p>
        <button ref={closeRef} type="button" aria-label="Tutup pratinjau" onClick={onClose} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"><X size={22} /></button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-16" >
        <button type="button" aria-label="Gambar sebelumnya" onClick={(e) => { e.stopPropagation(); go(-1); }} className="absolute left-2 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/25 sm:left-5"><ChevronLeft size={24} /></button>
        <img src={asset(img.src)} alt={img.alt} className="max-h-full max-w-full rounded-lg object-contain" onClick={(e) => e.stopPropagation()} />
        <button type="button" aria-label="Gambar berikutnya" onClick={(e) => { e.stopPropagation(); go(1); }} className="absolute right-2 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/25 sm:right-5"><ChevronRight size={24} /></button>
      </div>
      <p className="p-4 text-center text-sm text-white/85" onClick={(e) => e.stopPropagation()}>{img.caption ?? img.alt}</p>
    </div>
  );
}
