export interface ProgramItem {
  id: string;
  title: string;
  titleLines?: string[];
  description: string;
  fullDescription: string;
  highlights: string[];
  focusArea: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  featured: boolean;
  row: 1 | 2;
  showLearnMore: boolean;
}

export interface StoryItem {
  id: string;
  name: string;
  location: string;
  category: string;
  summary: string;
  fullStory: string[];
  programSupported: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  tall: boolean;
}

export interface ImpactMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
  iconType: 'children' | 'countries' | 'communities' | 'meals';
}

export interface UrgentNeedItem {
  id: string;
  title: string;
  category: string;
  description: string;
  ctaLabel: string;
  iconType: 'food' | 'medicine' | 'education' | 'shelter';
}

export interface TransparencyPillar {
  id: string;
  title: string;
  body: string;
  bulletPoints?: string[];
}

export interface Project2027Item {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  focusPoints: string[];
  ctaLabel: string;
  iconType: 'mothers' | 'elderly' | 'street' | 'disabled';
}

export const HERO_IMAGE = '/assets/optimized/hero-wakiso-child.webp';
export const MINISTRY_LOGO = '/assets/kcm-logo-transparent.png';

export const PROPOSAL_2027_PDF = {
  title: 'Kaweesa Children’s Ministries – 2027 Annual Organizational and Funding Proposal',
  shortTitle: '2027 Annual Proposal',
  url: '/assets/aistudio/Kaweesa_Childrens_Ministries_2027_Annual_Proposal_424525e3.pdf',
  downloadFilename: 'Kaweesa-Childrens-Ministries-2027-Annual-Proposal.pdf',
  pageCount: 11,
  fiscalYear: 'Fiscal Year 2027',
};

export const REGISTRATION_INFO = {
  legalName: "KAWEESA CHILDREN'S MINISTRY LIMITED",
  entityType: 'Limited By Guarantee Without Share Capital',
  registrationNumber: '80034726846345',
  incorporationDate: '14 December 2023',
  issuingAuthority: 'Uganda Registration Services Bureau (URSB)',
  statute: 'Section 18(3) of the Companies Act 2012, Republic of Uganda',
  registrarName: 'Katto Ambrose, Registrar of Companies',
  certificateImage: '/assets/optimized/ursb-certificate-incorporation-80034726846345.webp',
};

export const MEMORANDUM_ARTICLES_PDF = {
  title: 'Memorandum and Articles of Association',
  fullTitle: "Memorandum and Articles of Association — KAWEESA CHILDREN'S MINISTRY LIMITED",
  description:
    'Official Memorandum and Articles of Association of Kaweesa Children’s Ministry Limited, certified by the Uganda Registration Services Bureau (URSB) on 14 December 2023.',
  url: '/assets/aistudio/Registration_documents_73ae4eb2.pdf',
  downloadFilename:
    'Kaweesa-Childrens-Ministry-Limited-Memorandum-and-Articles-of-Association.pdf',
  pageCount: 19,
  certifiedDate: '14 December 2023',
  issuingAuthority: 'Uganda Registration Services Bureau (URSB)',
  registrarName: 'Katto Ambrose, Registrar of Companies',
};

export const MINISTRY_CONTACT = {
  name: 'Kaweesa Children’s Ministries',
  founder: 'Kaweesa Medard',
  location: 'Wakiso District, Uganda',
  email: 'kaweesaministries@gmail.com',
  whatsappDisplay: '+256 772 477 774',
  whatsappNumber: '256772477774',
  hours: 'Monday – Saturday · 8:00 AM – 6:00 PM EAT',
  googleBusinessProfileUrl: 'https://share.google/OM7VuLxJxibCSLFoP',
};

export interface WhatsAppTemplate {
  id: string;
  label: string;
  message: string;
}

export const WHATSAPP_DEFAULT_MESSAGE =
  'Hello Kaweesa Children’s Ministries! I visited kaweesachildrenministries.org and would love to connect about supporting vulnerable children, elderly mothers, and families in Wakiso District, Uganda.';

export const WHATSAPP_TEMPLATES: WhatsAppTemplate[] = [
  {
    id: 'donate',
    label: 'Donate & Support',
    message:
      'Hello Kaweesa Children’s Ministries! I would like to make a donation to help provide food, medicine, education, or safe shelter for vulnerable children in Wakiso District, Uganda. Please share how I can best help today.',
  },
  {
    id: 'projects-2027',
    label: '2027 Projects',
    message:
      'Hello Kaweesa Children’s Ministries! I read about your 2027 projects (expectant mothers alone in hospitals, elderly care, street children, and disabled children) and would love to partner with you.',
  },
  {
    id: 'prayer',
    label: 'Prayer & Updates',
    message:
      'Hello Kaweesa Children’s Ministries! I visited your website and would love to pray with your team and receive updates about your outreach in Wakiso District, Uganda.',
  },
  {
    id: 'inquiry',
    label: 'General Question',
    message: WHATSAPP_DEFAULT_MESSAGE,
  },
];

export function buildWhatsAppUrl(message: string = WHATSAPP_DEFAULT_MESSAGE): string {
  const encoded = encodeURIComponent(message.trim() || WHATSAPP_DEFAULT_MESSAGE);
  return `https://wa.me/${MINISTRY_CONTACT.whatsappNumber}?text=${encoded}`;
}

export interface SocialLinkItem {
  id: 'instagram' | 'facebook' | 'threads';
  label: string;
  handle: string;
  url: string;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@kaweesamedard',
    url: 'https://www.instagram.com/kaweesamedard?knvt=MzVpdnlnczFybWs1&utm_source=qr',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'Kaweesa Children’s Ministries',
    url: 'https://www.facebook.com/share/1CgvxV4CyP/?mibextid=wwXIfr',
  },
  {
    id: 'threads',
    label: 'Threads',
    handle: '@kaweesamedard',
    url: 'https://www.threads.com/@kaweesamedard?igshid=NTc4MTIwNjQ2YQ==',
  },
];

export const DONATION_CHANNELS = {
  paypalDisplay: 'paypal.me/Fiona202283',
  paypalUrl: 'https://paypal.me/Fiona202283',
  bank: {
    bankName: 'Equity Bank Uganda Ltd',
    accountName: 'Kaweesa Medard',
    accountNumber: '1011101249360',
    swiftCode: 'EQBLUGKA',
  },
};

export const WHO_ARE_WE_PHOTOS = [
  {
    src: '/assets/optimized/about-humanity-in-action-frame.webp',
    alt: 'Children smiling together behind the red Kaweesa Children’s Ministries Humanity In Action frame in Wakiso District',
    tiltClass: 'rotate-[2.5deg]',
  },
  {
    src: '/assets/optimized/about-child-school-books-supplies.webp',
    alt: 'Smiling child holding newly received school exercise books, pens, and essential hygiene supplies',
    tiltClass: '-rotate-[3deg]',
  },
  {
    src: '/assets/optimized/program-education-schooling-wakiso.webp',
    alt: 'Children gathered outdoors holding stacks of school notebooks, stationery, and care packages',
    tiltClass: 'rotate-[2.5deg]',
  },
  {
    src: '/assets/optimized/about-girls-ministry-fellowship.webp',
    alt: 'Two joyful young girls smiling warmly together outdoors during ministry fellowship',
    tiltClass: '-rotate-[3deg]',
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'education-support',
    title: 'Education & Schooling',
    description:
      'Equipping orphans and vulnerable children in Wakiso District with school fees, uniforms, books, and loving academic mentorship.',
    fullDescription:
      'Education opens a pathway out of poverty. Kaweesa Children’s Ministries helps orphaned, street-connected, and vulnerable children in Wakiso District enroll and remain in school by supporting tuition, uniforms, exercise books, and caring encouragement.',
    highlights: [
      'School fees, uniforms, shoes, and stationery for vulnerable pupils',
      'Literacy encouragement for children re-entering formal schooling',
      'Ongoing mentorship from local Christian educators and caregivers',
    ],
    focusArea: 'Wakiso District, Uganda · Education Support',
    image: '/assets/optimized/program-education-schooling-wakiso.webp',
    imageAlt: 'Children in Wakiso District holding stacks of school exercise books, stationery, and care packages',
    imagePosition: 'object-[50%_28%]',
    featured: true,
    row: 1,
    showLearnMore: true,
  },
  {
    id: 'food-nutrition',
    title: 'Food & Daily Meals',
    description:
      'Providing warm meals, staple food baskets, and clean nutrition for hungry children and elderly mothers.',
    fullDescription:
      'No child should go to sleep hungry. Our Food & Daily Meals outreach serves nourishing meals and supplies essential maize flour, beans, and household staples to vulnerable families, street children, and elderly mothers caring for orphans.',
    highlights: [
      'Nutritious meals for vulnerable and street-connected children',
      'Staple food parcels for elderly mothers and family caregivers',
      'Clean water and practical household nutrition support',
    ],
    focusArea: 'Wakiso District, Uganda · Hunger Relief',
    image: '/assets/optimized/program-food-daily-meals-uganda.webp',
    imageAlt: 'Smiling young boy holding a boiled egg, bread, and a warm cup of porridge during a Food & Daily Meals outreach',
    featured: false,
    row: 1,
    showLearnMore: false,
  },
  {
    id: 'safe-shelter',
    title: 'Safe Shelter',
    description:
      'Offering protective shelter, bedding, and family-centered care for orphans and street children.',
    fullDescription:
      'Every child deserves a safe place to rest. We work with local caregivers and community leaders in Wakiso District to assist with safe shelter, basic home repairs, mattresses, blankets, mosquito nets, and protection for orphaned and homeless children.',
    highlights: [
      'Safe care pathways and family support for street-connected youth',
      'Essential bedding, blankets, and mosquito nets',
      'Practical shelter improvements for elderly mothers raising orphans',
    ],
    focusArea: 'Wakiso District, Uganda · Safe Housing',
    image: '/assets/optimized/program-safe-shelter-wakiso.webp',
    imageAlt: 'Young child gently cradling a puppy outdoors in Wakiso District, Uganda',
    imagePosition: 'object-[50%_22%]',
    featured: false,
    row: 1,
    showLearnMore: false,
  },
  {
    id: 'medicine-healthcare',
    title: 'Medicine & Healthcare',
    titleLines: ['Medicine &', 'Healthcare'],
    description:
      'Funding clinic visits, essential medicine, and compassionate care for sick children and elderly mothers.',
    fullDescription:
      'Treatable illnesses should never threaten a child’s future. We help connect vulnerable children, elderly mothers, and people with disabilities in Wakiso District with local clinics, malaria treatment, prescriptions, and essential medical care.',
    highlights: [
      'Prompt malaria treatment, prescriptions, and clinic referrals',
      'Basic hygiene supplies and preventative health guidance',
      'Medical accompaniment for elderly mothers and people with disabilities',
    ],
    focusArea: 'Wakiso District, Uganda · Medical Relief',
    image: '/assets/optimized/program-medicine-healthcare-wheelchair.webp',
    imageAlt: 'Elderly community member seated in a wheelchair wrapped in a warm blanket surrounded by caring ministry supporters outdoors in Wakiso District, Uganda',
    imagePosition: 'object-[50%_24%]',
    featured: false,
    row: 2,
    showLearnMore: false,
  },
  {
    id: 'elderly-disability-care',
    title: 'Elderly Mothers & Disability Care',
    description:
      'Standing beside elderly mothers raising orphans and supporting people with disabilities with dignity, care, and practical daily essentials.',
    fullDescription:
      'Many orphans in Wakiso District are lovingly raised by elderly mothers with limited income, while people living with disabilities often face isolation. Our community care work brings home visits, food relief, medical assistance, and Christian fellowship.',
    highlights: [
      'Home visits, food relief, and clinic care for elderly mothers',
      'Inclusive dignity, mobility support, and practical help for people with disabilities',
      'Consistent prayerful encouragement and neighborly solidarity',
    ],
    focusArea: 'Wakiso District, Uganda · Vulnerable Care',
    image: '/assets/optimized/program-elderly-mothers-care-uganda.webp',
    imageAlt: 'Portrait of an elderly mother in a blue floral Gomesi dress and glasses in Wakiso District, Uganda',
    imagePosition: 'object-[50%_26%]',
    featured: true,
    row: 2,
    showLearnMore: true,
  },
  {
    id: 'christian-fellowship',
    title: 'Faith & Hope',
    description:
      'Sharing God’s love through Bible stories, joyful fellowship, counseling, and Christ-centered mentorship.',
    fullDescription:
      'At the heart of Kaweesa Children’s Ministries is the love of Jesus Christ. Through fellowship, Scripture, song, and compassionate mentorship, children discover that they are deeply valued, protected, and never forgotten by God.',
    highlights: [
      'Christ-centered Bible clubs, worship, and joyful youth fellowship',
      'Patient encouragement and mentorship for vulnerable and street children',
      'Prayerful community gatherings uniting children, caregivers, and neighbors',
    ],
    focusArea: 'Wakiso District, Uganda · Faith & Mentorship',
    image: '/assets/optimized/program-faith-hope-wakiso.webp',
    imageAlt: 'Smiling young woman holding a handwritten HOPE sign during ministry outreach in Wakiso District, Uganda',
    imagePosition: 'object-[50%_26%]',
    featured: false,
    row: 2,
    showLearnMore: false,
  },
];

export const STORIES: StoryItem[] = [
  {
    id: 'orphan-care-pathway',
    name: 'Supporting Orphaned Children',
    location: 'Wakiso District, Uganda',
    category: 'Orphan Care & Education',
    summary:
      'How we walk alongside orphaned children in Wakiso District—helping with school fees, uniforms, books, and daily meals so loss does not end their education.',
    fullStory: [
      'When a child loses one or both parents, extended family members or elderly grandmothers often step forward with immense love but very limited household income.',
      'Kaweesa Children’s Ministries works directly with caregivers in Wakiso District to help cover school fees, uniforms, books, and regular staple food support so children can remain in school and feel secure.',
      'To protect children’s privacy and dignity, real personal stories and field photographs are published only after explicit caregiver consent and safeguarding review.',
    ],
    programSupported: 'Education & Schooling',
    image: '/assets/optimized/story-orphaned-children-education.webp',
    imageAlt: 'Smiling young boy in a blue primary school shirt reading Education Is Light outdoors in Wakiso District',
    imagePosition: 'object-[50%_24%]',
    tall: true,
  },
  {
    id: 'street-outreach-pathway',
    name: 'Reaching Street-Connected Youth',
    location: 'Wakiso District, Uganda',
    category: 'Street Children Outreach',
    summary:
      'How patient street outreach meets children facing hunger and homelessness with warm meals, safe listening, medical help, and pathways back into caring environments.',
    fullStory: [
      'Severe poverty and family hardship push vulnerable children into trading centers and streets in search of daily food and survival.',
      'Our ministry approaches street-connected children with patience, dignity, and Christ-like compassion—offering warm meals, basic medical attention, and safe guidance toward shelter and schooling.',
      'Verified outreach updates are shared transparently with supporters while upholding strict child safeguarding standards.',
    ],
    programSupported: 'Safe Shelter',
    image: '/assets/optimized/story-street-youth-warm-meals.webp',
    imageAlt: 'Young child sitting on the grass enjoying a warm plate of rice during a community meal outreach',
    imagePosition: 'object-[50%_26%]',
    tall: false,
  },
  {
    id: 'elderly-mothers-pathway',
    name: 'Standing With Elderly Mothers',
    location: 'Wakiso District, Uganda',
    category: 'Elderly Mothers Care',
    summary:
      'How regular home visits, staple food parcels, and clinic assistance strengthen elderly mothers who are heroically caring for orphaned grandchildren.',
    fullStory: [
      'Across Wakiso District, many aging mothers and grandmothers carry the daily responsibility of feeding, clothing, and raising orphaned children while managing their own health needs.',
      'Kaweesa Children’s Ministries supports elderly mothers with staple food deliveries, medical referrals, bedding, and faithful community fellowship so they never walk alone.',
      'Supporters may contact our founder directly to learn about current household needs and verified outreach updates.',
    ],
    programSupported: 'Elderly Mothers & Disability Care',
    image: '/assets/optimized/story-elderly-mothers-warm-blankets.webp',
    imageAlt: 'Two young children holding newly received warm grey and pink blankets during a ministry care distribution',
    imagePosition: 'object-[50%_32%]',
    tall: true,
  },
  {
    id: 'disability-care-pathway',
    name: 'Inclusive Care & Disability Support',
    location: 'Wakiso District, Uganda',
    category: 'People With Disabilities',
    summary:
      'How we affirm the God-given dignity of children and adults with disabilities through medical care, practical assistance, and welcoming Christian community.',
    fullStory: [
      'People living with disabilities in underserved communities frequently encounter barriers to healthcare, mobility, education, and social inclusion.',
      'Our ministry walks with affected households in Wakiso District to assist with clinic visits, essential medicine, household essentials, and warm participation in community life.',
      'Every life is made in the image of God and deserves dignity, safety, and compassionate support.',
    ],
    programSupported: 'Medicine & Healthcare',
    image: '/assets/optimized/story-disability-inclusive-care.webp',
    imageAlt: 'Young girl tenderly holding a baby sibling outdoors in Wakiso District, Uganda',
    imagePosition: 'object-[50%_20%]',
    tall: false,
  },
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'ursb-registered',
    value: 'Dec 2023',
    label: 'Officially Incorporated (URSB)',
    detail: "Reg. No. 80034726846345 · Kaweesa Children's Ministry Limited (By Guarantee).",
    iconType: 'communities',
  },
  {
    id: 'wakiso-location',
    value: 'Wakiso',
    label: 'District Served in Uganda',
    detail: 'Founded by Kaweesa Medard with direct local ministry presence.',
    iconType: 'countries',
  },
  {
    id: 'groups-served',
    value: '5 Groups',
    label: 'Vulnerable People Served',
    detail: 'Vulnerable children, orphans, street children, elderly mothers & persons with disabilities.',
    iconType: 'children',
  },
  {
    id: 'urgent-pillars',
    value: '4 Pillars',
    label: 'Essential Care Priorities',
    detail: 'Food, medicine, education, and safe shelter delivered with transparency.',
    iconType: 'meals',
  },
];

export const URGENT_NEEDS: UrgentNeedItem[] = [
  {
    id: 'urgent-food',
    title: 'Food & Clean Nutrition',
    category: 'Food',
    description:
      'Daily warm meals, maize flour, beans, and clean drinking water for hungry children, street youth, and elderly mothers.',
    ctaLabel: 'Give for Food',
    iconType: 'food',
  },
  {
    id: 'urgent-medicine',
    title: 'Medicine & Clinic Care',
    category: 'Medicine',
    description:
      'Urgent malaria treatment, prescriptions, clinic visits, and essential health support for sick children and people with disabilities.',
    ctaLabel: 'Give for Medicine',
    iconType: 'medicine',
  },
  {
    id: 'urgent-education',
    title: 'Education & School Supplies',
    category: 'Education',
    description:
      'Term tuition fees, school uniforms, sturdy shoes, exercise books, and pencils so orphaned children stay in class.',
    ctaLabel: 'Give for Education',
    iconType: 'education',
  },
  {
    id: 'urgent-shelter',
    title: 'Safe Shelter & Bedding',
    category: 'Shelter',
    description:
      'Protective housing support, roof repairs, mattresses, blankets, and mosquito nets for vulnerable children and elderly mothers.',
    ctaLabel: 'Give for Shelter',
    iconType: 'shelter',
  },
];

export const TRANSPARENCY_PILLARS: TransparencyPillar[] = [
  {
    id: 'founder',
    title: 'Who Founded the Ministry',
    body: "Kaweesa Children’s Ministries was founded by Kaweesa Medard in Uganda. Legally incorporated on 14 December 2023 as KAWEESA CHILDREN'S MINISTRY LIMITED (Limited By Guarantee Without Share Capital, URSB Registration No. 80034726846345), the ministry operates directly within Wakiso District with local, hands-on leadership.",
  },
  {
    id: 'why-established',
    title: 'Why the Ministry Was Established',
    body: 'The ministry was established in direct response to the urgent, everyday hardships witnessed in Wakiso District—where orphaned and street-connected children lacked reliable meals, schooling, medical care, and safe shelter, while elderly mothers and people living with disabilities struggled without consistent community support.',
  },
  {
    id: 'christian-foundation',
    title: 'The Christian Foundation of Our Work',
    body: 'Our ministry is grounded in the Gospel of Jesus Christ and the biblical call in James 1:27 to care for orphans and widows in their distress. We serve with humility, honesty, and unconditional compassion—treating every child, elderly mother, and person with a disability with dignity as a person created in the image of God.',
  },
  {
    id: 'communities-served',
    title: 'The Communities & People We Serve',
    body: 'All outreach is centered in Wakiso District, Uganda, walking directly alongside families and caregivers in underserved local neighborhoods.',
    bulletPoints: [
      'Vulnerable children and orphans needing stability, nutrition, and education',
      'Street-connected children seeking safety, warm meals, and restoration',
      'Elderly mothers caring for orphaned grandchildren or living without support',
      'People living with disabilities needing medical access, inclusion, and daily care',
    ],
  },
  {
    id: 'current-programs',
    title: 'Our Current Programs',
    body: 'Our community work focuses on practical, immediate care alongside long-term encouragement across six core ministry areas:',
    bulletPoints: [
      'Food & daily meal relief for hungry children and elderly households',
      'Medicine, clinic referrals, and essential healthcare assistance',
      'Education support including school fees, uniforms, books, and supplies',
      'Safe shelter support, bedding, elderly mother care, disability inclusion, and Christian fellowship',
    ],
  },
  {
    id: 'how-donations-used',
    title: 'How Donations Are Used',
    body: 'Contributions to Kaweesa Children’s Ministries are directed toward practical frontline care—purchasing staple foods and meals, covering clinic visits and medicine, paying school fees and supplies, supporting safe shelter needs, and sustaining direct outreach in Wakiso District. We do not publish unverified percentages or invented financial projections; supporters can always ask how their designated gift is applied.',
  },
  {
    id: 'child-safeguarding',
    title: 'Our Commitment to Safeguarding Children',
    body: 'Protecting the safety, well-being, and dignity of every child in our care is non-negotiable.',
    bulletPoints: [
      'Zero tolerance for any form of abuse, neglect, exploitation, or mistreatment',
      'Informed consent from parents, guardians, or caregivers before sharing any child’s photograph or personal story',
      'Respectful storytelling that protects children’s privacy, identifying details, and human dignity',
      'Accountable supervision and local community oversight during all ministry activities',
    ],
  },
  {
    id: 'contact-transparency',
    title: 'How Supporters Can Contact Us',
    body: 'We welcome questions, verification inquiries, church partnerships, prayer requests, and direct communication with Founder Kaweesa Medard and our ministry team in Wakiso District, Uganda. Reach us anytime by email or through our contact form.',
  },
];

export const PROJECTS_2027: Project2027Item[] = [
  {
    id: '2027-hospital-mothers',
    number: '01',
    title: 'Hospital Visits for Expectant Mothers Alone',
    subtitle: 'Maternity Ward Presence & Care',
    description:
      'Visiting pregnant mothers in local hospitals and maternity wards who have no family or loved one beside them—offering compassionate presence, prayer, and essential delivery support.',
    focusPoints: [
      'Bedside companionship, encouragement, and prayer for mothers facing childbirth alone',
      'Maternity delivery kits, baby blankets, newborn clothing, and hygiene essentials',
      'Nourishing meals and follow-up community care after leaving the hospital',
    ],
    ctaLabel: 'Support Expectant Mothers',
    iconType: 'mothers',
  },
  {
    id: '2027-elderly-care',
    number: '02',
    title: 'Visiting & Caring for the Elderly',
    subtitle: 'Dignity & Practical Support',
    description:
      'Expanding regular home visits to vulnerable elderly women and men in Wakiso District who live alone or raise grandchildren without dependable support.',
    focusPoints: [
      'Consistent home fellowship visits to combat loneliness and isolation',
      'Staple food parcels, clean drinking water, warm blankets, and basic home needs',
      'Clinic accompaniment and help accessing essential prescriptions and care',
    ],
    ctaLabel: 'Support Elderly Care',
    iconType: 'elderly',
  },
  {
    id: '2027-street-children',
    number: '03',
    title: 'Reaching Children on the Streets',
    subtitle: 'Outreach, Warm Meals & Restoration',
    description:
      'Deepening our direct outreach to street-connected children—meeting them with dignity, warm food, medical attention, and safe pathways toward shelter and schooling.',
    focusPoints: [
      'Regular street outreach meals, clean clothes, and compassionate listening',
      'Basic clinic treatment for untreated wounds, fever, and illness',
      'Patient support toward safe care environments, family tracing, and school re-entry',
    ],
    ctaLabel: 'Support Street Outreach',
    iconType: 'street',
  },
  {
    id: '2027-disabled-children',
    number: '04',
    title: 'Caring for Disabled Children',
    subtitle: 'Inclusive Love & Daily Assistance',
    description:
      'Walking closely with children living with disabilities and their caregivers—affirming their God-given worth while helping meet medical, mobility, and daily care needs.',
    focusPoints: [
      'Personal home visits and encouragement for children with disabilities and parents',
      'Assistance with clinic referrals, therapy guidance, medicine, and daily essentials',
      'Welcoming inclusion in youth fellowship, learning, and community life',
    ],
    ctaLabel: 'Support Disabled Children',
    iconType: 'disabled',
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'Pages',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about' },
      { label: 'Our Mission', href: '/mission' },
      { label: 'Our Programs', href: '/programs' },
    ],
  },
  {
    heading: 'Ministry',
    links: [
      { label: '2027 Projects', href: '/projects-2027' },
      { label: '2027 Annual Proposal', href: '/proposal-2027' },
      { label: 'Our Impact', href: '/impact' },
      { label: 'Transparency & URSB', href: '/transparency' },
      { label: 'Stories of Hope', href: '/stories' },
      { label: 'FAQs', href: '/faq' },
    ],
  },
  {
    heading: 'Urgent Needs',
    links: [
      { label: 'Food Support', href: '/urgent-needs' },
      { label: 'Medicine & Care', href: '/urgent-needs' },
      { label: 'Education', href: '/urgent-needs' },
      { label: 'Safe Shelter', href: '/urgent-needs' },
    ],
  },
  {
    heading: 'Connect',
    links: [
      { label: 'Donate', href: '#donate-modal' },
      { label: 'Contact Us', href: '#contact-us' },
      {
        label: 'WhatsApp',
        href: 'https://wa.me/256772477774?text=Hello%20Kaweesa%20Children%E2%80%99s%20Ministries!%20I%20visited%20kaweesachildrenministries.org%20and%20would%20love%20to%20connect%20about%20supporting%20vulnerable%20children%20in%20Wakiso%20District%2C%20Uganda.',
      },
      {
        label: 'Instagram',
        href: 'https://www.instagram.com/kaweesamedard?knvt=MzVpdnlnczFybWs1&utm_source=qr',
      },
      {
        label: 'Facebook',
        href: 'https://www.facebook.com/share/1CgvxV4CyP/?mibextid=wwXIfr',
      },
      {
        label: 'Threads',
        href: 'https://www.threads.com/@kaweesamedard?igshid=NTc4MTIwNjQ2YQ==',
      },
    ],
  },
];
