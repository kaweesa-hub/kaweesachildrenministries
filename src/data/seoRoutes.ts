export interface SeoRoute {
  path: string;
  sectionId: string;
  breadcrumbName: string;
  title: string;
  description: string;
  priority: string;
  changefreq: 'weekly' | 'monthly';
}

export const SITE_ORIGIN = 'https://www.kaweesachildrenministries.org';

export const SEO_ROUTES: SeoRoute[] = [
  {
    path: '/',
    sectionId: 'home',
    breadcrumbName: 'Home',
    title: 'Kaweesa Children’s Ministries – Uganda Children’s Charity',
    description:
      'Support orphans, street children, elderly mothers & disabled people in Wakiso District, Uganda with food, medicine, education & shelter. Donate today.',
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    path: '/about',
    sectionId: 'about-us',
    breadcrumbName: 'About Us',
    title: 'About Kaweesa Children’s Ministries – Wakiso, Uganda',
    description:
      'Meet Kaweesa Children’s Ministries, founded by Kaweesa Medard in Wakiso District, Uganda to stand with orphans, street children, elderly mothers & disabled people.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/mission',
    sectionId: 'our-mission',
    breadcrumbName: 'Our Mission',
    title: 'Our Christian Mission – Kaweesa Children’s Ministries',
    description:
      'Discover how Kaweesa Children’s Ministries shares Christ-centered love, dignity, and daily care with vulnerable children and families in Wakiso District, Uganda.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/programs',
    sectionId: 'our-programs',
    breadcrumbName: 'Our Programs',
    title: 'Core Charity Programs – Kaweesa Children’s Ministries',
    description:
      'Explore our six community programs in Wakiso District, Uganda: education, daily meals, safe shelter, medicine, elderly mothers & disability care, and faith.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/projects-2027',
    sectionId: 'projects-2027',
    breadcrumbName: '2027 Projects',
    title: '2027 Outreach Projects – Kaweesa Children’s Ministries',
    description:
      'Partner with our 2027 outreach in Uganda: hospital visits for expectant mothers alone, elderly care, street children outreach, and care for disabled children.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/proposal-2027',
    sectionId: 'proposal-2027',
    breadcrumbName: '2027 Annual Proposal',
    title: '2027 Annual Proposal (PDF) – Kaweesa Children’s Ministries',
    description:
      'View and download the original 11-page Kaweesa Children’s Ministries – 2027 Annual Organizational and Funding Proposal PDF for Wakiso District, Uganda.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/stories',
    sectionId: 'stories-of-hope',
    breadcrumbName: 'Stories of Hope',
    title: 'Stories of Hope – Kaweesa Children’s Ministries',
    description:
      'Read real stories of hope and transformation among orphans, schoolchildren, elderly mothers, and families served by Kaweesa Children’s Ministries in Uganda.',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    path: '/impact',
    sectionId: 'our-impact',
    breadcrumbName: 'Our Impact',
    title: 'Community Impact in Uganda – Kaweesa Children’s Charity',
    description:
      'See how donor support brings direct, accountable impact to vulnerable children, elderly mothers, and people with disabilities in Wakiso District, Uganda.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/transparency',
    sectionId: 'transparency',
    breadcrumbName: 'Transparency & URSB',
    title: 'Legal Registration & Transparency – URSB 80034726846345',
    description:
      'Verify official Uganda URSB registration (No. 80034726846345) for KAWEESA CHILDREN\'S MINISTRY LIMITED, incorporated 14 December 2023 as a nonprofit.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/urgent-needs',
    sectionId: 'urgent-needs',
    breadcrumbName: 'Donate & Urgent Needs',
    title: 'Donate & Urgent Needs – Kaweesa Children’s Ministries',
    description:
      'Give today via PayPal or Equity Bank Uganda to fund urgent food, medicine, schooling, and safe shelter for vulnerable children in Wakiso District, Uganda.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/faq',
    sectionId: 'faq',
    breadcrumbName: 'FAQs',
    title: 'Donor & Charity FAQs – Kaweesa Children’s Ministries',
    description:
      'Answers to common questions about Kaweesa Children’s Ministries URSB charity registration, Wakiso District outreach, 2027 projects, and how to donate safely.',
    priority: '0.8',
    changefreq: 'monthly',
  },
];

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

export function getRouteByPath(pathname: string): SeoRoute {
  const normalized = normalizePathname(pathname);
  return SEO_ROUTES.find((r) => r.path === normalized) || SEO_ROUTES[0];
}

export function getPathBySectionId(sectionId: string): string {
  const cleanId = sectionId.replace(/^#/, '');
  const found = SEO_ROUTES.find((r) => r.sectionId === cleanId);
  return found ? found.path : '/';
}
