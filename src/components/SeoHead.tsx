import { useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGES, type LanguageCode } from '../i18n/translations';
import { getRouteByPath } from '../data/seoRoutes';

interface SeoHeadProps {
  currentPath: string;
}

const LOCALE_MAP: Record<LanguageCode, string> = {
  en: 'en_UG',
  lg: 'lg_UG',
  sw: 'sw_KE',
  fr: 'fr_FR',
  es: 'es_ES',
  de: 'de_DE',
  pt: 'pt_BR',
  nl: 'nl_NL',
  it: 'it_IT',
  ar: 'ar_AR',
};

const SEO_TITLES: Record<LanguageCode, string> = {
  en: 'Kaweesa Children’s Ministries – Uganda Children’s Charity',
  lg: 'Kaweesa Children’s Ministries – Obuyambi bw’Abaana mu Uganda',
  sw: 'Kaweesa Children’s Ministries – Shirika la Watoto Uganda',
  fr: 'Kaweesa Children’s Ministries – Association Enfance Ouganda',
  es: 'Kaweesa Children’s Ministries – Caridad Infantil en Uganda',
  de: 'Kaweesa Children’s Ministries – Kinderhilfswerk in Uganda',
  pt: 'Kaweesa Children’s Ministries – Caridade Infantil em Uganda',
  nl: 'Kaweesa Children’s Ministries – Kinderhulp in Oeganda',
  it: 'Kaweesa Children’s Ministries – Carità per Bambini in Uganda',
  ar: 'مؤسسة كاويسا لخدمة الأطفال – جمعية خيرية في أوغندا',
};

const SEO_DESCRIPTIONS: Record<LanguageCode, string> = {
  en: 'Support orphans, street children, elderly mothers & disabled people in Wakiso District, Uganda with food, medicine, education & shelter. Donate today.',
  lg: 'Wagira bamulekwa, abaana b’oku nguudo, bamaama abakadde n’abalina obulemu mu Wakiso, Uganda n’emmere, eddagala, obuyigirize n’obusulo.',
  sw: 'Saidia yatima, watoto wa mitaani, akina mama wazee na wenye ulemavu katika Wilaya ya Wakiso, Uganda kwa chakula, dawa, elimu na makazi salama.',
  fr: 'Soutenez les orphelins, enfants des rues, mères âgées et personnes handicapées à Wakiso, Ouganda : nourriture, soins, éducation et abri sûr.',
  es: 'Apoya a huérfanos, niños de la calle, madres ancianas y personas con discapacidad en Wakiso, Uganda con comida, medicina, educación y refugio.',
  de: 'Unterstützen Sie Waisen, Straßenkinder, ältere Mütter & Menschen mit Behinderungen in Wakiso, Uganda mit Nahrung, Medizin, Bildung & Schutz.',
  pt: 'Apoie órfãos, crianças de rua, mães idosas e pessoas com deficiência em Wakiso, Uganda com alimentação, saúde, educação e abrigo seguro.',
  nl: 'Steun wezen, straatkinderen, oudere moeders en mensen met een beperking in Wakiso, Oeganda met voedsel, zorg, onderwijs en onderdak.',
  it: 'Sostieni orfani, bambini di strada, madri anziane e persone con disabilità a Wakiso, Uganda con cibo, cure mediche, istruzione e rifugio.',
  ar: 'ادعم الأيتام وأطفال الشوارع والأمهات المسنات وذوي الإعاقة في مقاطعة واكيسو بأوغندا بالغذاء والدواء والتعليم والمأوى الآمن.',
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, extra?: Record<string, string>) {
  const selector = extra
    ? `link[rel="${rel}"]${Object.entries(extra)
        .map(([k, v]) => `[${k}="${v}"]`)
        .join('')}`
    : `link[rel="${rel}"]`;
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (extra) {
      for (const [k, v] of Object.entries(extra)) {
        el.setAttribute(k, v);
      }
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead({ currentPath }: SeoHeadProps) {
  const { language } = useLanguage();

  useEffect(() => {
    const origin = window.location.origin;
    const rootUrl = `${origin}/`;
    const route = getRouteByPath(currentPath);
    const baseUrl = route.path === '/' ? rootUrl : `${origin}${route.path}`;
    const canonicalUrl = language === 'en' ? baseUrl : `${baseUrl}?lang=${language}`;
    const absoluteOgImage = `${origin}/assets/og-share-card.jpg`;
    const absoluteLogo = `${origin}/assets/kcm-logo-transparent.png`;

    const isHome = route.path === '/';
    const title = isHome
      ? SEO_TITLES[language] || SEO_TITLES.en
      : route.title;
    const description = isHome
      ? SEO_DESCRIPTIONS[language] || SEO_DESCRIPTIONS.en
      : route.description;
    const locale = LOCALE_MAP[language] || 'en_UG';

    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', absoluteOgImage);
    upsertMeta('property', 'og:locale', locale);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', absoluteOgImage);

    // Self-referencing canonical URL + distinct crawlable multilingual hreflang URLs
    upsertLink('canonical', canonicalUrl);
    upsertLink('alternate', baseUrl, { hreflang: 'x-default' });
    for (const lang of LANGUAGES) {
      const langHref = lang.code === 'en' ? baseUrl : `${baseUrl}?lang=${lang.code}`;
      upsertLink('alternate', langHref, { hreflang: lang.code });
    }

    // Update or remove BreadcrumbList JSON-LD for sub-pages
    let breadcrumbEl = document.getElementById('kcm-breadcrumb-ld') as HTMLScriptElement | null;
    if (!isHome) {
      if (!breadcrumbEl) {
        breadcrumbEl = document.createElement('script');
        breadcrumbEl.id = 'kcm-breadcrumb-ld';
        breadcrumbEl.type = 'application/ld+json';
        document.head.appendChild(breadcrumbEl);
      }
      breadcrumbEl.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: rootUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: route.breadcrumbName,
            item: canonicalUrl,
          },
        ],
      });
    } else if (breadcrumbEl) {
      breadcrumbEl.remove();
    }

    // Hydrate root Organization/WebSite JSON-LD with absolute origin URLs
    const ldEl = document.getElementById('kcm-structured-data');
    if (ldEl && ldEl.textContent) {
      try {
        const parsed = JSON.parse(ldEl.textContent);
        if (Array.isArray(parsed['@graph'])) {
          parsed['@graph'] = parsed['@graph'].map((node: Record<string, unknown>) => {
            const id = typeof node['@id'] === 'string' ? node['@id'] : '';
            if (id === '#organization' || id.endsWith('#organization')) {
              return {
                ...node,
                '@id': `${rootUrl}#organization`,
                url: rootUrl,
                logo: {
                  '@type': 'ImageObject',
                  url: absoluteLogo,
                },
                image: absoluteOgImage,
              };
            }
            if (id === '#website' || id.endsWith('#website')) {
              return {
                ...node,
                '@id': `${rootUrl}#website`,
                url: rootUrl,
                publisher: { '@id': `${rootUrl}#organization` },
              };
            }
            if (id === '#programs' || id.endsWith('#programs')) {
              return {
                ...node,
                '@id': `${origin}/programs#programs`,
                url: `${origin}/programs`,
              };
            }
            if (id === '#faq' || id.endsWith('#faq')) {
              return {
                ...node,
                '@id': `${origin}/faq#faq`,
                url: `${origin}/faq`,
              };
            }
            return node;
          });
          ldEl.textContent = JSON.stringify(parsed);
        }
      } catch {
        // Preserve static JSON-LD if parsing fails
      }
    }
  }, [language, currentPath]);

  return null;
}
