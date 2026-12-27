import { useState } from 'react';
import { Heart, Menu, X } from 'lucide-react';
import { HERO_IMAGE, MINISTRY_LOGO } from '../data/siteContent';
import { SafeImage } from './SafeImage';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useLanguage } from '../i18n/LanguageContext';

interface HeroSectionProps {
  onDonateClick: (defaultProgram?: string) => void;
  onContactClick: () => void;
  onNavigatePath: (path: string) => void;
}

export function HeroSection({
  onDonateClick,
  onContactClick,
  onNavigatePath,
}: HeroSectionProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  const navLinks = [
    { label: t.nav.home, href: '/' },
    { label: t.nav.about, href: '/about' },
    { label: t.nav.mission, href: '/mission' },
    { label: t.nav.programs, href: '/programs' },
    { label: '2027 Proposal', href: '/proposal-2027' },
    { label: t.nav.impact, href: '/impact' },
    { label: t.nav.stories, href: '/stories' },
    { label: t.nav.contact, href: '#contact-us' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    if (href.startsWith('/')) {
      onNavigatePath(href);
      return;
    }
    if (href === '#contact-us') {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        onContactClick();
      }
      return;
    }
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-[600px] sm:min-h-[660px] lg:min-h-[760px] xl:min-h-[820px] flex flex-col justify-between overflow-hidden bg-[#3B322A]"
    >
      {/* Full-bleed background photograph */}
      <SafeImage
        src={HERO_IMAGE}
        alt="Smiling young girl waving joyfully in Wakiso District, Uganda — Kaweesa Children’s Ministries"
        loading="eager"
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover object-[50%_22%] sm:object-[50%_20%] lg:object-[50%_18%]"
      />

      {/* Subtle top-left soft light mist so the transparent logo stays crisp without a box */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_32%_at_0%_0%,rgba(255,255,255,0.78)_0%,rgba(255,255,255,0.38)_48%,transparent_100%)]"
        aria-hidden="true"
      />

      {/* Measured bottom contrast overlays for crisp hero headline & CTAs while keeping face bright */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/70 via-black/20 to-transparent"
        aria-hidden="true"
      />

      {/* Top Navigation Bar */}
      <header className="relative z-20 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-5 sm:pt-6 lg:pt-7">
        <div className="flex items-center justify-between gap-3">
          {/* Transparent Ministry Logo */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/');
            }}
            className="inline-flex items-center shrink-0 py-1 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            aria-label="Kaweesa Children's Ministries Home"
          >
            <img
              src={MINISTRY_LOGO}
              alt="Kaweesa Children's Ministries — Hope Begins With You"
              className="h-9 sm:h-11 lg:h-12 w-auto object-contain drop-shadow-[0_1px_10px_rgba(255,255,255,0.9)]"
            />
          </a>

          {/* Desktop Floating White Pill Nav + Language Switcher */}
          <div className="hidden xl:flex items-center gap-2.5">
            <nav
              aria-label="Primary"
              className="flex items-center gap-4 2xl:gap-5 bg-white rounded-full pl-5 2xl:pl-6 pr-1.5 py-1.5 shadow-[0_4px_24px_rgba(0,0,0,0.08)]"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="text-[12.5px] font-medium text-[#1F1F1F] hover:text-black transition-colors whitespace-nowrap shrink-0 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-sm"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => onDonateClick()}
                className="ml-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0D0D0D] px-5 py-2.5 text-[12px] font-medium text-white hover:bg-[#262626] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D0D0D]"
              >
                <Heart className="w-3 h-3 fill-white text-white" aria-hidden="true" />
                {t.nav.donate}
              </button>
            </nav>

            <LanguageSwitcher variant="pill" />
          </div>

          {/* Tablet / Mobile Controls */}
          <div className="flex xl:hidden items-center gap-2">
            <div className="hidden sm:block">
              <LanguageSwitcher variant="pill" />
            </div>
            <button
              type="button"
              onClick={() => onDonateClick()}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0D0D0D] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#262626] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[42px]"
            >
              <Heart className="w-3 h-3 fill-white text-white" aria-hidden="true" />
              {t.nav.donateNow}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/95 text-[#111111] shadow-sm hover:bg-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden mt-3 rounded-2xl bg-white/98 backdrop-blur-md p-4 shadow-xl border border-black/5">
            <div className="flex flex-col divide-y divide-neutral-100">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="py-3 px-2 text-sm font-medium text-[#181818] hover:text-black transition-colors"
                >
                  {link.label}
                </a>
              ))}

              <LanguageSwitcher
                variant="mobile-drawer"
                onAfterSelect={() => setMobileMenuOpen(false)}
              />

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onDonateClick();
                  }}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0D0D0D] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#262626] transition-colors cursor-pointer"
                >
                  <Heart className="w-3.5 h-3.5 fill-white text-white" aria-hidden="true" />
                  {t.nav.donateNow}
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Bottom-Left Hero Copy & CTAs */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-10 sm:pb-12 lg:pb-14 pt-24">
        <div className="max-w-[600px]">
          <h1 className="font-display text-white font-medium tracking-[-0.03em] leading-[1.08] text-[36px] sm:text-[48px] lg:text-[56px] [text-wrap:balance]">
            {t.hero.headline}
          </h1>

          <p className="mt-4 text-white/92 text-[14px] sm:text-[15.5px] leading-[1.58] max-w-[490px]">
            {t.hero.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onDonateClick()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-2.5 min-h-[44px] text-[13px] font-medium text-white hover:bg-[#262626] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Heart className="w-3.5 h-3.5 fill-white text-white" aria-hidden="true" />
              {t.hero.donateCta}
            </button>

            <a
              href="/programs"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('/programs');
              }}
              className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 min-h-[44px] text-[13px] font-medium text-[#111111] hover:bg-neutral-100 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {t.hero.programsCta}
            </a>
          </div>

          <p className="mt-4 text-[11px] sm:text-[12px] text-white/85 tracking-[0.005em]">
            {t.hero.footnote}
          </p>
        </div>
      </div>
    </section>
  );
}
