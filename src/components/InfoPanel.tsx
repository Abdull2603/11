import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { WindowFrame } from './WindowFrame';

export function InfoPanel() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; ignore silently.
    }
  };

  return (
    <section
      id="panel-info"
      role="tabpanel"
      aria-labelledby="tab-info"
      tabIndex={0}
      className="flex flex-col gap-12 focus:outline-none"
    >
      <article>
        <WindowFrame
          rightContent={
            <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] font-medium text-outline">
              INFO &amp; BACKGROUND
            </span>
          }
        >
          <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="flex flex-col gap-4">
              <h2 className="font-headline text-[24px] leading-[32px] md:text-[28px] md:leading-[36px] tracking-[-0.4px] font-medium text-on-surface">
                About {PROFILE.name}
              </h2>
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="font-body text-[15px] leading-[24px] font-normal text-on-surface-variant text-pretty"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] uppercase font-medium text-outline">
                  CORE SKILLS
                </span>
                <p className="font-body text-[15px] leading-[22px] font-normal text-on-surface">
                  {PROFILE.coreSkills}
                </p>
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] uppercase font-medium text-outline">
                  SERVICES
                </span>
                <p className="font-body text-[15px] leading-[22px] font-normal text-on-surface">
                  {PROFILE.services}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] uppercase font-medium text-outline">
                  DIRECT CONTACT
                </span>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-body text-[15px] leading-[22px] text-on-surface">
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    className="inline-flex items-center gap-1.5 hover:text-primary transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                    title="Copy email address"
                  >
                    <span>{PROFILE.email}</span>
                    {copiedField === 'email' ? (
                      <Check className="w-3.5 h-3.5 text-window-expand" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-outline" aria-hidden="true" />
                    )}
                    {copiedField === 'email' ? (
                      <span className="text-[12px] text-outline">Copied</span>
                    ) : null}
                  </button>

                  <span className="text-outline" aria-hidden="true">
                    •
                  </span>

                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phoneDisplay, 'phone')}
                    className="inline-flex items-center gap-1.5 tabular-nums hover:text-primary transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
                    title="Copy phone number"
                  >
                    <span>{PROFILE.phoneDisplay}</span>
                    {copiedField === 'phone' ? (
                      <Check className="w-3.5 h-3.5 text-window-expand" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-outline" aria-hidden="true" />
                    )}
                    {copiedField === 'phone' ? (
                      <span className="text-[12px] text-outline">Copied</span>
                    ) : null}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container border border-outline-variant text-on-surface font-label text-[14px] font-medium hover:bg-surface-container-high transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <span>Send Email</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container border border-outline-variant text-on-surface font-label text-[14px] font-medium hover:bg-surface-container-high transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <span>Message on WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </WindowFrame>
      </article>
    </section>
  );
}
