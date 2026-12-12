import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  LANGUAGES,
  getLanguageOption,
  getTranslations,
  type LanguageCode,
  type LanguageOption,
  type LocalizedContent,
} from './translations';

type NonEnglishLanguage = Exclude<LanguageCode, 'en'>;

const STORAGE_LANG_KEY = 'kcm_active_lang';
const STORAGE_LOCAL_KEY = 'kcm_local_lang';

const SUPPORTED_NON_EN: NonEnglishLanguage[] = [
  'lg',
  'sw',
  'fr',
  'es',
  'de',
  'pt',
  'nl',
  'it',
  'ar',
];

function isValidLang(code: string | null): code is LanguageCode {
  return Boolean(code && LANGUAGES.some((l) => l.code === code));
}

function isNonEnglish(code: string | null): code is NonEnglishLanguage {
  return Boolean(code && SUPPORTED_NON_EN.includes(code as NonEnglishLanguage));
}

function detectLanguageFromTimeZone(tz: string): {
  lang: NonEnglishLanguage | null;
  locationLabel: string | null;
} {
  if (!tz) return { lang: null, locationLabel: null };

  if (tz === 'Africa/Kampala') {
    return { lang: 'lg', locationLabel: 'Uganda' };
  }
  if (
    tz === 'Africa/Nairobi' ||
    tz === 'Africa/Dar_es_Salaam' ||
    tz === 'Africa/Kigali' ||
    tz === 'Africa/Bujumbura'
  ) {
    return { lang: 'sw', locationLabel: 'East Africa' };
  }
  if (
    tz === 'Europe/Paris' ||
    tz === 'Europe/Brussels' ||
    tz === 'Europe/Luxembourg' ||
    tz === 'Europe/Monaco' ||
    tz === 'Africa/Kinshasa' ||
    tz === 'Africa/Abidjan' ||
    tz === 'Africa/Dakar' ||
    tz === 'Africa/Douala' ||
    tz === 'Africa/Libreville' ||
    tz === 'Africa/Brazzaville' ||
    tz === 'Africa/Algiers' ||
    tz === 'Africa/Tunis' ||
    tz === 'Africa/Casablanca' ||
    tz === 'America/Montreal'
  ) {
    return { lang: 'fr', locationLabel: tz.split('/')[1]?.replace(/_/g, ' ') || 'Francophone' };
  }
  if (
    tz === 'Europe/Madrid' ||
    tz === 'Atlantic/Canary' ||
    tz.startsWith('America/Argentina') ||
    tz === 'America/Mexico_City' ||
    tz === 'America/Monterrey' ||
    tz === 'America/Cancun' ||
    tz === 'America/Tijuana' ||
    tz === 'America/Bogota' ||
    tz === 'America/Lima' ||
    tz === 'America/Santiago' ||
    tz === 'America/Caracas' ||
    tz === 'America/Guatemala' ||
    tz === 'America/Costa_Rica' ||
    tz === 'America/Panama' ||
    tz === 'America/Santo_Domingo' ||
    tz === 'America/Havana' ||
    tz === 'America/La_Paz' ||
    tz === 'America/Asuncion' ||
    tz === 'America/Montevideo' ||
    tz === 'America/Guayaquil'
  ) {
    return { lang: 'es', locationLabel: tz.split('/').pop()?.replace(/_/g, ' ') || 'Spanish' };
  }
  if (tz === 'Europe/Berlin' || tz === 'Europe/Vienna' || tz === 'Europe/Zurich') {
    return { lang: 'de', locationLabel: tz.split('/')[1]?.replace(/_/g, ' ') || 'DACH' };
  }
  if (
    tz === 'America/Sao_Paulo' ||
    tz === 'America/Fortaleza' ||
    tz === 'America/Recife' ||
    tz === 'America/Manaus' ||
    tz === 'America/Bahia' ||
    tz === 'Europe/Lisbon' ||
    tz === 'Africa/Luanda' ||
    tz === 'Africa/Maputo'
  ) {
    return { lang: 'pt', locationLabel: tz.split('/')[1]?.replace(/_/g, ' ') || 'Lusophone' };
  }
  if (tz === 'Europe/Amsterdam') {
    return { lang: 'nl', locationLabel: 'Netherlands' };
  }
  if (tz === 'Europe/Rome') {
    return { lang: 'it', locationLabel: 'Italy' };
  }
  if (
    tz === 'Asia/Riyadh' ||
    tz === 'Asia/Dubai' ||
    tz === 'Asia/Qatar' ||
    tz === 'Asia/Kuwait' ||
    tz === 'Asia/Amman' ||
    tz === 'Asia/Beirut' ||
    tz === 'Asia/Baghdad' ||
    tz === 'Africa/Cairo'
  ) {
    return { lang: 'ar', locationLabel: tz.split('/')[1]?.replace(/_/g, ' ') || 'MENA' };
  }

  return { lang: null, locationLabel: null };
}

function detectVisitorLocalLanguage(): {
  localLang: NonEnglishLanguage;
  locationLabel: string;
} {
  try {
    // 1. Check IANA timezone first so a visitor physically in Uganda / France / Spain / Kenya
    //    with an English browser still gets their location's local language paired with English.
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const tzMatch = detectLanguageFromTimeZone(tz);
    if (tzMatch.lang) {
      return {
        localLang: tzMatch.lang,
        locationLabel: tzMatch.locationLabel || getLanguageOption(tzMatch.lang).regionHint,
      };
    }

    // 2. Check browser preferred languages for any supported non-English language.
    const browserLangs =
      typeof navigator !== 'undefined'
        ? [...(navigator.languages || []), navigator.language].filter(Boolean)
        : [];
    for (const raw of browserLangs) {
      const base = raw.toLowerCase().split('-')[0];
      if (isNonEnglish(base)) {
        return {
          localLang: base,
          locationLabel: getLanguageOption(base).regionHint,
        };
      }
    }
  } catch {
    // Ignore restricted environment errors
  }

  // 3. Default paired local language when visitor is in an English-speaking country:
  //    Luganda (Uganda — where Kaweesa Children's Ministries serves).
  return { localLang: 'lg', locationLabel: 'Uganda' };
}

interface LanguageContextValue {
  language: LanguageCode;
  localLanguage: NonEnglishLanguage;
  locationLabel: string;
  currentOption: LanguageOption;
  localOption: LanguageOption;
  t: LocalizedContent;
  setLanguage: (lang: LanguageCode) => void;
  toggleEnglishLocal: () => void;
  selectLocalLanguage: (lang: NonEnglishLanguage) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readUrlLanguage(): LanguageCode | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (isValidLang(paramLang)) return paramLang;
  } catch {
    // Ignore URL parsing issues
  }
  return null;
}

function syncUrlLanguage(next: LanguageCode) {
  try {
    const url = new URL(window.location.href);
    if (next === 'en') {
      url.searchParams.delete('lang');
    } else {
      url.searchParams.set('lang', next);
    }
    const nextUrl = `${url.pathname}${url.search}${url.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextUrl !== currentUrl) {
      window.history.replaceState({}, '', nextUrl);
    }
  } catch {
    // Ignore history restrictions
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const detected = useMemo(() => detectVisitorLocalLanguage(), []);

  const [localLanguage, setLocalLanguage] = useState<NonEnglishLanguage>(() => {
    const urlLang = readUrlLanguage();
    if (urlLang && isNonEnglish(urlLang)) return urlLang;
    try {
      const savedLocal = localStorage.getItem(STORAGE_LOCAL_KEY);
      if (isNonEnglish(savedLocal)) return savedLocal;
    } catch {
      // Ignore storage access errors
    }
    return detected.localLang;
  });

  const [language, setLanguageState] = useState<LanguageCode>(() => {
    const urlLang = readUrlLanguage();
    if (urlLang) return urlLang;
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (isValidLang(saved)) return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'en';
  });

  const setLanguage = (next: LanguageCode) => {
    setLanguageState(next);
    syncUrlLanguage(next);
    if (next !== 'en') {
      setLocalLanguage(next);
      try {
        localStorage.setItem(STORAGE_LOCAL_KEY, next);
      } catch {
        // Ignore
      }
    }
    try {
      localStorage.setItem(STORAGE_LANG_KEY, next);
    } catch {
      // Ignore
    }
  };

  const selectLocalLanguage = (nextLocal: NonEnglishLanguage) => {
    setLocalLanguage(nextLocal);
    setLanguageState(nextLocal);
    syncUrlLanguage(nextLocal);
    try {
      localStorage.setItem(STORAGE_LOCAL_KEY, nextLocal);
      localStorage.setItem(STORAGE_LANG_KEY, nextLocal);
    } catch {
      // Ignore
    }
  };

  const toggleEnglishLocal = () => {
    const next: LanguageCode = language === 'en' ? localLanguage : 'en';
    setLanguageState(next);
    syncUrlLanguage(next);
    try {
      localStorage.setItem(STORAGE_LANG_KEY, next);
    } catch {
      // Ignore
    }
  };

  const currentOption = useMemo(() => getLanguageOption(language), [language]);
  const localOption = useMemo(() => getLanguageOption(localLanguage), [localLanguage]);
  const t = useMemo(() => getTranslations(language), [language]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = currentOption.dir || 'ltr';
  }, [language, currentOption.dir]);

  useEffect(() => {
    const handlePopState = () => {
      const urlLang = readUrlLanguage();
      if (urlLang) {
        setLanguageState(urlLang);
        if (isNonEnglish(urlLang)) setLocalLanguage(urlLang);
      } else {
        setLanguageState('en');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      localLanguage,
      locationLabel:
        localLanguage === detected.localLang ? detected.locationLabel : localOption.regionHint,
      currentOption,
      localOption,
      t,
      setLanguage,
      toggleEnglishLocal,
      selectLocalLanguage,
    }),
    [language, localLanguage, detected, currentOption, localOption, t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
