import { ArrowRight } from 'lucide-react';
import { PROGRAMS, type ProgramItem } from '../data/siteContent';
import { SafeImage } from './SafeImage';
import { useLanguage } from '../i18n/LanguageContext';

interface ProgramsSectionProps {
  onSelectProgram: (program: ProgramItem) => void;
}

function ProgramCard({
  program,
  learnMoreLabel,
  onSelect,
}: {
  program: ProgramItem;
  learnMoreLabel: string;
  onSelect: (program: ProgramItem) => void;
}) {
  return (
    <article
      onClick={() => onSelect(program)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(program);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={program.title}
      className="group relative h-[360px] sm:h-[410px] lg:h-[445px] w-full overflow-hidden rounded-[22px] bg-[#1E1E1E] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#111111]"
    >
      <SafeImage
        src={program.image}
        alt={program.imageAlt}
        className={`absolute inset-0 w-full h-full object-cover ${program.imagePosition || 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
      />

      {/* Top Scrim for Title Contrast */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/50 via-black/20 to-transparent"
        aria-hidden="true"
      />

      {/* Bottom Scrim for Caption & CTA Contrast */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
        aria-hidden="true"
      />

      {/* Card Overlay Content */}
      <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-7">
        <h3 className="font-display text-white font-medium tracking-[-0.02em] leading-[1.15] text-[24px] sm:text-[27px]">
          {program.titleLines ? (
            <>
              {program.titleLines[0]}
              <br />
              {program.titleLines[1]}
            </>
          ) : (
            program.title
          )}
        </h3>

        <div className="max-w-[390px]">
          <p className="text-white/90 text-[12.5px] sm:text-[13.5px] leading-[1.52]">
            {program.description}
          </p>

          {program.showLearnMore && (
            <div className="mt-4 inline-flex items-center gap-2 text-[12px] font-medium text-white group-hover:gap-2.5 transition-all">
              <span>{learnMoreLabel}</span>
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#111111]">
                <ArrowRight className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
              </span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProgramsSection({ onSelectProgram }: ProgramsSectionProps) {
  const { t } = useLanguage();

  const localizedPrograms = PROGRAMS.map((p) => {
    const loc = t.programs.items[p.id];
    if (!loc) return p;
    return {
      ...p,
      title: loc.title,
      titleLines: loc.titleLines,
      description: loc.description,
      fullDescription: loc.fullDescription,
      highlights: loc.highlights,
      focusArea: loc.focusArea,
    };
  });

  const row1 = localizedPrograms.filter((p) => p.row === 1);
  const row2 = localizedPrograms.filter((p) => p.row === 2);

  return (
    <section
      id="our-programs"
      className="w-full bg-white py-14 sm:py-20 lg:py-24 scroll-mt-6"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center">
          <span className="inline-block -rotate-[2.5deg] rounded-full bg-[#F3FF8A] px-3.5 py-1.5 font-display text-[11px] sm:text-[12px] font-semibold text-[#111111] tracking-[-0.01em] mb-4">
            {t.programs.badge}
          </span>

          <h2 className="font-display text-[#111111] font-medium tracking-[-0.028em] leading-[1.12] text-[30px] sm:text-[40px] lg:text-[46px] [text-wrap:balance]">
            {t.programs.heading}
          </h2>

          <p className="mt-3.5 text-[#4A4A4A] text-[13px] sm:text-[14px] leading-[1.6] max-w-[470px]">
            {t.programs.subtitle}
          </p>
        </div>

        {/* Row 1 */}
        <div className="mt-11 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.82fr_1fr_1fr] gap-5">
          {row1.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
              learnMoreLabel={t.programs.learnMore}
              onSelect={onSelectProgram}
            />
          ))}
        </div>

        {/* Row 2 */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1.82fr_1fr] gap-5">
          {row2.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
              learnMoreLabel={t.programs.learnMore}
              onSelect={onSelectProgram}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
