import { ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { WindowFrame } from './WindowFrame';

interface HeroWindowProps {
  onScrollToWork: () => void;
}

export function HeroWindow({ onScrollToWork }: HeroWindowProps) {
  return (
    <section aria-label="Introduction">
      <WindowFrame
        rightContent={
          <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] font-medium text-outline">
            {PROFILE.heroWindowTitle}
          </span>
        }
      >
        <div className="px-6 py-12 md:px-[72px] md:py-[72px] flex flex-col gap-12">
          <h1 className="font-headline text-[32px] leading-[38px] tracking-[-0.6px] md:text-[72px] md:leading-[78px] md:tracking-[-1.8px] font-medium text-on-surface text-balance hero-glow max-w-4xl">
            Turning ideas into digital{' '}
            <span className="font-display italic font-semibold text-[32px] leading-[38px] tracking-[-0.4px] md:text-[72px] md:leading-[78px] md:tracking-[-1.2px] text-primary">
              experiences.
            </span>
          </h1>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-4">
            <button
              type="button"
              onClick={onScrollToWork}
              aria-label="Scroll to selected work"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container border border-outline-variant text-on-surface-variant transition-colors duration-150 ease-out hover:text-on-surface hover:bg-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer shrink-0"
            >
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="flex flex-col gap-1 max-w-md md:text-right">
              <p className="font-body text-[18px] leading-[28px] font-normal text-on-surface">
                {PROFILE.heroTagline}
              </p>
              <p className="font-body text-[15px] leading-[22px] font-normal text-outline">
                {PROFILE.heroSubline}
              </p>
            </div>
          </div>
        </div>
      </WindowFrame>
    </section>
  );
}
