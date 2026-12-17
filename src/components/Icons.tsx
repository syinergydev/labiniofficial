import { brandPaths } from '../data/brandPaths';

type BrandKey = keyof typeof brandPaths;
export function BrandIcon({ name, className = 'h-5 w-5' }: { name: BrandKey; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d={brandPaths[name]} />
    </svg>
  );
}
