import { useEffect, useRef, useState } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGES, type LanguageCode } from '../i18n/translations';

interface LanguageSwitcherProps {
  variant?: 'pill' | 'mobile-drawer';
  onAfterSelect?: () => void;
}

export function LanguageSwitcher({
  variant = 'pill',
  onAfterSelect,
}: LanguageSwitcherProps) {
  const {
    language,
    localLanguage,
    localOption,
    locationLabel,
    t,
    setLanguage,
    toggleEnglishLocal,
  } = useLanguage();

  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  const handleChoose = (code: LanguageCode) => {
    setLanguage(code);
    setMenuOpen(false);
    onAfterSelect?.();
  };

  if (variant === 'mobile-drawer') {
    return (
      <div className="py-3 px-2">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#555555]">
            <Globe className="w-3.5 h-3.5 text-[#111111]" aria-hidden="true" />
            {t.nav.languageLabel}
          </span>
          <span className="text-[11px] text-[#777777]">{locationLabel}</span>
        </div>

        {/* Simple 2-way English / Local Toggle */}
        <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#F4F4F4] p-1">
          <button
            type="button"
            onClick={() => handleChoose('en')}
            className={`min-h-[38px] rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              language === 'en'
                ? 'bg-white text-[#111111] shadow-sm'
                : 'text-[#5A5A5A] hover:text-[#111111]'
            }`}
          >
            English (EN)
          </button>
          <button
            type="button"
            onClick={() => handleChoose(localLanguage)}
            className={`min-h-[38px] rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              language === localLanguage
                ? 'bg-white text-[#111111] shadow-sm'
                : 'text-[#5A5A5A] hover:text-[#111111]'
            }`}
          >
            {localOption.nativeName} ({localOption.shortCode})
          </button>
        </div>

        {/* Optional quick selector for other regions */}
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {LANGUAGES.filter((l) => l.code !== 'en' && l.code !== localLanguage).map((opt) => (
            <button
              key={opt.code}
              type="button"
              onClick={() => handleChoose(opt.code)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium border transition-colors cursor-pointer ${
                language === opt.code
                  ? 'border-[#111111] bg-[#111111] text-white'
                  : 'border-[#E4E4E4] bg-white text-[#444444] hover:border-[#111111]/40'
              }`}
            >
              {opt.nativeName}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const isEnglish = language === 'en';

  return (
    <div ref={containerRef} className="relative shrink-0">
      <div className="inline-flex items-center rounded-full bg-white/95 backdrop-blur-sm p-1 shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-black/5">
        {/* Primary 1-click toggle between English and visitor's local language */}
        <button
          type="button"
          onClick={toggleEnglishLocal}
          aria-label={isEnglish ? t.nav.toggleToLocal : t.nav.toggleToEnglish}
          title={`${isEnglish ? localOption.nativeName : 'English'} (${locationLabel})`}
          className="inline-flex items-center gap-1.5 rounded-full pl-2.5 pr-2 py-1.5 text-[11.5px] font-semibold text-[#111111] hover:bg-neutral-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
        >
          <Globe className="w-3.5 h-3.5 text-[#555555] shrink-0" aria-hidden="true" />
          <span
            className={`px-1.5 py-0.5 rounded-full transition-colors ${
              isEnglish ? 'bg-[#0D0D0D] text-white' : 'text-[#555555]'
            }`}
          >
            EN
          </span>
          <span
            className={`px-1.5 py-0.5 rounded-full transition-colors ${
              !isEnglish ? 'bg-[#0D0D0D] text-white' : 'text-[#555555]'
            }`}
          >
            {localOption.shortCode}
          </span>
        </button>

        {/* Subtle chevron to switch local language if desired */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-haspopup="listbox"
          aria-label={t.nav.chooseLanguage}
          className="inline-flex items-center justify-center w-7 h-7 rounded-full text-[#444444] hover:bg-neutral-100 hover:text-[#111111] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
        >
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 ${
              menuOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Compact Language Picker Popover */}
      {menuOpen && (
        <div
          role="listbox"
          aria-label={t.nav.chooseLanguage}
          className="absolute right-0 mt-2 w-56 rounded-2xl bg-white p-1.5 shadow-[0_14px_38px_rgba(0,0,0,0.16)] border border-black/8 z-50"
        >
          <div className="px-2.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.04em] text-[#777777] flex items-center justify-between">
            <span>{t.nav.chooseLanguage}</span>
            <span className="font-normal normal-case text-[#8A8A8A]">{locationLabel}</span>
          </div>
          <div className="max-h-64 overflow-y-auto space-y-0.5">
            {LANGUAGES.map((opt) => {
              const active = language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => handleChoose(opt.code)}
                  className={`w-full flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#F4F4F4] font-semibold text-[#111111]'
                      : 'text-[#333333] hover:bg-[#F8F8F8]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="truncate">{opt.nativeName}</div>
                    <div className="text-[10.5px] font-normal text-[#777777] truncate">
                      {opt.regionHint}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[10.5px] font-semibold text-[#777777]">
                      {opt.shortCode}
                    </span>
                    {active && <Check className="w-3.5 h-3.5 text-[#145A40]" aria-hidden="true" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
