import { useRef, useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { STORIES, type StoryItem } from '../data/siteContent';
import { SafeImage } from './SafeImage';
import { useLanguage } from '../i18n/LanguageContext';

interface StoriesSectionProps {
  onSelectStory: (story: StoryItem) => void;
}

export function StoriesSection({ onSelectStory }: StoriesSectionProps) {
  const { t } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const localizedStories: StoryItem[] = STORIES.map((s) => {
    const loc = t.stories.items[s.id];
    if (!loc) return s;
    return {
      ...s,
      name: loc.name,
      category: loc.category,
      summary: loc.summary,
      fullStory: loc.fullStory,
      programSupported: loc.programSupported,
    };
  });

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, []);

  const scrollByCards = (direction: 'prev' | 'next') => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.72, 340);
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="stories-of-hope"
      className="w-full bg-white py-16 sm:py-22 lg:py-26 overflow-hidden scroll-mt-6"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <span className="inline-block -rotate-[2.5deg] rounded-full bg-[#A899F4] px-3.5 py-1.5 font-display text-[11px] sm:text-[12px] font-semibold text-[#111111] tracking-[-0.01em] mb-4">
              {t.stories.badge}
            </span>

            <h2 className="font-display text-[#111111] font-medium tracking-[-0.028em] leading-[1.12] text-[30px] sm:text-[40px] lg:text-[46px]">
              {t.stories.heading}
            </h2>

            <p className="mt-3.5 text-[#4A4A4A] text-[13px] sm:text-[14px] leading-[1.6] max-w-[465px]">
              {t.stories.subtitle}
            </p>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-2 self-start sm:self-end">
            <button
              type="button"
              onClick={() => scrollByCards('prev')}
              disabled={!canScrollLeft}
              aria-label="Previous stories"
              className={`inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                canScrollLeft
                  ? 'text-[#111111] hover:bg-neutral-100'
                  : 'text-neutral-300 cursor-not-allowed'
              }`}
            >
              <ArrowLeft className="w-4 h-4 stroke-[1.75]" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards('next')}
              disabled={!canScrollRight}
              aria-label="Next stories"
              className={`inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                canScrollRight
                  ? 'text-[#111111] hover:bg-neutral-100'
                  : 'text-neutral-300 cursor-not-allowed'
              }`}
            >
              <ArrowRight className="w-4 h-4 stroke-[1.75]" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scrollable Stories Strip */}
      <div className="mt-10 sm:mt-12 max-w-[1200px] mx-auto pl-5 sm:pl-8 lg:pl-12">
        <div
          ref={scrollRef}
          onScroll={updateScrollState}
          className="flex items-start overflow-x-auto no-scrollbar snap-x snap-mandatory pr-5 sm:pr-8 lg:pr-12 pb-4"
        >
          {localizedStories.map((story, idx) => (
            <article
              key={story.id}
              className={`snap-start shrink-0 w-[265px] sm:w-[295px] lg:w-[318px] flex flex-col ${
                idx > 0 ? 'pl-6 sm:pl-7 border-l border-[#EAEAEA]' : ''
              } ${idx < localizedStories.length - 1 ? 'pr-6 sm:pr-7' : 'pr-2'}`}
            >
              <div
                onClick={() => onSelectStory(story)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectStory(story);
                  }
                }}
                aria-label={story.name}
                className={`group overflow-hidden rounded-[16px] bg-[#F4F4F4] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                  story.tall ? 'aspect-[215/247]' : 'aspect-[215/147]'
                }`}
              >
                <SafeImage
                  src={story.image}
                  alt={story.imageAlt}
                  className={`w-full h-full object-cover ${story.imagePosition || 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                />
              </div>

              <h3 className="mt-5 font-display text-[17px] sm:text-[18px] font-medium tracking-[-0.02em] text-[#111111]">
                {story.name}
              </h3>

              <p className="mt-2.5 text-[12.5px] sm:text-[13px] leading-[1.6] text-[#4F4F4F]">
                {story.summary}
              </p>

              <button
                type="button"
                onClick={() => onSelectStory(story)}
                className="mt-4 inline-flex items-center gap-2 self-start text-[12px] font-semibold text-[#111111] hover:opacity-75 transition-opacity cursor-pointer py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-sm"
              >
                <span>{t.stories.readMore}</span>
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#111111] text-white">
                  <ArrowRight className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
