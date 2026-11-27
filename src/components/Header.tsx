import { ArrowUpRight } from 'lucide-react';
import type { KeyboardEvent } from 'react';
import { PROFILE } from '../data/portfolio';

export type PortfolioTab = 'work' | 'info';

interface HeaderProps {
  activeTab: PortfolioTab;
  onSelectTab: (tab: PortfolioTab) => void;
}

export function Header({ activeTab, onSelectTab }: HeaderProps) {
  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, current: PortfolioTab) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const next: PortfolioTab = current === 'work' ? 'info' : 'work';
      onSelectTab(next);
    }
  };

  return (
    <header className="flex flex-col gap-4">
      <div className="grid grid-cols-2 md:grid-cols-3 items-center gap-4">
        {/* Identity */}
        <div className="flex flex-col min-w-0">
          <button
            type="button"
            onClick={() => onSelectTab('work')}
            className="text-left font-headline text-[16px] leading-[24px] font-medium text-on-surface hover:text-primary transition-colors whitespace-nowrap truncate focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm cursor-pointer"
          >
            {PROFILE.name}
          </button>
          <span className="font-body text-[14px] leading-[20px] font-medium text-outline truncate">
            {PROFILE.role}
          </span>
        </div>

        {/* Floating Pill Switcher (Desktop) */}
        <div className="hidden md:flex justify-center">
          <div
            role="tablist"
            aria-label="Portfolio sections"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-surface-container border border-outline-variant"
          >
            <button
              type="button"
              role="tab"
              id="tab-work"
              aria-selected={activeTab === 'work'}
              aria-controls="panel-work"
              tabIndex={activeTab === 'work' ? 0 : -1}
              onClick={() => onSelectTab('work')}
              onKeyDown={(e) => handleTabKeyDown(e, 'work')}
              className={`px-6 py-2 rounded-full font-label text-[14px] leading-[20px] font-medium transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                activeTab === 'work'
                  ? 'bg-surface-container-high text-on-surface'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Work
            </button>
            <button
              type="button"
              role="tab"
              id="tab-info"
              aria-selected={activeTab === 'info'}
              aria-controls="panel-info"
              tabIndex={activeTab === 'info' ? 0 : -1}
              onClick={() => onSelectTab('info')}
              onKeyDown={(e) => handleTabKeyDown(e, 'info')}
              className={`px-6 py-2 rounded-full font-label text-[14px] leading-[20px] font-medium transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                activeTab === 'info'
                  ? 'bg-surface-container-high text-on-surface'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Info
            </button>
          </div>
        </div>

        {/* External Links */}
        <nav aria-label="External links" className="flex items-center justify-end gap-1 sm:gap-2">
          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 sm:px-4 py-2 rounded-full text-on-surface-variant font-label text-[14px] leading-[20px] font-medium transition-colors duration-150 ease-out hover:text-on-surface hover:bg-surface-container whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span>WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1 px-3 sm:px-4 py-2 rounded-full text-on-surface-variant font-label text-[14px] leading-[20px] font-medium transition-colors duration-150 ease-out hover:text-on-surface hover:bg-surface-container whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span>Email</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </nav>
      </div>

      {/* Mobile Tab Switcher */}
      <div className="flex md:hidden justify-center">
        <div
          role="tablist"
          aria-label="Portfolio sections mobile"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-surface-container border border-outline-variant"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'work'}
            onClick={() => onSelectTab('work')}
            className={`px-6 py-2 rounded-full font-label text-[14px] leading-[20px] font-medium transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
              activeTab === 'work'
                ? 'bg-surface-container-high text-on-surface'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Work
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'info'}
            onClick={() => onSelectTab('info')}
            className={`px-6 py-2 rounded-full font-label text-[14px] leading-[20px] font-medium transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
              activeTab === 'info'
                ? 'bg-surface-container-high text-on-surface'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Info
          </button>
        </div>
      </div>
    </header>
  );
}
