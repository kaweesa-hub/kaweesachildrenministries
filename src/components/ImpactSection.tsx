import { Heart } from 'lucide-react';
import { IMPACT_METRICS, type ImpactMetric } from '../data/siteContent';
import { useLanguage } from '../i18n/LanguageContext';

interface ImpactSectionProps {
  onDiscoverImpactClick: () => void;
  onDonateClick: (defaultProgram?: string) => void;
}

function ImpactIcon({ type }: { type: ImpactMetric['iconType'] }) {
  switch (type) {
    case 'children':
      return (
        <svg viewBox="0 0 28 28" className="w-6 h-6" aria-hidden="true">
          <circle cx="14" cy="14" r="11" fill="#F8C471" />
          <path d="M5 12c0-5 4-9 9-9s9 4 9 9c-1.5-2.5-4.5-3.5-9-3.5S6.5 9.5 5 12z" fill="#8E562E" />
          <circle cx="10.5" cy="14.2" r="1.2" fill="#2C1B12" />
          <circle cx="17.5" cy="14.2" r="1.2" fill="#2C1B12" />
          <path d="M10.5 18c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2" stroke="#2C1B12" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <circle cx="8" cy="16.5" r="1.3" fill="#F1948A" opacity="0.7" />
          <circle cx="20" cy="16.5" r="1.3" fill="#F1948A" opacity="0.7" />
        </svg>
      );
    case 'countries':
      return (
        <svg viewBox="0 0 28 28" className="w-6 h-6" aria-hidden="true">
          <circle cx="14" cy="14" r="11" fill="#3B82F6" />
          <path d="M8.5 7.5c2.2-.8 4.8.2 5.4 1.8.6 1.6-1.2 2.4-1.8 3.6-.7 1.3.4 2.8-.6 4.1-1 1.3-3.4.5-4.2-1.3-.9-1.9-.6-6.9 1.2-8.2z" fill="#34D399" />
          <path d="M17.5 8.5c2.1.6 4.4 2.9 4.5 5.4.1 2.2-1.4 4.5-3.4 5.2-1.2.4-2.1-.9-1.7-2.2.4-1.2 1.2-2.2.4-3.4-.8-1.2-1.9-1.5-1.7-3.1.2-1.1.8-2.2 1.9-1.9z" fill="#34D399" />
          <circle cx="14" cy="14" r="11" fill="none" stroke="#1D4ED8" strokeOpacity="0.18" strokeWidth="1" />
        </svg>
      );
    case 'communities':
      return (
        <svg viewBox="0 0 28 28" className="w-6 h-6" aria-hidden="true">
          <rect x="4" y="13" width="20" height="11" rx="1.5" fill="#F4D03F" />
          <polygon points="14,5 25,13 3,13" fill="#E74C3C" />
          <rect x="11.5" y="17" width="5" height="7" rx="0.8" fill="#7D4E2D" />
          <rect x="6.5" y="16" width="3" height="3" rx="0.5" fill="#85C1E9" />
          <rect x="18.5" y="16" width="3" height="3" rx="0.5" fill="#85C1E9" />
          <circle cx="14" cy="10.2" r="1.4" fill="#FFFFFF" />
        </svg>
      );
    case 'meals':
      return (
        <svg viewBox="0 0 28 28" className="w-6 h-6" aria-hidden="true">
          <path d="M18.5 7.5L23 4.5" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="14" cy="14" rx="10" ry="3.2" fill="#E2E8F0" />
          <ellipse cx="14" cy="14" rx="8.2" ry="2.2" fill="#F59E0B" />
          <path d="M4 14c0 5.5 4.4 9.5 10 9.5s10-4 10-9.5H4z" fill="#60A5FA" />
          <path d="M7.5 14c0 3.2 2.8 5.5 6.5 5.5" stroke="#BFDBFE" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </svg>
      );
  }
}

export function ImpactSection({
  onDiscoverImpactClick,
  onDonateClick,
}: ImpactSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="our-impact"
      className="w-full bg-white py-16 sm:py-24 lg:py-28 scroll-mt-6"
    >
      <div className="max-w-[1040px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-5">
            <span className="inline-block -rotate-[2.5deg] rounded-full bg-[#73EEC7] px-3.5 py-1.5 font-display text-[11px] sm:text-[12px] font-semibold text-[#111111] tracking-[-0.01em] mb-4">
              {t.impact.badge}
            </span>

            <h2 className="font-display text-[#111111] font-medium tracking-[-0.028em] leading-[1.12] text-[30px] sm:text-[38px] lg:text-[42px]">
              {t.impact.heading}
            </h2>

            <p className="mt-4 text-[#4A4A4A] text-[13px] sm:text-[14px] leading-[1.62] max-w-[360px]">
              {t.impact.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onDonateClick()}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D0D0D] px-5 py-2.5 min-h-[42px] text-[12px] sm:text-[12.5px] font-medium text-white hover:bg-[#262626] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D0D0D]"
              >
                <Heart className="w-3.5 h-3.5 fill-white text-white" aria-hidden="true" />
                {t.impact.donateCta}
              </button>

              <button
                type="button"
                onClick={onDiscoverImpactClick}
                className="inline-flex items-center justify-center rounded-full border border-[#DCDCDC] bg-white px-5 py-2.5 min-h-[42px] text-[12px] sm:text-[12.5px] font-medium text-[#111111] hover:bg-[#F7F7F7] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#111111]"
              >
                {t.impact.stewardshipCta}
              </button>
            </div>
          </div>

          {/* Right 2x2 Verified Ministry Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {IMPACT_METRICS.map((metric) => {
              const loc = t.impact.metrics[metric.id];
              return (
                <div
                  key={metric.id}
                  className="rounded-[18px] bg-[#F7F7F7] p-6 sm:p-7 flex flex-col justify-between min-h-[162px] transition-colors hover:bg-[#F2F2F2]"
                >
                  <div className="mb-3">
                    <ImpactIcon type={metric.iconType} />
                  </div>

                  <div>
                    <div className="font-display text-[30px] sm:text-[34px] font-medium tracking-[-0.03em] leading-none text-[#111111] tabular-nums">
                      {loc?.value || metric.value}
                    </div>
                    <div className="mt-2 text-[13px] font-medium text-[#1F1F1F]">
                      {loc?.label || metric.label}
                    </div>
                    <p className="mt-1 text-[11.5px] leading-[1.5] text-[#5A5A5A]">
                      {loc?.detail || metric.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
