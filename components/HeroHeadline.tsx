import { DEFAULT_PAIN, headline } from '@/lib/pain';
import HeroHeadlineLive from './HeroHeadlineLive';

export const ZIP_EVENT = 'hero-zip';

export default function HeroHeadline() {
  return (
    <h1 className="mt-5 text-ink">
      <span className="block text-[0.42em] font-sans font-medium tracking-[0.04em] uppercase text-[color:var(--accent-hover)] mb-3">Whole-home water filtration</span>
      <HeroHeadlineLive initial={headline(DEFAULT_PAIN)} />
      <br /><span className="text-[color:var(--accent-hover)]">Done in a day.</span>
    </h1>
  );
}
