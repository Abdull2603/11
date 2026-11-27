import { PROFILE } from '../data/portfolio';
import type { PortfolioTab } from './Header';

interface FooterProps {
  onNavigateTab: (tab: PortfolioTab) => void;
}

export function Footer({ onNavigateTab }: FooterProps) {
  const handleWorkClick = () => {
    onNavigateTab('work');
    window.setTimeout(() => {
      const workSection = document.getElementById('selected-work');
      if (workSection) {
        workSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 30);
  };

  const handleInfoClick = () => {
    onNavigateTab('info');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-outline-variant pt-8 pb-6 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
      <div className="flex flex-col gap-1 md:col-span-2">
        <p className="font-body text-[15px] leading-[22px] font-normal text-on-surface">
          © 2026 {PROFILE.name}. All Rights Reserved.
        </p>
        <p className="font-body text-[14px] leading-[20px] font-medium text-outline">
          Crafted with passion from {PROFILE.location}.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] uppercase font-medium text-outline">
            MAIN
          </span>
          <button
            type="button"
            onClick={handleWorkClick}
            className="text-left font-body text-[15px] leading-[22px] font-normal text-on-surface-variant hover:text-on-surface transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm w-fit"
          >
            Work
          </button>
          <button
            type="button"
            onClick={handleInfoClick}
            className="text-left font-body text-[15px] leading-[22px] font-normal text-on-surface-variant hover:text-on-surface transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm w-fit"
          >
            Info
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] uppercase font-medium text-outline">
            CONTACT
          </span>
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-body text-[15px] leading-[22px] font-normal text-on-surface-variant hover:text-on-surface transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm w-fit"
          >
            Email
          </a>
          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-[15px] leading-[22px] font-normal text-on-surface-variant hover:text-on-surface transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm w-fit"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
