import { useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGES, type LanguageCode } from '../i18n/translations';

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

export function SeoHead() {
  const { language } = useLanguage();

  useEffect(() => {
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${window.location.pathname}`;
    const absoluteOgImage = `${origin}/assets/og-share-card.jpg`;
    const absoluteLogo = `${origin}/assets/kcm-logo-transparent.png`;

    const title = SEO_TITLES[language] || SEO_TITLES.en;
    const description = SEO_DESCRIPTIONS[language] || SEO_DESCRIPTIONS.en;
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

    // Canonical URL + Multilingual hreflang alternates
    upsertLink('canonical', canonicalUrl);
    upsertLink('alternate', canonicalUrl, { hreflang: 'x-default' });
    for (const lang of LANGUAGES) {
      upsertLink('alternate', canonicalUrl, { hreflang: lang.code });
    }

    // Hydrate JSON-LD with absolute origin URLs so crawlers resolve @id, url, logo & image cleanly
    const ldEl = document.getElementById('kcm-structured-data');
    if (ldEl && ldEl.textContent) {
      try {
        const parsed = JSON.parse(ldEl.textContent);
        if (Array.isArray(parsed['@graph'])) {
          parsed['@graph'] = parsed['@graph'].map((node: Record<string, unknown>) => {
            if (node['@id'] === '#organization' || node['@id'] === `${canonicalUrl}#organization`) {
              return {
                ...node,
                '@id': `${canonicalUrl}#organization`,
                url: canonicalUrl,
                logo: {
                  '@type': 'ImageObject',
                  url: absoluteLogo,
                },
                image: absoluteOgImage,
              };
            }
            if (node['@id'] === '#website' || node['@id'] === `${canonicalUrl}#website`) {
              return {
                ...node,
                '@id': `${canonicalUrl}#website`,
                url: canonicalUrl,
                publisher: { '@id': `${canonicalUrl}#organization` },
              };
            }
            if (node['@id'] === '#programs' || node['@id'] === `${canonicalUrl}#programs`) {
              return {
                ...node,
                '@id': `${canonicalUrl}#programs`,
                url: `${canonicalUrl}#our-programs`,
              };
            }
            if (node['@id'] === '#faq' || node['@id'] === `${canonicalUrl}#faq`) {
              return {
                ...node,
                '@id': `${canonicalUrl}#faq`,
                url: `${canonicalUrl}#faq`,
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
  }, [language]);

  return null;
}
