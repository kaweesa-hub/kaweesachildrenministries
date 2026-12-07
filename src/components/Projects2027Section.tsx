import {
  ArrowRight,
  Heart,
  Baby,
  HandHeart,
  Footprints,
  Accessibility,
} from 'lucide-react';
import { PROJECTS_2027, type Project2027Item } from '../data/siteContent';
import { useLanguage } from '../i18n/LanguageContext';

interface Projects2027SectionProps {
  onDonateClick: (defaultProgram?: string) => void;
  onContactClick: () => void;
}

function ProjectIcon({ type }: { type: Project2027Item['iconType'] }) {
  const base = 'inline-flex h-11 w-11 items-center justify-center rounded-xl shrink-0';
  switch (type) {
    case 'mothers':
      return (
        <span className={`${base} bg-[#F9D3EB] text-[#111111]`}>
          <Baby className="w-5 h-5" aria-hidden="true" />
        </span>
      );
    case 'elderly':
      return (
        <span className={`${base} bg-[#F3FF8A] text-[#111111]`}>
          <HandHeart className="w-5 h-5" aria-hidden="true" />
        </span>
      );
    case 'street':
      return (
        <span className={`${base} bg-[#73EEC7]/60 text-[#111111]`}>
          <Footprints className="w-5 h-5" aria-hidden="true" />
        </span>
      );
    case 'disabled':
      return (
        <span className={`${base} bg-[#A899F4]/40 text-[#111111]`}>
          <Accessibility className="w-5 h-5" aria-hidden="true" />
        </span>
      );
  }
}

export function Projects2027Section({
  onDonateClick,
  onContactClick,
}: Projects2027SectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="projects-2027"
      className="w-full bg-white py-16 sm:py-22 lg:py-26 border-t border-[#EFEFEF] scroll-mt-6"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <span className="inline-block -rotate-[2deg] rounded-full bg-[#A899F4] px-3.5 py-1.5 font-display text-[11px] sm:text-[12px] font-semibold text-[#111111] tracking-[-0.01em] mb-4">
              {t.projects2027.badge}
            </span>

            <h2 className="font-display text-[#111111] font-medium tracking-[-0.028em] leading-[1.12] text-[30px] sm:text-[40px] lg:text-[46px] [text-wrap:balance]">
              {t.projects2027.heading}
            </h2>

            <p className="mt-4 text-[#4A4A4A] text-[13.5px] sm:text-[15px] leading-[1.65] max-w-[580px]">
              {t.projects2027.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onDonateClick('2027 Projects Fund')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-2.5 min-h-[44px] text-[12.5px] font-medium text-white hover:bg-[#262626] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D0D0D]"
            >
              <Heart className="w-3.5 h-3.5 fill-white text-white" aria-hidden="true" />
              {t.projects2027.supportCta}
            </button>
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center justify-center rounded-full border border-[#DCDCDC] bg-white px-5 py-2.5 min-h-[44px] text-[12.5px] font-medium text-[#111111] hover:bg-[#F7F7F7] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              {t.projects2027.partnerCta}
            </button>
          </div>
        </div>

        {/* 2x2 Editorial Grid of 2027 Projects */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {PROJECTS_2027.map((project) => {
            const loc = t.projects2027.items[project.id];
            const title = loc?.title || project.title;
            const subtitle = loc?.subtitle || project.subtitle;
            const description = loc?.description || project.description;
            const focusPoints = loc?.focusPoints || project.focusPoints;
            const ctaLabel = loc?.ctaLabel || project.ctaLabel;

            return (
              <article
                key={project.id}
                className="rounded-[22px] bg-[#F7F7F7] p-6 sm:p-8 flex flex-col justify-between transition-colors hover:bg-[#F2F2F2]"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <ProjectIcon type={project.iconType} />
                    <span className="font-display text-xs font-semibold text-[#7A7A7A] tabular-nums">
                      2027 · {project.number}
                    </span>
                  </div>

                  <div className="mt-5 text-[11.5px] font-semibold text-[#55A583]">
                    {subtitle}
                  </div>

                  <h3 className="mt-1 font-display text-[21px] sm:text-[23px] font-medium tracking-[-0.022em] leading-[1.2] text-[#111111]">
                    {title}
                  </h3>

                  <p className="mt-3 text-[13.5px] leading-[1.65] text-[#454545]">
                    {description}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-[13px] text-[#2F2F2F]">
                    {focusPoints.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-[#111111] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="leading-[1.55]">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E6E6E6] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onDonateClick(`2027 Project: ${project.title}`)}
                    className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-[#111111] hover:opacity-75 transition-opacity cursor-pointer py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-sm"
                  >
                    <span>{ctaLabel}</span>
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#111111] text-white">
                      <ArrowRight className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
