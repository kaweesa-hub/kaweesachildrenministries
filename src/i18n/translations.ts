export type LanguageCode =
  | 'en'
  | 'lg'
  | 'sw'
  | 'fr'
  | 'es'
  | 'de'
  | 'pt'
  | 'nl'
  | 'it'
  | 'ar';

export interface LanguageOption {
  code: LanguageCode;
  shortCode: string;
  nativeName: string;
  englishName: string;
  regionHint: string;
  dir?: 'ltr' | 'rtl';
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', shortCode: 'EN', nativeName: 'English', englishName: 'English', regionHint: 'Global', dir: 'ltr' },
  { code: 'lg', shortCode: 'LG', nativeName: 'Luganda', englishName: 'Luganda', regionHint: 'Uganda', dir: 'ltr' },
  { code: 'sw', shortCode: 'SW', nativeName: 'Kiswahili', englishName: 'Swahili', regionHint: 'East Africa', dir: 'ltr' },
  { code: 'fr', shortCode: 'FR', nativeName: 'Français', englishName: 'French', regionHint: 'France / Francophone', dir: 'ltr' },
  { code: 'es', shortCode: 'ES', nativeName: 'Español', englishName: 'Spanish', regionHint: 'Spain / Latin America', dir: 'ltr' },
  { code: 'de', shortCode: 'DE', nativeName: 'Deutsch', englishName: 'German', regionHint: 'Germany / DACH', dir: 'ltr' },
  { code: 'pt', shortCode: 'PT', nativeName: 'Português', englishName: 'Portuguese', regionHint: 'Brazil / Portugal', dir: 'ltr' },
  { code: 'nl', shortCode: 'NL', nativeName: 'Nederlands', englishName: 'Dutch', regionHint: 'Netherlands / Belgium', dir: 'ltr' },
  { code: 'it', shortCode: 'IT', nativeName: 'Italiano', englishName: 'Italian', regionHint: 'Italy', dir: 'ltr' },
  { code: 'ar', shortCode: 'AR', nativeName: 'العربية', englishName: 'Arabic', regionHint: 'Middle East / North Africa', dir: 'rtl' },
];

export interface LocalizedContent {
  nav: {
    home: string;
    about: string;
    mission: string;
    programs: string;
    impact: string;
    stories: string;
    contact: string;
    donate: string;
    donateNow: string;
    languageLabel: string;
    detectedLocation: string;
    chooseLanguage: string;
    toggleToLocal: string;
    toggleToEnglish: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    donateCta: string;
    programsCta: string;
    footnote: string;
  };
  about: {
    badge: string;
    heading: string;
    needsLabel: string;
    needsLead: string;
    missionLabel: string;
    missionP1Before: string;
    missionP1After: string;
    missionP2: string;
    donateCta: string;
    missionCta: string;
  };
  programs: {
    badge: string;
    heading: string;
    subtitle: string;
    learnMore: string;
    items: Record<
      string,
      {
        title: string;
        titleLines?: string[];
        description: string;
        fullDescription: string;
        highlights: string[];
        focusArea: string;
      }
    >;
  };
  projects2027: {
    badge: string;
    heading: string;
    subtitle: string;
    supportCta: string;
    partnerCta: string;
    items: Record<
      string,
      {
        title: string;
        subtitle: string;
        description: string;
        focusPoints: string[];
        ctaLabel: string;
      }
    >;
  };
  stories: {
    badge: string;
    heading: string;
    subtitle: string;
    readMore: string;
    items: Record<
      string,
      {
        name: string;
        category: string;
        summary: string;
        fullStory: string[];
        programSupported: string;
      }
    >;
  };
  impact: {
    badge: string;
    heading: string;
    subtitle: string;
    donateCta: string;
    stewardshipCta: string;
    metrics: Record<
      string,
      {
        value: string;
        label: string;
        detail: string;
      }
    >;
  };
  transparency: {
    badge: string;
    heading: string;
    subtitle: string;
    inspectCert: string;
    donateCta: string;
    incorporatedTag: string;
    incorporatedDescBefore: string;
    incorporatedDescAfter: string;
    regNumberLabel: string;
    dateLabel: string;
    authorityLabel: string;
    founderBaseLabel: string;
    copy: string;
    copied: string;
    viewFullCert: string;
    certCaption: string;
    contactFounderPrefix: string;
    pillars: Record<
      string,
      {
        title: string;
        body: string;
        bulletPoints?: string[];
      }
    >;
    recordsBadge: string;
    recordsHeading: string;
    recordsSubtitle: string;
    recordsCards: [
      { eyebrow: string; title: string; body: string; note: string; cta: string },
      { eyebrow: string; title: string; body: string; notePrefix: string; cta: string },
      { eyebrow: string; title: string; body: string; note: string; cta: string },
    ];
  };
  urgentNeeds: {
    badge: string;
    headingLine1: string;
    headingLine2: string;
    subtitle: string;
    donateUrgentCta: string;
    items: Record<
      string,
      {
        title: string;
        description: string;
        ctaLabel: string;
      }
    >;
    callingBadge: string;
    scriptureQuote: string;
    scriptureRef: string;
    callingBody: string;
    appealBadge: string;
    appealHeading: string;
    appealBody: string;
    bankLabel: string;
    accountNameLabel: string;
    accountNoLabel: string;
    swiftLabel: string;
    donateCta: string;
    contactCta: string;
  };
  footer: {
    taglinePrefix: string;
    foundedByPrefix: string;
    incorporatedNote: string;
    sendMessage: string;
    stayInTouch: string;
    newsletterDesc: string;
    emailPlaceholder: string;
    subscribe: string;
    emailError: string;
    emailSuccess: string;
    columns: [string, string, string, string];
    links: Record<string, string>;
    marqueePart1: string;
    marqueePart2: string;
    donateCta: string;
    privacy: string;
    accountability: string;
    contact: string;
  };
  modals: {
    donateTitle: string;
    donateSubtitle: string;
    paypalTab: string;
    bankTab: string;
    giftDesignation: string;
    whereMostNeeded: string;
    urgentNeedsFund: string;
    projects2027Fund: string;
    customAmountLabel: string;
    customAmountPlaceholder: string;
    officialPaypalLabel: string;
    copyLink: string;
    copied: string;
    giveViaPaypal: string;
    paypalNotePrefix: string;
    paypalNoteMiddle: string;
    paypalNoteSuffix: string;
    directBankTransfer: string;
    copyAll: string;
    allCopied: string;
    bankNotePrefix: string;
    bankNoteMiddle: string;
    supportPrefix: string;
    close: string;
    contactTitle: string;
    contactBadge: string;
    yourName: string;
    yourNamePlaceholder: string;
    yourEmail: string;
    howConnect: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendMessage: string;
    messageReceived: string;
    messageThanksPrefix: string;
    messageThanksSuffix: string;
    errName: string;
    errEmail: string;
    errMessage: string;
    certRecord: string;
    regNo: string;
    incorporated: string;
    legalForm: string;
  };
}

const EN_CONTENT: LocalizedContent = {
  nav: {
    home: 'Home',
    about: 'About Us',
    mission: 'Our Mission',
    programs: 'Our Programs',
    impact: 'Our Impact',
    stories: 'Stories of Hope',
    contact: 'Contact Us',
    donate: 'Donate',
    donateNow: 'Donate Now',
    languageLabel: 'Language',
    detectedLocation: 'Your location language',
    chooseLanguage: 'Choose language',
    toggleToLocal: 'Switch language',
    toggleToEnglish: 'Switch to English',
  },
  hero: {
    headline: 'Sharing God’s Love, One Child at a Time.',
    subtitle:
      'Kaweesa Children’s Ministries is a faith-based children’s charity in Wakiso District, Uganda—caring for vulnerable children, orphans, street children, elderly mothers, and people with disabilities.',
    donateCta: 'Donate Now',
    programsCta: 'Our Programs',
    footnote:
      'Serving vulnerable children and families in Wakiso District, Uganda with food, medicine, education, and safe shelter.',
  },
  about: {
    badge: 'About Us · Wakiso District, Uganda',
    heading:
      'Kaweesa Children’s Ministries Stands With Vulnerable Children, Orphans, Street Children, Elderly Mothers, and People With Disabilities',
    needsLabel: 'The Needs of Vulnerable Children',
    needsLead:
      'Across Wakiso District, Uganda, orphaned and street-connected children face hunger, interrupted schooling, untreated illness, and unsafe nights—while elderly mothers and people with disabilities often struggle alone.',
    missionLabel: 'Our Mission',
    missionP1Before: 'Founded by ',
    missionP1After:
      " and incorporated in Uganda as KAWEESA CHILDREN'S MINISTRY LIMITED (URSB Reg. No. 80034726846345), we are a faith-based children’s charity called to reflect the compassion of Jesus Christ in practical, life-giving ways across Wakiso District.",
    missionP2:
      'Our mission extends beyond emergency relief: we restore dignity, protect children with strict safeguarding standards, and surround orphans, street children, elderly mothers, and people with disabilities with food, medicine, education, shelter, and genuine Christian love.',
    donateCta: 'Donate Now',
    missionCta: 'Our Mission',
  },
  programs: {
    badge: 'Our Programs',
    heading: 'Our Programs & Community Work',
    subtitle:
      'We turn Christian compassion into daily action across Wakiso District—supporting vulnerable children, orphans, street youth, elderly mothers, and people with disabilities.',
    learnMore: 'Learn More',
    items: {
      'education-support': {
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
      },
      'food-nutrition': {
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
      },
      'safe-shelter': {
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
      },
      'medicine-healthcare': {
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
      },
      'elderly-disability-care': {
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
      },
      'christian-fellowship': {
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
      },
    },
  },
  projects2027: {
    badge: 'Looking Ahead · 2027 Vision',
    heading: 'Our 2027 Projects',
    subtitle:
      'As Kaweesa Children’s Ministries continues serving Wakiso District, our 2027 outreach focuses on personally visiting and caring for four deeply vulnerable groups—so no expectant mother, elder, street child, or disabled child walks alone.',
    supportCta: 'Support 2027 Projects',
    partnerCta: 'Partner With Us',
    items: {
      '2027-hospital-mothers': {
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
      },
      '2027-elderly-care': {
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
      },
      '2027-street-children': {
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
      },
      '2027-disabled-children': {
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
      },
    },
  },
  stories: {
    badge: 'Stories of Hope',
    heading: 'Stories of Hope and Transformation',
    subtitle:
      'How compassionate Christian care transforms daily life in Wakiso District, Uganda. Real personal stories and field photographs are shared only with full caregiver consent and child safeguarding approval.',
    readMore: 'Read More',
    items: {
      'orphan-care-pathway': {
        name: 'Supporting Orphaned Children',
        category: 'Orphan Care & Education',
        summary:
          'How we walk alongside orphaned children in Wakiso District—helping with school fees, uniforms, books, and daily meals so loss does not end their education.',
        fullStory: [
          'When a child loses one or both parents, extended family members or elderly grandmothers often step forward with immense love but very limited household income.',
          'Kaweesa Children’s Ministries works directly with caregivers in Wakiso District to help cover school fees, uniforms, books, and regular staple food support so children can remain in school and feel secure.',
          'To protect children’s privacy and dignity, real personal stories and field photographs are published only after explicit caregiver consent and safeguarding review.',
        ],
        programSupported: 'Education & Schooling',
      },
      'street-outreach-pathway': {
        name: 'Reaching Street-Connected Youth',
        category: 'Street Children Outreach',
        summary:
          'How patient street outreach meets children facing hunger and homelessness with warm meals, safe listening, medical help, and pathways back into caring environments.',
        fullStory: [
          'Severe poverty and family hardship push vulnerable children into trading centers and streets in search of daily food and survival.',
          'Our ministry approaches street-connected children with patience, dignity, and Christ-like compassion—offering warm meals, basic medical attention, and safe guidance toward shelter and schooling.',
          'Verified outreach updates are shared transparently with supporters while upholding strict child safeguarding standards.',
        ],
        programSupported: 'Safe Shelter',
      },
      'elderly-mothers-pathway': {
        name: 'Standing With Elderly Mothers',
        category: 'Elderly Mothers Care',
        summary:
          'How regular home visits, staple food parcels, and clinic assistance strengthen elderly mothers who are heroically caring for orphaned grandchildren.',
        fullStory: [
          'Across Wakiso District, many aging mothers and grandmothers carry the daily responsibility of feeding, clothing, and raising orphaned children while managing their own health needs.',
          'Kaweesa Children’s Ministries supports elderly mothers with staple food deliveries, medical referrals, bedding, and faithful community fellowship so they never walk alone.',
          'Supporters may contact our founder directly to learn about current household needs and verified outreach updates.',
        ],
        programSupported: 'Elderly Mothers & Disability Care',
      },
      'disability-care-pathway': {
        name: 'Inclusive Care & Disability Support',
        category: 'People With Disabilities',
        summary:
          'How we affirm the God-given dignity of children and adults with disabilities through medical care, practical assistance, and welcoming Christian community.',
        fullStory: [
          'People living with disabilities in underserved communities frequently encounter barriers to healthcare, mobility, education, and social inclusion.',
          'Our ministry walks with affected households in Wakiso District to assist with clinic visits, essential medicine, household essentials, and warm participation in community life.',
          'Every life is made in the image of God and deserves dignity, safety, and compassionate support.',
        ],
        programSupported: 'Medicine & Healthcare',
      },
    },
  },
  impact: {
    badge: 'Our Impact',
    heading: 'Verified Impact. Real Lives.',
    subtitle:
      'We share only verified ministry facts from our ongoing work in Wakiso District, Uganda—ensuring complete honesty and faithful stewardship for every donor.',
    donateCta: 'Donate Now',
    stewardshipCta: 'Verified Stewardship',
    metrics: {
      'ursb-registered': {
        value: 'Dec 2023',
        label: 'Officially Incorporated (URSB)',
        detail: "Reg. No. 80034726846345 · Kaweesa Children's Ministry Limited (By Guarantee).",
      },
      'wakiso-location': {
        value: 'Wakiso',
        label: 'District Served in Uganda',
        detail: 'Founded by Kaweesa Medard with direct local ministry presence.',
      },
      'groups-served': {
        value: '5 Groups',
        label: 'Vulnerable People Served',
        detail:
          'Vulnerable children, orphans, street children, elderly mothers & persons with disabilities.',
      },
      'urgent-pillars': {
        value: '4 Pillars',
        label: 'Essential Care Priorities',
        detail: 'Food, medicine, education, and safe shelter delivered with transparency.',
      },
    },
  },
  transparency: {
    badge: 'Credibility & Transparency',
    heading: 'Accountable, Registered, and Honest Stewardship',
    subtitle:
      'Trust is earned through openness. Below you will find who founded Kaweesa Children’s Ministries, our official Uganda registration certificate, how we safeguard children, how gifts are used, and how you can verify our work directly.',
    inspectCert: 'Inspect Registration Certificate',
    donateCta: 'Donate Now',
    incorporatedTag: 'Officially Incorporated in the Republic of Uganda',
    incorporatedDescBefore:
      'Incorporated with limited liability under Section 18(3) of the Companies Act 2012 as a nonprofit company ',
    incorporatedDescAfter:
      '. Registration details can be verified independently through the Uganda Registration Services Bureau (URSB).',
    regNumberLabel: 'Registration Number',
    dateLabel: 'Date of Incorporation',
    authorityLabel: 'Issuing Authority',
    founderBaseLabel: 'Founder & Ministry Base',
    copy: 'Copy',
    copied: 'Copied',
    viewFullCert: 'View Full Certificate',
    certCaption:
      'Certificate of Incorporation issued by Uganda Registration Services Bureau (URSB), Kampala, on 14 December 2023.',
    contactFounderPrefix: 'Contact',
    pillars: {
      founder: {
        title: 'Who Founded the Ministry',
        body: "Kaweesa Children’s Ministries was founded by Kaweesa Medard in Uganda. Legally incorporated on 14 December 2023 as KAWEESA CHILDREN'S MINISTRY LIMITED (Limited By Guarantee Without Share Capital, URSB Registration No. 80034726846345), the ministry operates directly within Wakiso District with local, hands-on leadership.",
      },
      'why-established': {
        title: 'Why the Ministry Was Established',
        body: 'The ministry was established in direct response to the urgent, everyday hardships witnessed in Wakiso District—where orphaned and street-connected children lacked reliable meals, schooling, medical care, and safe shelter, while elderly mothers and people living with disabilities struggled without consistent community support.',
      },
      'christian-foundation': {
        title: 'The Christian Foundation of Our Work',
        body: 'Our ministry is grounded in the Gospel of Jesus Christ and the biblical call in James 1:27 to care for orphans and widows in their distress. We serve with humility, honesty, and unconditional compassion—treating every child, elderly mother, and person with a disability with dignity as a person created in the image of God.',
      },
      'communities-served': {
        title: 'The Communities & People We Serve',
        body: 'All outreach is centered in Wakiso District, Uganda, walking directly alongside families and caregivers in underserved local neighborhoods.',
        bulletPoints: [
          'Vulnerable children and orphans needing stability, nutrition, and education',
          'Street-connected children seeking safety, warm meals, and restoration',
          'Elderly mothers caring for orphaned grandchildren or living without support',
          'People living with disabilities needing medical access, inclusion, and daily care',
        ],
      },
      'current-programs': {
        title: 'Our Current Programs',
        body: 'Our community work focuses on practical, immediate care alongside long-term encouragement across six core ministry areas:',
        bulletPoints: [
          'Food & daily meal relief for hungry children and elderly households',
          'Medicine, clinic referrals, and essential healthcare assistance',
          'Education support including school fees, uniforms, books, and supplies',
          'Safe shelter support, bedding, elderly mother care, disability inclusion, and Christian fellowship',
        ],
      },
      'how-donations-used': {
        title: 'How Donations Are Used',
        body: 'Contributions to Kaweesa Children’s Ministries are directed toward practical frontline care—purchasing staple foods and meals, covering clinic visits and medicine, paying school fees and supplies, supporting safe shelter needs, and sustaining direct outreach in Wakiso District. We do not publish unverified percentages or invented financial projections; supporters can always ask how their designated gift is applied.',
      },
      'child-safeguarding': {
        title: 'Our Commitment to Safeguarding Children',
        body: 'Protecting the safety, well-being, and dignity of every child in our care is non-negotiable.',
        bulletPoints: [
          'Zero tolerance for any form of abuse, neglect, exploitation, or mistreatment',
          'Informed consent from parents, guardians, or caregivers before sharing any child’s photograph or personal story',
          'Respectful storytelling that protects children’s privacy, identifying details, and human dignity',
          'Accountable supervision and local community oversight during all ministry activities',
        ],
      },
      'contact-transparency': {
        title: 'How Supporters Can Contact Us',
        body: 'We welcome questions, verification inquiries, church partnerships, prayer requests, and direct communication with Founder Kaweesa Medard and our ministry team in Wakiso District, Uganda. Reach us anytime by email or through our contact form.',
      },
    },
    recordsBadge: 'Verified Records & Media',
    recordsHeading: 'Dedicated Space for Genuine Ministry Documentation',
    recordsSubtitle:
      'We never publish invented testimonials, fabricated financial figures, or unverified statistics. The three spaces below are reserved strictly for authentic, approved documentation from Wakiso District.',
    recordsCards: [
      {
        eyebrow: 'Safeguarding-Reviewed Gallery',
        title: 'Genuine Field Photographs',
        body: 'Reserved for authentic photographs of food outreach, school support, community visits, and fellowship in Wakiso District—published only after caregiver consent and child-safeguarding review.',
        note: 'Wakiso outreach photos featured',
        cta: 'Request Updates',
      },
      {
        eyebrow: 'Accountability Archive',
        title: 'Verified Impact & Activity Reports',
        body: 'Space dedicated to verified ministry activity summaries, community distribution records, and financial accountability reports as they are compiled and formally reviewed—with zero estimated or invented figures.',
        notePrefix: 'URSB Reg.',
        cta: 'Inquire Directly',
      },
      {
        eyebrow: 'Verified Voices Only',
        title: 'Real Community & Supporter Testimonials',
        body: 'Reserved exclusively for genuine, verified reflections from real donors, local church partners, and community members in Wakiso District who have given explicit permission for their words to be shared.',
        note: 'No placeholder reviews used',
        cta: 'Share a Reflection',
      },
    ],
  },
  urgentNeeds: {
    badge: 'Urgent Needs',
    headingLine1: 'Urgent Needs in',
    headingLine2: 'Wakiso District Today',
    subtitle:
      'Every day, vulnerable children, orphans, street children, elderly mothers, and people with disabilities rely on urgent essentials—food, medicine, education, and safe shelter.',
    donateUrgentCta: 'Donate to Urgent Needs',
    items: {
      'urgent-food': {
        title: 'Food & Clean Nutrition',
        description:
          'Daily warm meals, maize flour, beans, and clean drinking water for hungry children, street youth, and elderly mothers.',
        ctaLabel: 'Give for Food',
      },
      'urgent-medicine': {
        title: 'Medicine & Clinic Care',
        description:
          'Urgent malaria treatment, prescriptions, clinic visits, and essential health support for sick children and people with disabilities.',
        ctaLabel: 'Give for Medicine',
      },
      'urgent-education': {
        title: 'Education & School Supplies',
        description:
          'Term tuition fees, school uniforms, sturdy shoes, exercise books, and pencils so orphaned children stay in class.',
        ctaLabel: 'Give for Education',
      },
      'urgent-shelter': {
        title: 'Safe Shelter & Bedding',
        description:
          'Protective housing support, roof repairs, mattresses, blankets, and mosquito nets for vulnerable children and elderly mothers.',
        ctaLabel: 'Give for Shelter',
      },
    },
    callingBadge: 'Our Christian Calling',
    scriptureQuote:
      '“Religion that God our Father accepts as pure and faultless is this: to look after orphans and widows in their distress.”',
    scriptureRef: 'James 1:27 (NIV)',
    callingBody:
      'Scripture calls us to defend the fatherless, welcome the stranger, and honor the vulnerable. At Kaweesa Children’s Ministries, every meal shared, every medicine provided, and every child placed in school is a living testimony of Christ’s unconditional love in Wakiso District, Uganda.',
    appealBadge: 'Final Appeal',
    appealHeading: 'Be the Answer to a Child’s Prayer Today',
    appealBody:
      'Give directly via PayPal or bank transfer to bring food, medicine, education, and safe shelter to vulnerable children and families in Wakiso District.',
    bankLabel: 'Bank',
    accountNameLabel: 'Account Name',
    accountNoLabel: 'Account No.',
    swiftLabel: 'SWIFT Code',
    donateCta: 'Donate Now',
    contactCta: 'Contact Us',
  },
  footer: {
    taglinePrefix: 'Sharing God’s Love in',
    foundedByPrefix: 'Founded by',
    incorporatedNote: 'URSB Reg. No. 80034726846345 · Incorporated 14 Dec 2023',
    sendMessage: 'Send us a message or prayer request',
    stayInTouch: 'Stay in touch',
    newsletterDesc:
      'Subscribe for prayer updates, verified ministry news, and ways to support children in Wakiso District.',
    emailPlaceholder: 'Your E-mail',
    subscribe: 'Subscribe',
    emailError: 'Please enter a valid email address.',
    emailSuccess: 'Thank you for joining Kaweesa Children’s Ministries updates.',
    columns: ['Pages', 'Ministry', 'Urgent Needs', 'Connect'],
    links: {
      Home: 'Home',
      'About Us': 'About Us',
      'Our Mission': 'Our Mission',
      'Our Programs': 'Our Programs',
      '2027 Projects': '2027 Projects',
      'Our Impact': 'Our Impact',
      'Transparency & URSB': 'Transparency & URSB',
      'Stories of Hope': 'Stories of Hope',
      'Food Support': 'Food Support',
      'Medicine & Care': 'Medicine & Care',
      Education: 'Education',
      'Safe Shelter': 'Safe Shelter',
      Donate: 'Donate',
      'Contact Us': 'Contact Us',
      Facebook: 'Facebook',
      Instagram: 'Instagram',
    },
    marqueePart1: 'SHARING GOD’S LOVE',
    marqueePart2: 'ONE CHILD AT A TIME',
    donateCta: 'Donate Now',
    privacy: 'Privacy Policy',
    accountability: 'Donor Accountability',
    contact: 'Contact Us',
  },
  modals: {
    donateTitle: 'Donate to Kaweesa Children’s Ministries',
    donateSubtitle:
      'Give securely via PayPal or direct bank transfer to support vulnerable children, orphans, street children, elderly mothers, and people with disabilities in Wakiso District, Uganda.',
    paypalTab: 'PayPal',
    bankTab: 'Bank Transfer',
    giftDesignation: 'Gift Designation (include in your payment note)',
    whereMostNeeded: 'Where Most Needed',
    urgentNeedsFund: 'Urgent Needs Fund',
    projects2027Fund: '2027 Projects Fund',
    customAmountLabel: 'Or Enter Custom Amount (USD)',
    customAmountPlaceholder: 'Any amount',
    officialPaypalLabel: 'Official PayPal Link',
    copyLink: 'Copy Link',
    copied: 'Copied',
    giveViaPaypal: 'Give via PayPal',
    paypalNotePrefix: 'Opens',
    paypalNoteMiddle: 'securely on PayPal. Mention',
    paypalNoteSuffix: 'in your PayPal note.',
    directBankTransfer: 'Direct Bank Transfer',
    copyAll: 'Copy All',
    allCopied: 'All Copied',
    bankNotePrefix: 'Use reference',
    bankNoteMiddle: 'when sending your transfer. To receive confirmation from Founder',
    supportPrefix: 'Support',
    close: 'Close',
    contactTitle: 'Connect With',
    contactBadge: 'Contact Us',
    yourName: 'Your Name',
    yourNamePlaceholder: 'Your full name',
    yourEmail: 'Your Email',
    howConnect: 'How Can We Connect?',
    messageLabel: 'Message',
    messagePlaceholder: 'Write your message for Kaweesa Children’s Ministries...',
    sendMessage: 'Send Message',
    messageReceived: 'Message Received',
    messageThanksPrefix: 'Thank you for reaching out to Founder',
    messageThanksSuffix:
      'and Kaweesa Children’s Ministries in Wakiso District, Uganda. We will reply to',
    errName: 'Please enter your name.',
    errEmail: 'Please enter a valid email address.',
    errMessage: 'Please share how we can help or pray with you.',
    certRecord: 'Uganda Registration Services Bureau (URSB) · Official Record',
    regNo: 'Registration No.',
    incorporated: 'Incorporated',
    legalForm: 'Legal Form',
  },
};

type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends Array<infer U>
    ? Array<U>
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};

function deepMerge<T extends Record<string, unknown>>(base: T, override?: DeepPartial<T>): T {
  if (!override) return base;
  const result: Record<string, unknown> = { ...base };
  for (const key of Object.keys(override) as Array<keyof T>) {
    const val = override[key];
    if (val === undefined) continue;
    if (Array.isArray(val)) {
      result[key as string] = val;
    } else if (
      typeof val === 'object' &&
      val !== null &&
      typeof base[key] === 'object' &&
      base[key] !== null &&
      !Array.isArray(base[key])
    ) {
      result[key as string] = deepMerge(
        base[key] as Record<string, unknown>,
        val as Record<string, unknown>
      );
    } else {
      result[key as string] = val;
    }
  }
  return result as T;
}

const OVERRIDES: Record<Exclude<LanguageCode, 'en'>, DeepPartial<LocalizedContent>> = {
  lg: {
    nav: {
      home: 'Ewaka',
      about: 'Ebikwatako',
      mission: 'Ekigendererwa',
      programs: 'Enteekateeka',
      impact: 'Emirimu',
      stories: 'Enfumo z’Essuubi',
      contact: 'Tutukirire',
      donate: 'Waayo',
      donateNow: 'Waayo Kati',
      languageLabel: 'Olulimi',
      detectedLocation: 'Olulimi lw’ekitundu kyo',
      chooseLanguage: 'Londa olulimi',
      toggleToLocal: 'Kyusa mu Luganda',
      toggleToEnglish: 'Kyusa mu Lungereza',
    },
    hero: {
      headline: 'Okugabana Okwagala kwa Katonda, Omwana Omu ku Omu.',
      subtitle:
        'Kaweesa Children’s Ministries kitongole kya Bukristaayo ekikola ku baana mu Disitulikiti y’e Wakiso, Uganda—ekiyamba abaana abali mu bwetaavu, bamulekwa, abaana b’oku nguudo, bamaama abakadde, n’abantu abalina obulemu.',
      donateCta: 'Waayo Kati',
      programsCta: 'Enteekateeka Zaffe',
      footnote:
        'Tuweereza abaana abali mu bwetaavu n’amaka mu Wakiso, Uganda n’emmere, eddagala, obuyigirize, n’obuddukiro obulungi.',
    },
    about: {
      badge: 'Ebikwatako · Disitulikiti y’e Wakiso, Uganda',
      heading:
        'Kaweesa Children’s Ministries Eyimirira wamu n’Abaana Abali mu Bwetaavu, Bamulekwa, Abaana b’oku Nguudo, Bamaama Abakadde, n’Abantu Abalina Obulemu',
      needsLabel: 'Ebyetaago by’Abaana Abali mu Bwetaavu',
      needsLead:
        'Mu Disitulikiti y’e Wakiso, Uganda, bamulekwa n’abaana b’oku nguudo boolekaganye n’enjala, obutasoma, endwadde ezitajjanjabibwa, n’obuddukiro obutali bwesigika—nga bamaama abakadde n’abalina obulemu batera okulwana bokka.',
      missionLabel: 'Ekigendererwa Kyaffe',
      missionP1Before: 'Yatandikibwawo ',
      missionP1After:
        " era n’ewandiisibwa mu Uganda nga KAWEESA CHILDREN'S MINISTRY LIMITED (URSB Reg. No. 80034726846345), tuli kitongole kya Bukristaayo ekiyitiddwa okulaga okusaasira kwa Yesu Kristo mu bikolwa ebiwa obulamu mu Wakiso.",
      missionP2:
        'Ekigendererwa kyaffe kigenda wala okusinga obuyambi obw’amangu: tuzzaawo ekitiibwa, tukuuma abaana n’amateeka agakakali, era tuwa bamulekwa, abaana b’oku nguudo, bamaama abakadde, n’abalina obulemu emmere, eddagala, obuyigirize, obusulo, n’okwagala kwa Kristo.',
      donateCta: 'Waayo Kati',
      missionCta: 'Ekigendererwa Kyaffe',
    },
    programs: {
      badge: 'Enteekateeka Zaffe',
      heading: 'Enteekateeka Zaffe n’Emirimu mu Kitundu',
      subtitle:
        'Tukyusa okusaasira kw’Ekikristaayo okufuuka ebikolwa buli lunaku mu Wakiso—okuyamba abaana, bamulekwa, abavubuka b’oku nguudo, bamaama abakadde, n’abalina obulemu.',
      learnMore: 'Manya Ebisingawo',
      items: {
        'education-support': {
          title: 'Obuyigirize n’Okusoma',
          description:
            'Okuyamba bamulekwa n’abaana abali mu bwetaavu mu Wakiso n’ebisale by’essomero, yunifoomu, ebitabo, n’okubawabula.',
        },
        'food-nutrition': {
          title: 'Emmere n’Ebyokulya Buli Lunaku',
          description:
            'Okugaba emmere eyokya, ebisero by’emmere enkulu, n’endiisa ennungi eri abaana abalumwa enjala ne bamaama abakadde.',
        },
        'safe-shelter': {
          title: 'Obusulo Obulungi',
          description:
            'Okufunira bamulekwa n’abaana b’oku nguudo obusulo obw’emirembe, obuliri, n’okulabirira okw’amaka.',
        },
        'medicine-healthcare': {
          title: 'Eddagala n’Obujjanjabi',
          titleLines: ['Eddagala', 'n’Obujjanjabi'],
          description:
            'Okusasula ebisale by’eddwaliro, eddagala eryetaagisa, n’obujjanjabi eri abaana abalwadde ne bamaama abakadde.',
        },
        'elderly-disability-care': {
          title: 'Okulabirira Bamaama Abakadde n’Abalina Obulemu',
          description:
            'Okuyimirira ne bamaama abakadde abakuza bamulekwa n’okuyamba abantu abalina obulemu n’ekitiibwa n’ebyetaago bya buli lunaku.',
        },
        'christian-fellowship': {
          title: 'Okukkiriza n’Essuubi',
          description:
            'Okugabana okwagala kwa Katonda nga tuyita mu ngero za Bayibuli, okusinza, okubudaabuda, n’okutendeka mu Kristo.',
        },
      },
    },
    projects2027: {
      badge: 'Okutunuulira Mu Maaso · 2027',
      heading: 'Enteekateeka Zaffe eza 2027',
      subtitle:
        'Bwe tweyongera okuweereza mu Wakiso, emirimu gyaffe egya 2027 essira giritadde ku kukyalira n’okulabirira ebibinja bina ebisinga okwetaaga obuyambi.',
      supportCta: 'Wagira Enteekateeka za 2027',
      partnerCta: 'Kolagana Naffe',
      items: {
        '2027-hospital-mothers': {
          title: 'Okukyalira Bamaama Ab’Embuto Abataliiko Muntu mu Malwaliro',
          subtitle: 'Okubeerawo mu Wodi z’Abazaala',
          description:
            'Okukyalira bamaama ab’embuto mu malwaliro abataliiko wa luganda yenna—nga tubawa okubudaabudibwa, essaala, n’ebikozesebwa mu kuzaala.',
          ctaLabel: 'Wagira Bamaama Ab’Embuto',
        },
        '2027-elderly-care': {
          title: 'Okukyalira n’Okulabirira Abakadde',
          subtitle: 'Ekitiibwa n’Obuyambi mu Bikolwa',
          description:
            'Okugaziya okukyalira abakadde abali mu bwetaavu mu Wakiso ababeera bokka oba abakuza abazzukulu nga tebalina buyambi.',
          ctaLabel: 'Wagira Okulabirira Abakadde',
        },
        '2027-street-children': {
          title: 'Okutuuka ku Baana b’oku Nguudo',
          subtitle: 'Emmere Eyokya n’Okuzza Obuggya',
          description:
            'Okwongera okutuuka ku baana b’oku nguudo n’ekitiibwa, emmere eyokya, obujjanjabi, n’ekkubo eribazza mu busulo n’essomero.',
          ctaLabel: 'Wagira Abaana b’oku Nguudo',
        },
        '2027-disabled-children': {
          title: 'Okulabirira Abaana Abalina Obulemu',
          subtitle: 'Okwagala Okugatta Bonna',
          description:
            'Okutambula n’abaana abalina obulemu n’ababalabirira—nga tubayamba mu bujjanjabi, entambula, n’ebyetaago bya buli lunaku.',
          ctaLabel: 'Wagira Abaana Abalina Obulemu',
        },
      },
    },
    stories: {
      badge: 'Enfumo z’Essuubi',
      heading: 'Enfumo z’Essuubi n’Enkyukakyuka',
      subtitle:
        'Engeri okusaasira kw’Ekikristaayo gye kukyusa obulamu buli lunaku mu Wakiso, Uganda. Ebifaananyi n’enfumo bitimbibwa oluvannyuma lw’olukusa lw’abazadde n’okukuuma abaana.',
      readMore: 'Soma Ebisingawo',
    },
    impact: {
      badge: 'Emirimu Gyaffe',
      heading: 'Emirimu Egikakasiddwa. Obulamu obw’Amazima.',
      subtitle:
        'Tugabana amazima gokka agakakasiddwa okuva mu mulimu gwaffe mu Wakiso, Uganda—okukakasa obwesigwa eri buli muwagizi.',
      donateCta: 'Waayo Kati',
      stewardshipCta: 'Obwesigwa Obukakasiddwa',
    },
    transparency: {
      badge: 'Obwesigwa n’Obwerufu',
      heading: 'Obwesigwa, Okuwandiisibwa, n’Enkola Entuufu',
      subtitle:
        'Obwesigwa bufunibwa okuyita mu bwerufu. Wansi osobola okulaba eyatandikawo ekitongole, satifikeeti yaffe eya URSB, engeri gye tukuuma abaana, n’engeri ebirabo gye bikozesebwa.',
      inspectCert: 'Kebera Satifikeeti y’Okuwandiisibwa',
      donateCta: 'Waayo Kati',
      incorporatedTag: 'Yawandiisibwa mu Mateeka mu Uganda',
      regNumberLabel: 'Namba y’Okuwandiisibwa',
      dateLabel: 'Olunaku lw’Okuwandiisibwa',
      authorityLabel: 'Ekitongole Ekyawandiisa',
      founderBaseLabel: 'Omutandisi n’Ekifo',
      copy: 'Koppa',
      copied: 'Kikoppeddwa',
      viewFullCert: 'Laba Satifikeeti Yonna',
      contactFounderPrefix: 'Tuukirira',
      recordsBadge: 'Ebiwandiiko Ebikakasiddwa',
      recordsHeading: 'Ekifo ky’Ebiwandiiko by’Obuweereza eby’Amazima',
    },
    urgentNeeds: {
      badge: 'Ebyetaago eby’Amangu',
      headingLine1: 'Ebyetaago eby’Amangu mu',
      headingLine2: 'Wakiso Leero',
      subtitle:
        'Buli lunaku, abaana abali mu bwetaavu, bamulekwa, abaana b’oku nguudo, bamaama abakadde, n’abalina obulemu beetaaga emmere, eddagala, obuyigirize, n’obusulo.',
      donateUrgentCta: 'Waayo ku Byetaago eby’Amangu',
      callingBadge: 'Okuyitibwa Kwaffe mu Bukristaayo',
      scriptureQuote:
        '“Eddiini ennongoofu eteriiko kamogo mu maaso ga Katonda Kitaffe ye eno: okulabirira bamulekwa ne bannamwandu mu kubonaabona kwabwe.”',
      scriptureRef: 'Yakobo 1:27',
      appealBadge: 'Okusaba Okusembayo',
      appealHeading: 'Beera Okuddamu kw’Essaala y’Omwana Leero',
      appealBody:
        'Waayo butereevu okuyita mu PayPal oba bbanka okuleeta emmere, eddagala, obuyigirize, n’obusulo mu Wakiso.',
      bankLabel: 'Bbanka',
      accountNameLabel: 'Erinnya ly’Akawunti',
      accountNoLabel: 'Namba y’Akawunti',
      swiftLabel: 'Koodi ya SWIFT',
      donateCta: 'Waayo Kati',
      contactCta: 'Tutukirire',
    },
    footer: {
      taglinePrefix: 'Okugabana Okwagala kwa Katonda mu',
      foundedByPrefix: 'Yatandikibwawo',
      sendMessage: 'Tuweereze obubaka oba okusaba kw’essaala',
      stayInTouch: 'Beera ku lukomo',
      newsletterDesc:
        'Wewandiise okufuna amawulire g’essaala n’engeri z’okuyamba abaana mu Wakiso.',
      emailPlaceholder: 'Emeyilo yo',
      subscribe: 'Wewandiise',
      emailError: 'Yingiza emeyilo entuufu.',
      emailSuccess: 'Webale okwegatta ku mawulire ga Kaweesa Children’s Ministries.',
      columns: ['Emiko', 'Obuweereza', 'Ebyetaago', 'Tuukirira'],
      marqueePart1: 'OKUGABANA OKWAGALA KWA KATONDA',
      marqueePart2: 'OMWANA OMU KU OMU',
      donateCta: 'Waayo Kati',
      privacy: 'Obukuumi bw’Ebyama',
      accountability: 'Obwerufu',
      contact: 'Tutukirire',
    },
    modals: {
      donateTitle: 'Waayo eri Kaweesa Children’s Ministries',
      paypalTab: 'PayPal',
      bankTab: 'Bbanka',
      giftDesignation: 'Ekigendererwa ky’Ekirabo',
      whereMostNeeded: 'Awo Awasinga Okwetaaga',
      urgentNeedsFund: 'Ensawo y’Ebyetaago eby’Amangu',
      projects2027Fund: 'Enteekateeka za 2027',
      customAmountLabel: 'Oba Yingiza Omuwendo Omulala (USD)',
      customAmountPlaceholder: 'Omuwendo gwonna',
      officialPaypalLabel: 'Link ya PayPal Entongole',
      copyLink: 'Koppa Link',
      copied: 'Kikoppeddwa',
      giveViaPaypal: 'Waayo ku PayPal',
      directBankTransfer: 'Okuweereza mu Bbanka',
      copyAll: 'Koppa Byonna',
      allCopied: 'Byonna Bikoppeddwa',
      supportPrefix: 'Wagira',
      close: 'Ggalawo',
      contactBadge: 'Tutukirire',
      yourName: 'Erinnya Lyo',
      yourEmail: 'Emeyilo Yo',
      messageLabel: 'Obubaka',
      sendMessage: 'Weereza Obubaka',
      messageReceived: 'Obubaka Bufuniddwa',
    },
  },
  sw: {
    nav: {
      home: 'Nyumbani',
      about: 'Kutuhusu',
      mission: 'Dhamira',
      programs: 'Mipango',
      impact: 'Athari Yetu',
      stories: 'Hadithi za Tumaini',
      contact: 'Wasiliana',
      donate: 'Changia',
      donateNow: 'Changia Sasa',
      languageLabel: 'Lugha',
      detectedLocation: 'Lugha ya eneo lako',
      chooseLanguage: 'Chagua lugha',
      toggleToLocal: 'Badili kwenda Kiswahili',
      toggleToEnglish: 'Badili kwenda Kiingereza',
    },
    hero: {
      headline: 'Kushiriki Upendo wa Mungu, Mtoto Mmoja kwa Wakati Mmoja.',
      subtitle:
        'Kaweesa Children’s Ministries ni shirika la Kikristo la hisani katika Wilaya ya Wakiso, Uganda—likihudumia watoto wanaoishi katika mazingira magumu, yatima, watoto wa mitaani, akina mama wazee, na watu wenye ulemavu.',
      donateCta: 'Changia Sasa',
      programsCta: 'Mipango Yetu',
      footnote:
        'Tunahudumia watoto na familia katika Wilaya ya Wakiso, Uganda kwa chakula, dawa, elimu, na makazi salama.',
    },
    about: {
      badge: 'Kutuhusu · Wilaya ya Wakiso, Uganda',
      heading:
        'Kaweesa Children’s Ministries Inasimama na Watoto Walio Hatarini, Yatima, Watoto wa Mitaani, Akina Mama Wazee, na Watu Wenye Ulemavu',
      needsLabel: 'Mahitaji ya Watoto Walio Hatarini',
      needsLead:
        'Katika Wilaya ya Wakiso, Uganda, watoto yatima na wa mitaani wanakabiliwa na njaa, kukatizwa kwa masomo, magonjwa yasiyotibiwa, na ukosefu wa malazi salama—huku akina mama wazee na watu wenye ulemavu wakipambana peke yao.',
      missionLabel: 'Dhamira Yetu',
      missionP1Before: 'Ilianzishwa na ',
      missionP1After:
        " na kusajiliwa nchini Uganda kama KAWEESA CHILDREN'S MINISTRY LIMITED (URSB Reg. No. 80034726846345), sisi ni shirika la Kikristo lililoitwa kuonyesha huruma ya Yesu Kristo kwa vitendo katika Wilaya ya Wakiso.",
      missionP2:
        'Dhamira yetu inazidi msaada wa dharura: tunarejesha utu, tunawalinda watoto kwa viwango vikali vya usalama, na kuwazunguka yatima, watoto wa mitaani, akina mama wazee, na wenye ulemavu kwa chakula, dawa, elimu, makazi, na upendo wa kweli wa Kikristo.',
      donateCta: 'Changia Sasa',
      missionCta: 'Dhamira Yetu',
    },
    programs: {
      badge: 'Mipango Yetu',
      heading: 'Mipango Yetu na Kazi za Jamii',
      subtitle:
        'Tunageuza huruma ya Kikristo kuwa matendo ya kila siku katika Wilaya ya Wakiso—tukiunga mkono watoto, yatima, vijana wa mitaani, akina mama wazee, na watu wenye ulemavu.',
      learnMore: 'Jifunze Zaidi',
      items: {
        'education-support': {
          title: 'Elimu na Masomo',
          description:
            'Kuwasaidia yatima na watoto walio hatarini huko Wakiso kwa karo ya shule, sare, vitabu, na ushauri wa upendo.',
        },
        'food-nutrition': {
          title: 'Chakula na Milo ya Kila Siku',
          description:
            'Kutoa milo ya moto, vikapu vya vyakula vikuu, na lishe safi kwa watoto wenye njaa na akina mama wazee.',
        },
        'safe-shelter': {
          title: 'Makazi Salama',
          description:
            'Kutoa makazi salama, matandiko, na malezi ya kifamilia kwa yatima na watoto wa mitaani.',
        },
        'medicine-healthcare': {
          title: 'Dawa na Huduma za Afya',
          titleLines: ['Dawa na', 'Huduma za Afya'],
          description:
            'Kugharamia matibabu ya kliniki, dawa muhimu, na huduma ya huruma kwa watoto wagonjwa na akina mama wazee.',
        },
        'elderly-disability-care': {
          title: 'Huduma kwa Akina Mama Wazee na Wenye Ulemavu',
          description:
            'Kusimama pamoja na akina mama wazee wanaolea yatima na kusaidia watu wenye ulemavu kwa heshima na mahitaji ya kila siku.',
        },
        'christian-fellowship': {
          title: 'Imani na Tumaini',
          description:
            'Kushiriki upendo wa Mungu kupitia hadithi za Biblia, ushirika wa furaha, ushauri, na ulezi unaomlenga Kristo.',
        },
      },
    },
    projects2027: {
      badge: 'Mtazamo wa Mbele · Dira ya 2027',
      heading: 'Miradi Yetu ya 2027',
      subtitle:
        'Tunapoendelea kuhudumu katika Wilaya ya Wakiso, miradi yetu ya 2027 inalenga kutembelea na kuhudumia makundi manne yenye uhitaji mkubwa zaidi.',
      supportCta: 'Unga Mkono Miradi ya 2027',
      partnerCta: 'Shirikiana Nasi',
      items: {
        '2027-hospital-mothers': {
          title: 'Ziara za Hospitali kwa Wajawazito Wapweke',
          subtitle: 'Uwepo na Huduma Katika Wodi ya Uzazi',
          description:
            'Kuwatembelea akina mama wajawazito hospitalini ambao hawana ndugu wala msaada—kutoa upendo, maombi, na vifaa muhimu vya kujifungulia.',
          ctaLabel: 'Saidia Akina Mama Wajawazito',
        },
        '2027-elderly-care': {
          title: 'Kuwatembelea na Kuwatunza Wazee',
          subtitle: 'Heshima na Msaada wa Kivitendo',
          description:
            'Kupanua ziara za nyumbani kwa wazee wanaoishi peke yao au wanaolea wajukuu yatima bila msaada wa kuaminika.',
          ctaLabel: 'Saidia Huduma za Wazee',
        },
        '2027-street-children': {
          title: 'Kuwafikia Watoto wa Mitaani',
          subtitle: 'Milo ya Moto na Kurejesha Tumaini',
          description:
            'Kuimarisha huduma kwa watoto wa mitaani—kuwakutana kwa heshima, chakula cha moto, matibabu, na njia salama kurudi shuleni.',
          ctaLabel: 'Saidia Watoto wa Mitaani',
        },
        '2027-disabled-children': {
          title: 'Kuwatunza Watoto Wenye Ulemavu',
          subtitle: 'Upendo Jumuishi na Msaada wa Kila Siku',
          description:
            'Kutembea karibu na watoto wenye ulemavu na walezi wao—kusaidia mahitaji ya matibabu, usafiri, na maisha ya kila siku.',
          ctaLabel: 'Saidia Watoto Wenye Ulemavu',
        },
      },
    },
    stories: {
      badge: 'Hadithi za Tumaini',
      heading: 'Hadithi za Tumaini na Mabadiliko',
      subtitle:
        'Jinsi huduma ya huruma ya Kikristo inavyobadilisha maisha ya kila siku huko Wakiso, Uganda.',
      readMore: 'Soma Zaidi',
    },
    impact: {
      badge: 'Athari Yetu',
      heading: 'Athari Iliyothibitishwa. Maisha Halisi.',
      subtitle:
        'Tunashiriki ukweli uliothibitishwa pekee kutoka kwa kazi yetu huko Wakiso, Uganda—kwa uaminifu kamili kwa kila mfadhili.',
      donateCta: 'Changia Sasa',
      stewardshipCta: 'Uwajibikaji Uliothibitishwa',
    },
    transparency: {
      badge: 'Uaminifu na Uwazi',
      heading: 'Usimamizi Mwaminifu, Uliosajiliwa na Wenye Uwazi',
      subtitle:
        'Uaminifu hujengwa kupitia uwazi. Hapa chini utapata mwanzilishi wetu, cheti rasmi cha usajili cha URSB, jinsi tunavyowalinda watoto, na matumizi ya michango.',
      inspectCert: 'Kagua Cheti cha Usajili',
      donateCta: 'Changia Sasa',
      incorporatedTag: 'Imesajiliwa Rasmi katika Jamhuri ya Uganda',
      regNumberLabel: 'Nambari ya Usajili',
      dateLabel: 'Tarehe ya Usajili',
      authorityLabel: 'Mamlaka ya Usajili',
      founderBaseLabel: 'Mwanzilishi na Makao',
      copy: 'Nakili',
      copied: 'Imenakiliwa',
      viewFullCert: 'Tazama Cheti Chote',
      contactFounderPrefix: 'Wasiliana na',
      recordsBadge: 'Rekodi Zilizothibitishwa',
      recordsHeading: 'Nafasi ya Hati Halisi za Huduma',
    },
    urgentNeeds: {
      badge: 'Mahitaji ya Haraka',
      headingLine1: 'Mahitaji ya Haraka',
      headingLine2: 'Wilayani Wakiso Leo',
      subtitle:
        'Kila siku, watoto walio hatarini, yatima, watoto wa mitaani, akina mama wazee, na watu wenye ulemavu wanahitaji chakula, dawa, elimu, na makazi salama.',
      donateUrgentCta: 'Changia Mahitaji ya Haraka',
      callingBadge: 'Wito Wetu wa Kikristo',
      scriptureQuote:
        '“Dini iliyo safi, isiyo na taka mbele za Mungu Baba ni hii, kwenda kuwatazama yatima na wajane katika dhiki yao.”',
      scriptureRef: 'Yakobo 1:27',
      appealBadge: 'Wito wa Mwisho',
      appealHeading: 'Kuwa Jibu la Maombi ya Mtoto Leo',
      appealBody:
        'Changia moja kwa moja kupitia PayPal au benki kuleta chakula, dawa, elimu, na makazi salama huko Wakiso.',
      bankLabel: 'Benki',
      accountNameLabel: 'Jina la Akaunti',
      accountNoLabel: 'Namba ya Akaunti',
      swiftLabel: 'Msimbo wa SWIFT',
      donateCta: 'Changia Sasa',
      contactCta: 'Wasiliana Nasi',
    },
    footer: {
      taglinePrefix: 'Kushiriki Upendo wa Mungu huko',
      foundedByPrefix: 'Ilianzishwa na',
      sendMessage: 'Tutumie ujumbe au ombi la maombi',
      stayInTouch: 'Endelea kuwasiliana',
      newsletterDesc: 'Jiandikishe kupokea taarifa za maombi na habari za huduma huko Wakiso.',
      emailPlaceholder: 'Barua pepe yako',
      subscribe: 'Jiandikishe',
      emailError: 'Tafadhali weka barua pepe sahihi.',
      emailSuccess: 'Asante kwa kujiunga na taarifa za Kaweesa Children’s Ministries.',
      columns: ['Kurasa', 'Huduma', 'Mahitaji', 'Wasiliana'],
      marqueePart1: 'KUSHIRIKI UPENDO WA MUNGU',
      marqueePart2: 'MTOTO MMOJA KWA WAKATI MMOJA',
      donateCta: 'Changia Sasa',
      privacy: 'Sera ya Faragha',
      accountability: 'Uwajibikaji',
      contact: 'Wasiliana Nasi',
    },
    modals: {
      donateTitle: 'Changia Kaweesa Children’s Ministries',
      paypalTab: 'PayPal',
      bankTab: 'Uhamisho wa Benki',
      giftDesignation: 'Matumizi ya Mchango',
      whereMostNeeded: 'Palipo na Uhitaji Zaidi',
      urgentNeedsFund: 'Mfuko wa Mahitaji ya Haraka',
      projects2027Fund: 'Mfuko wa Miradi ya 2027',
      customAmountLabel: 'Au Weka Kiasi Chako (USD)',
      customAmountPlaceholder: 'Kiasi chochote',
      officialPaypalLabel: 'Kiungo Rasmi cha PayPal',
      copyLink: 'Nakili Kiungo',
      copied: 'Imenakiliwa',
      giveViaPaypal: 'Changia kupitia PayPal',
      directBankTransfer: 'Uhamisho wa Benki Moja kwa Moja',
      copyAll: 'Nakili Yote',
      allCopied: 'Yote Yamenakiliwa',
      supportPrefix: 'Unga Mkono',
      close: 'Funga',
      contactBadge: 'Wasiliana Nasi',
      yourName: 'Jina Lako',
      yourEmail: 'Barua Pepe Yako',
      messageLabel: 'Ujumbe',
      sendMessage: 'Tuma Ujumbe',
      messageReceived: 'Ujumbe Umepokelewa',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À propos',
      mission: 'Notre Mission',
      programs: 'Programmes',
      impact: 'Impact',
      stories: 'Témoignages',
      contact: 'Contact',
      donate: 'Donner',
      donateNow: 'Faire un don',
      languageLabel: 'Langue',
      detectedLocation: 'Langue de votre région',
      chooseLanguage: 'Choisir une langue',
      toggleToLocal: 'Passer en français',
      toggleToEnglish: 'Passer en anglais',
    },
    hero: {
      headline: 'Partager l’amour de Dieu, un enfant à la fois.',
      subtitle:
        'Kaweesa Children’s Ministries est une association chrétienne dans le district de Wakiso, en Ouganda—au service des enfants vulnérables, des orphelins, des enfants des rues, des mères âgées et des personnes handicapées.',
      donateCta: 'Faire un don',
      programsCta: 'Nos Programmes',
      footnote:
        'Au service des enfants et des familles vulnérables à Wakiso, Ouganda : nourriture, soins médicaux, éducation et abri sûr.',
    },
    about: {
      badge: 'À propos · District de Wakiso, Ouganda',
      heading:
        'Kaweesa Children’s Ministries soutient les enfants vulnérables, les orphelins, les enfants des rues, les mères âgées et les personnes handicapées',
      needsLabel: 'Les besoins des enfants vulnérables',
      needsLead:
        'Dans le district de Wakiso, en Ouganda, les orphelins et les enfants des rues font face à la faim, à l’interruption scolaire, aux maladies non soignées et à l’insécurité—tandis que les mères âgées et les personnes handicapées luttent souvent seules.',
      missionLabel: 'Notre Mission',
      missionP1Before: 'Fondée par ',
      missionP1After:
        " et enregistrée en Ouganda sous le nom KAWEESA CHILDREN'S MINISTRY LIMITED (URSB Reg. No. 80034726846345), notre organisation chrétienne reflète la compassion de Jésus-Christ de manière concrète à travers Wakiso.",
      missionP2:
        'Notre mission va au-delà de l’aide d’urgence : nous restaurons la dignité, protégeons les enfants selon des normes strictes et entourons les plus vulnérables de nourriture, de soins, d’éducation, d’un abri sûr et d’un amour chrétien sincère.',
      donateCta: 'Faire un don',
      missionCta: 'Notre Mission',
    },
    programs: {
      badge: 'Nos Programmes',
      heading: 'Nos Programmes & Actions Communautaires',
      subtitle:
        'Nous transformons la compassion chrétienne en actions concrètes chaque jour à Wakiso—en soutenant les enfants, les orphelins, les mères âgées et les personnes handicapées.',
      learnMore: 'En savoir plus',
      items: {
        'education-support': {
          title: 'Éducation & Scolarité',
          description:
            'Frais de scolarité, uniformes, cahiers et accompagnement bienveillant pour les orphelins et enfants vulnérables à Wakiso.',
        },
        'food-nutrition': {
          title: 'Nourriture & Repas Quotidiens',
          description:
            'Repas chauds, paniers alimentaires et nutrition saine pour les enfants affamés et les mères âgées.',
        },
        'safe-shelter': {
          title: 'Abri Sûr',
          description:
            'Hébergement protecteur, literie et accompagnement familial pour les orphelins et les enfants des rues.',
        },
        'medicine-healthcare': {
          title: 'Médecine & Soins',
          titleLines: ['Médecine &', 'Soins de Santé'],
          description:
            'Consultations médicales, médicaments essentiels et soins attentifs pour les enfants malades et les mères âgées.',
        },
        'elderly-disability-care': {
          title: 'Mères Âgées & Handicap',
          description:
            'Accompagnement des mères âgées élevant des orphelins et soutien digne aux personnes en situation de handicap.',
        },
        'christian-fellowship': {
          title: 'Foi & Espérance',
          description:
            'Partager l’amour de Dieu à travers les récits bibliques, la communion fraternelle et un mentorat centré sur le Christ.',
        },
      },
    },
    projects2027: {
      badge: 'Vision d’Avenir · 2027',
      heading: 'Nos Projets 2027',
      subtitle:
        'En 2027, notre action à Wakiso se concentre sur la visite personnelle et le soin de quatre groupes très vulnérables—afin qu’aucune future mère, personne âgée, enfant des rues ou enfant handicapé ne soit seul.',
      supportCta: 'Soutenir les Projets 2027',
      partnerCta: 'Devenir Partenaire',
      items: {
        '2027-hospital-mothers': {
          title: 'Visites aux Futures Mères Seules à l’Hôpital',
          subtitle: 'Présence & Soutien en Maternité',
          description:
            'Rendre visite aux femmes enceintes sans famille à leurs côtés dans les hôpitaux—offrant présence, prière et kits de naissance.',
          ctaLabel: 'Soutenir les Futures Mères',
        },
        '2027-elderly-care': {
          title: 'Visites & Soins aux Personnes Âgées',
          subtitle: 'Dignité & Aide Pratique',
          description:
            'Développer des visites régulières auprès des aînés vulnérables vivant seuls ou élevant leurs petits-enfants à Wakiso.',
          ctaLabel: 'Soutenir les Personnes Âgées',
        },
        '2027-street-children': {
          title: 'Aller vers les Enfants des Rues',
          subtitle: 'Repas Chauds & Réinsertion',
          description:
            'Renforcer notre présence auprès des enfants des rues avec des repas chauds, des soins médicaux et un chemin vers l’école.',
          ctaLabel: 'Soutenir les Enfants des Rues',
        },
        '2027-disabled-children': {
          title: 'Prendre Soin des Enfants Handicapés',
          subtitle: 'Amour Inclusif & Aide Quotidienne',
          description:
            'Marcher aux côtés des enfants handicapés et de leurs familles pour répondre à leurs besoins médicaux et quotidiens.',
          ctaLabel: 'Soutenir les Enfants Handicapés',
        },
      },
    },
    stories: {
      badge: 'Témoignages d’Espoir',
      heading: 'Histoires d’Espoir et de Transformation',
      subtitle:
        'Comment la compassion chrétienne transforme le quotidien à Wakiso, Ouganda. Les photos et récits sont partagés avec consentement et protection de l’enfance.',
      readMore: 'Lire la suite',
    },
    impact: {
      badge: 'Notre Impact',
      heading: 'Impact Vérifié. Vies Réelles.',
      subtitle:
        'Nous partageons uniquement des faits vérifiés de notre œuvre à Wakiso, Ouganda—avec une transparence totale envers chaque donateur.',
      donateCta: 'Faire un don',
      stewardshipCta: 'Gestion Vérifiée',
    },
    transparency: {
      badge: 'Crédibilité & Transparence',
      heading: 'Gestion Responsable, Enregistrée et Honnête',
      subtitle:
        'La confiance se gagne par la transparence. Retrouvez ci-dessous notre fondateur, notre certificat officiel URSB et notre engagement pour la protection de l’enfance.',
      inspectCert: 'Voir le Certificat Officiel',
      donateCta: 'Faire un don',
      incorporatedTag: 'Officiellement Enregistrée en République d’Ouganda',
      regNumberLabel: 'Numéro d’Enregistrement',
      dateLabel: 'Date d’Incorporation',
      authorityLabel: 'Autorité Officielle',
      founderBaseLabel: 'Fondateur & Siège',
      copy: 'Copier',
      copied: 'Copié',
      viewFullCert: 'Agrandir le Certificat',
      contactFounderPrefix: 'Contacter',
      recordsBadge: 'Archives Vérifiées',
      recordsHeading: 'Espace Dédié aux Documents Authentiques',
    },
    urgentNeeds: {
      badge: 'Besoins Urgents',
      headingLine1: 'Besoins Urgents à',
      headingLine2: 'Wakiso Aujourd’hui',
      subtitle:
        'Chaque jour, les enfants vulnérables, orphelins, mères âgées et personnes handicapées dépendent de besoins essentiels : nourriture, soins, éducation et abri.',
      donateUrgentCta: 'Soutenir les Besoins Urgents',
      callingBadge: 'Notre Vocation Chrétienne',
      scriptureQuote:
        '« La religion pure et sans tache devant Dieu notre Père consiste à visiter les orphelins et les veuves dans leurs afflictions. »',
      scriptureRef: 'Jacques 1:27',
      appealBadge: 'Appel Final',
      appealHeading: 'Soyez la Réponse à la Prière d’un Enfant Aujourd’hui',
      appealBody:
        'Donnez directement via PayPal ou virement bancaire pour apporter nourriture, soins, éducation et abri sûr à Wakiso.',
      bankLabel: 'Banque',
      accountNameLabel: 'Titulaire du Compte',
      accountNoLabel: 'N° de Compte',
      swiftLabel: 'Code SWIFT',
      donateCta: 'Faire un don',
      contactCta: 'Nous Contacter',
    },
    footer: {
      taglinePrefix: 'Partager l’amour de Dieu à',
      foundedByPrefix: 'Fondée par',
      sendMessage: 'Envoyer un message ou une demande de prière',
      stayInTouch: 'Rester en contact',
      newsletterDesc:
        'Inscrivez-vous pour recevoir des sujets de prière et des nouvelles vérifiées de Wakiso.',
      emailPlaceholder: 'Votre e-mail',
      subscribe: 'S’inscrire',
      emailError: 'Veuillez saisir une adresse e-mail valide.',
      emailSuccess: 'Merci de rejoindre les nouvelles de Kaweesa Children’s Ministries.',
      columns: ['Pages', 'Ministère', 'Besoins Urgents', 'Connexion'],
      marqueePart1: 'PARTAGER L’AMOUR DE DIEU',
      marqueePart2: 'UN ENFANT À LA FOIS',
      donateCta: 'Faire un don',
      privacy: 'Confidentialité',
      accountability: 'Transparence',
      contact: 'Contact',
    },
    modals: {
      donateTitle: 'Faire un don à Kaweesa Children’s Ministries',
      paypalTab: 'PayPal',
      bankTab: 'Virement Bancaire',
      giftDesignation: 'Affectation du don (à indiquer en note)',
      whereMostNeeded: 'Là où le besoin est le plus urgent',
      urgentNeedsFund: 'Fonds Besoins Urgents',
      projects2027Fund: 'Fonds Projets 2027',
      customAmountLabel: 'Ou saisir un montant libre (USD)',
      customAmountPlaceholder: 'Tout montant',
      officialPaypalLabel: 'Lien PayPal Officiel',
      copyLink: 'Copier le lien',
      copied: 'Copié',
      giveViaPaypal: 'Donner via PayPal',
      directBankTransfer: 'Virement Bancaire Direct',
      copyAll: 'Tout copier',
      allCopied: 'Tout copié',
      supportPrefix: 'Soutenir',
      close: 'Fermer',
      contactBadge: 'Contact',
      yourName: 'Votre nom',
      yourEmail: 'Votre e-mail',
      messageLabel: 'Message',
      sendMessage: 'Envoyer',
      messageReceived: 'Message Reçu',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      about: 'Nosotros',
      mission: 'Misión',
      programs: 'Programas',
      impact: 'Impacto',
      stories: 'Historias',
      contact: 'Contacto',
      donate: 'Donar',
      donateNow: 'Donar Ahora',
      languageLabel: 'Idioma',
      detectedLocation: 'Idioma de tu ubicación',
      chooseLanguage: 'Elegir idioma',
      toggleToLocal: 'Cambiar a español',
      toggleToEnglish: 'Cambiar a inglés',
    },
    hero: {
      headline: 'Compartiendo el Amor de Dios, un Niño a la Vez.',
      subtitle:
        'Kaweesa Children’s Ministries es una organización cristiana en el distrito de Wakiso, Uganda—al servicio de niños vulnerables, huérfanos, niños de la calle, madres ancianas y personas con discapacidad.',
      donateCta: 'Donar Ahora',
      programsCta: 'Nuestros Programas',
      footnote:
        'Sirviendo a niños y familias vulnerables en Wakiso, Uganda con alimento, medicinas, educación y refugio seguro.',
    },
    about: {
      badge: 'Nosotros · Distrito de Wakiso, Uganda',
      heading:
        'Kaweesa Children’s Ministries Acompaña a Niños Vulnerables, Huérfanos, Niños de la Calle, Madres Ancianas y Personas con Discapacidad',
      needsLabel: 'Las Necesidades de los Niños Vulnerables',
      needsLead:
        'En el distrito de Wakiso, Uganda, los huérfanos y los niños en situación de calle enfrentan hambre, escolaridad interrumpida, enfermedades sin tratar y noches inseguras.',
      missionLabel: 'Nuestra Misión',
      missionP1Before: 'Fundada por ',
      missionP1After:
        " e incorporada en Uganda como KAWEESA CHILDREN'S MINISTRY LIMITED (URSB Reg. No. 80034726846345), reflejamos la compasión de Jesucristo de manera práctica en Wakiso.",
      missionP2:
        'Nuestra misión va más allá de la ayuda inmediata: restauramos la dignidad, protegemos a la niñez y brindamos alimento, medicina, educación, refugio y amor cristiano genuino.',
      donateCta: 'Donar Ahora',
      missionCta: 'Nuestra Misión',
    },
    programs: {
      badge: 'Nuestros Programas',
      heading: 'Programas y Obra Comunitaria',
      subtitle:
        'Convertimos la compasión cristiana en acción diaria en el distrito de Wakiso.',
      learnMore: 'Saber Más',
      items: {
        'education-support': {
          title: 'Educación y Escuela',
          description:
            'Apoyo con matrículas, uniformes, cuadernos y mentoría escolar para huérfanos y niños vulnerables en Wakiso.',
        },
        'food-nutrition': {
          title: 'Alimentos y Comidas Diarias',
          description:
            'Comidas calientes, canastas básicas y nutrición limpia para niños con hambre y madres ancianas.',
        },
        'safe-shelter': {
          title: 'Refugio Seguro',
          description:
            'Alojamiento seguro, mantas y cuidado familiar para huérfanos y niños de la calle.',
        },
        'medicine-healthcare': {
          title: 'Medicina y Salud',
          titleLines: ['Medicina y', 'Atención Médica'],
          description:
            'Visitas clínicas, medicinas esenciales y cuidado compasivo para niños enfermos y madres ancianas.',
        },
        'elderly-disability-care': {
          title: 'Madres Ancianas y Discapacidad',
          description:
            'Acompañamiento a madres ancianas que crían huérfanos y apoyo digno a personas con discapacidad.',
        },
        'christian-fellowship': {
          title: 'Fe y Esperanza',
          description:
            'Compartiendo el amor de Dios a través de historias bíblicas, compañerismo alegre y mentoría cristiana.',
        },
      },
    },
    projects2027: {
      badge: 'Mirando Adelante · Visión 2027',
      heading: 'Nuestros Proyectos 2027',
      subtitle:
        'En 2027 nos enfocamos en visitar y cuidar personalmente a cuatro grupos muy vulnerables en Wakiso para que nadie camine solo.',
      supportCta: 'Apoyar Proyectos 2027',
      partnerCta: 'Colaborar',
      items: {
        '2027-hospital-mothers': {
          title: 'Visitas a Madres Embarazadas Solas en Hospitales',
          subtitle: 'Compañía y Cuidado en Maternidad',
          description:
            'Visitando a futuras madres sin familia a su lado en hospitales locales—ofreciendo compañía, oración y kits de parto.',
          ctaLabel: 'Apoyar a Futuras Madres',
        },
        '2027-elderly-care': {
          title: 'Visitas y Cuidado de Adultos Mayores',
          subtitle: 'Dignidad y Apoyo Práctico',
          description:
            'Ampliando visitas domiciliarias regulares para adultos mayores solos o a cargo de nietos huérfanos.',
          ctaLabel: 'Apoyar a los Mayores',
        },
        '2027-street-children': {
          title: 'Alcance a Niños en la Calle',
          subtitle: 'Comidas Calientes y Restauración',
          description:
            'Llevando alimento caliente, atención médica y caminos seguros hacia el refugio y la escuela.',
          ctaLabel: 'Apoyar Alcance en Calles',
        },
        '2027-disabled-children': {
          title: 'Cuidado de Niños con Discapacidad',
          subtitle: 'Amor Inclusivo y Asistencia Diaria',
          description:
            'Acompañando a niños con discapacidad y sus cuidadores con apoyo médico, de movilidad y diario.',
          ctaLabel: 'Apoyar a Niños con Discapacidad',
        },
      },
    },
    stories: {
      badge: 'Historias de Esperanza',
      heading: 'Historias de Esperanza y Transformación',
      subtitle:
        'Cómo el cuidado cristiano transforma la vida diaria en Wakiso, Uganda.',
      readMore: 'Leer Más',
    },
    impact: {
      badge: 'Nuestro Impacto',
      heading: 'Impacto Verificado. Vidas Reales.',
      subtitle:
        'Compartimos únicamente hechos verificados de nuestra labor en Wakiso, Uganda—con total honestidad para cada donante.',
      donateCta: 'Donar Ahora',
      stewardshipCta: 'Gestión Verificada',
    },
    transparency: {
      badge: 'Credibilidad y Transparencia',
      heading: 'Gestión Responsable, Registrada y Honesta',
      subtitle:
        'La confianza se gana con apertura. Aquí encontrarás nuestro certificado oficial URSB y nuestro compromiso con la protección infantil.',
      inspectCert: 'Ver Certificado de Registro',
      donateCta: 'Donar Ahora',
      incorporatedTag: 'Oficialmente Registrada en la República de Uganda',
      regNumberLabel: 'Número de Registro',
      dateLabel: 'Fecha de Incorporación',
      authorityLabel: 'Autoridad Emisora',
      founderBaseLabel: 'Fundador y Sede',
      copy: 'Copiar',
      copied: 'Copiado',
      viewFullCert: 'Ver Certificado Completo',
      contactFounderPrefix: 'Contactar a',
      recordsBadge: 'Registros Verificados',
      recordsHeading: 'Espacio para Documentación Auténtica',
    },
    urgentNeeds: {
      badge: 'Necesidades Urgentes',
      headingLine1: 'Necesidades Urgentes en',
      headingLine2: 'Wakiso Hoy',
      subtitle:
        'Cada día, niños vulnerables, huérfanos, madres ancianas y personas con discapacidad dependen de alimento, medicina, educación y refugio.',
      donateUrgentCta: 'Donar a Necesidades Urgentes',
      callingBadge: 'Nuestro Llamado Cristiano',
      scriptureQuote:
        '“La religión pura y sin mancha delante de Dios nuestro Padre es esta: atender a los huérfanos y a las viudas en sus aflicciones.”',
      scriptureRef: 'Santiago 1:27',
      appealBadge: 'Llamado Final',
      appealHeading: 'Sé la Respuesta a la Oración de un Niño Hoy',
      appealBody:
        'Dona directamente por PayPal o transferencia bancaria para llevar alimento, medicina, educación y refugio seguro a Wakiso.',
      bankLabel: 'Banco',
      accountNameLabel: 'Titular de la Cuenta',
      accountNoLabel: 'N.º de Cuenta',
      swiftLabel: 'Código SWIFT',
      donateCta: 'Donar Ahora',
      contactCta: 'Contáctanos',
    },
    footer: {
      taglinePrefix: 'Compartiendo el Amor de Dios en',
      foundedByPrefix: 'Fundada por',
      sendMessage: 'Envíanos un mensaje o petición de oración',
      stayInTouch: 'Mantente en contacto',
      newsletterDesc:
        'Suscríbete para recibir motivos de oración y noticias verificadas de Wakiso.',
      emailPlaceholder: 'Tu correo electrónico',
      subscribe: 'Suscribirse',
      emailError: 'Por favor ingresa un correo electrónico válido.',
      emailSuccess: 'Gracias por unirte a las noticias de Kaweesa Children’s Ministries.',
      columns: ['Páginas', 'Ministerio', 'Necesidades', 'Conectar'],
      marqueePart1: 'COMPARTIENDO EL AMOR DE DIOS',
      marqueePart2: 'UN NIÑO A LA VEZ',
      donateCta: 'Donar Ahora',
      privacy: 'Política de Privacidad',
      accountability: 'Transparencia',
      contact: 'Contacto',
    },
    modals: {
      donateTitle: 'Donar a Kaweesa Children’s Ministries',
      paypalTab: 'PayPal',
      bankTab: 'Transferencia Bancaria',
      giftDesignation: 'Destino del donativo',
      whereMostNeeded: 'Donde Más Se Necesite',
      urgentNeedsFund: 'Fondo de Necesidades Urgentes',
      projects2027Fund: 'Fondo de Proyectos 2027',
      customAmountLabel: 'O ingresa otra cantidad (USD)',
      customAmountPlaceholder: 'Cualquier monto',
      officialPaypalLabel: 'Enlace Oficial de PayPal',
      copyLink: 'Copiar Enlace',
      copied: 'Copiado',
      giveViaPaypal: 'Donar vía PayPal',
      directBankTransfer: 'Transferencia Bancaria Directa',
      copyAll: 'Copiar Todo',
      allCopied: 'Todo Copiado',
      supportPrefix: 'Apoyar',
      close: 'Cerrar',
      contactBadge: 'Contacto',
      yourName: 'Tu Nombre',
      yourEmail: 'Tu Correo',
      messageLabel: 'Mensaje',
      sendMessage: 'Enviar Mensaje',
      messageReceived: 'Mensaje Recibido',
    },
  },
  de: {
    nav: {
      home: 'Startseite',
      about: 'Über uns',
      mission: 'Mission',
      programs: 'Programme',
      impact: 'Wirkung',
      stories: 'Geschichten',
      contact: 'Kontakt',
      donate: 'Spenden',
      donateNow: 'Jetzt spenden',
      languageLabel: 'Sprache',
      detectedLocation: 'Sprache Ihrer Region',
      chooseLanguage: 'Sprache wählen',
      toggleToLocal: 'Auf Deutsch wechseln',
      toggleToEnglish: 'Auf Englisch wechseln',
    },
    hero: {
      headline: 'Gottes Liebe teilen, ein Kind nach dem anderen.',
      subtitle:
        'Kaweesa Children’s Ministries ist ein christliches Hilfswerk im Distrikt Wakiso, Uganda—für bedürftige Kinder, Waisen, Straßenkinder, ältere Mütter und Menschen mit Behinderungen.',
      donateCta: 'Jetzt spenden',
      programsCta: 'Unsere Programme',
      footnote:
        'Wir helfen bedürftigen Kindern und Familien in Wakiso, Uganda mit Nahrung, Medizin, Bildung und sicherer Unterkunft.',
    },
    about: {
      badge: 'Über uns · Distrikt Wakiso, Uganda',
      heading:
        'Kaweesa Children’s Ministries steht an der Seite von bedürftigen Kindern, Waisen, Straßenkindern, älteren Müttern und Menschen mit Behinderungen',
      needsLabel: 'Die Bedürfnisse schutzbedürftiger Kinder',
      missionLabel: 'Unsere Mission',
      donateCta: 'Jetzt spenden',
      missionCta: 'Unsere Mission',
    },
    programs: {
      badge: 'Unsere Programme',
      heading: 'Unsere Programme & Gemeindearbeit',
      subtitle:
        'Wir verwandeln christliche Nächstenliebe täglich in praktische Hilfe im Distrikt Wakiso.',
      learnMore: 'Mehr erfahren',
      items: {
        'education-support': { title: 'Bildung & Schule' },
        'food-nutrition': { title: 'Nahrung & Tägliche Mahlzeiten' },
        'safe-shelter': { title: 'Sichere Unterkunft' },
        'medicine-healthcare': { title: 'Medizin & Gesundheit', titleLines: ['Medizin &', 'Gesundheit'] },
        'elderly-disability-care': { title: 'Ältere Mütter & Inklusion' },
        'christian-fellowship': { title: 'Glaube & Hoffnung' },
      },
    },
    projects2027: {
      badge: 'Ausblick · Vision 2027',
      heading: 'Unsere Projekte 2027',
      supportCta: 'Projekte 2027 unterstützen',
      partnerCta: 'Partner werden',
      items: {
        '2027-hospital-mothers': { title: 'Krankenhausbesuche für allein gelassene werdende Mütter', ctaLabel: 'Werdende Mütter unterstützen' },
        '2027-elderly-care': { title: 'Besuche & Pflege für ältere Menschen', ctaLabel: 'Seniorenhilfe unterstützen' },
        '2027-street-children': { title: 'Hilfe für Straßenkinder', ctaLabel: 'Straßenkinder unterstützen' },
        '2027-disabled-children': { title: 'Fürsorge für Kinder mit Behinderungen', ctaLabel: 'Inklusion unterstützen' },
      },
    },
    stories: {
      badge: 'Geschichten der Hoffnung',
      heading: 'Geschichten der Hoffnung und Veränderung',
      readMore: 'Mehr lesen',
    },
    impact: {
      badge: 'Unsere Wirkung',
      heading: 'Geprüfte Wirkung. Echte Leben.',
      donateCta: 'Jetzt spenden',
      stewardshipCta: 'Geprüfte Transparenz',
    },
    transparency: {
      badge: 'Glaubwürdigkeit & Transparenz',
      heading: 'Verantwortungsvoll, registriert und ehrlich',
      inspectCert: 'Registrierungszertifikat ansehen',
      donateCta: 'Jetzt spenden',
      copy: 'Kopieren',
      copied: 'Kopiert',
      viewFullCert: 'Zertifikat öffnen',
    },
    urgentNeeds: {
      badge: 'Dringende Hilfe',
      headingLine1: 'Dringende Bedürfnisse in',
      headingLine2: 'Wakiso heute',
      donateUrgentCta: 'Für dringende Hilfe spenden',
      callingBadge: 'Unsere christliche Berufung',
      scriptureQuote:
        '„Ein reiner und unbefleckter Gottesdienst vor Gott, dem Vater, ist der: die Waisen und Witwen in ihrer Trübsal besuchen.“',
      scriptureRef: 'Jakobus 1,27',
      appealBadge: 'Aufruf',
      appealHeading: 'Seien Sie heute die Antwort auf das Gebet eines Kindes',
      donateCta: 'Jetzt spenden',
      contactCta: 'Kontakt',
    },
    footer: {
      taglinePrefix: 'Gottes Liebe teilen in',
      foundedByPrefix: 'Gegründet von',
      sendMessage: 'Nachricht oder Gebetsanliegen senden',
      stayInTouch: 'In Kontakt bleiben',
      emailPlaceholder: 'Ihre E-Mail',
      subscribe: 'Abonnieren',
      marqueePart1: 'GOTTES LIEBE TEILEN',
      marqueePart2: 'EIN KIND NACH DEM ANDEREN',
      donateCta: 'Jetzt spenden',
      privacy: 'Datenschutz',
      accountability: 'Transparenz',
      contact: 'Kontakt',
    },
    modals: {
      donateTitle: 'Spenden an Kaweesa Children’s Ministries',
      paypalTab: 'PayPal',
      bankTab: 'Banküberweisung',
      copyLink: 'Link kopieren',
      copied: 'Kopiert',
      giveViaPaypal: 'Über PayPal spenden',
      copyAll: 'Alles kopieren',
      allCopied: 'Kopiert',
      close: 'Schließen',
      sendMessage: 'Nachricht senden',
    },
  },
  pt: {
    nav: {
      home: 'Início',
      about: 'Sobre Nós',
      mission: 'Missão',
      programs: 'Programas',
      impact: 'Impacto',
      stories: 'Histórias',
      contact: 'Contato',
      donate: 'Doar',
      donateNow: 'Doar Agora',
      languageLabel: 'Idioma',
      detectedLocation: 'Idioma da sua região',
      chooseLanguage: 'Escolher idioma',
      toggleToLocal: 'Mudar para português',
      toggleToEnglish: 'Mudar para inglês',
    },
    hero: {
      headline: 'Compartilhando o Amor de Deus, Uma Criança de Cada Vez.',
      subtitle:
        'Kaweesa Children’s Ministries é uma instituição cristã no distrito de Wakiso, Uganda—cuidando de crianças vulneráveis, órfãos, crianças em situação de rua, mães idosas e pessoas com deficiência.',
      donateCta: 'Doar Agora',
      programsCta: 'Nossos Programas',
      footnote:
        'Servindo crianças e famílias em Wakiso, Uganda com alimentação, remédios, educação e abrigo seguro.',
    },
    about: {
      badge: 'Sobre Nós · Distrito de Wakiso, Uganda',
      heading:
        'Kaweesa Children’s Ministries Apoia Crianças Vulneráveis, Órfãos, Crianças de Rua, Mães Idosas e Pessoas com Deficiência',
      needsLabel: 'As Necessidades das Crianças Vulneráveis',
      missionLabel: 'Nossa Missão',
      donateCta: 'Doar Agora',
      missionCta: 'Nossa Missão',
    },
    programs: {
      badge: 'Nossos Programas',
      heading: 'Nossos Programas e Ação Comunitária',
      learnMore: 'Saiba Mais',
      items: {
        'education-support': { title: 'Educação e Escola' },
        'food-nutrition': { title: 'Alimentação Diária' },
        'safe-shelter': { title: 'Abrigo Seguro' },
        'medicine-healthcare': { title: 'Medicina e Saúde', titleLines: ['Medicina e', 'Saúde'] },
        'elderly-disability-care': { title: 'Mães Idosas e Deficiência' },
        'christian-fellowship': { title: 'Fé e Esperança' },
      },
    },
    projects2027: {
      badge: 'Visão de Futuro · 2027',
      heading: 'Nossos Projetos 2027',
      supportCta: 'Apoiar Projetos 2027',
      partnerCta: 'Seja Parceiro',
    },
    stories: {
      badge: 'Histórias de Esperança',
      heading: 'Histórias de Esperança e Transformação',
      readMore: 'Ler Mais',
    },
    impact: {
      badge: 'Nosso Impacto',
      heading: 'Impacto Verificado. Vidas Reais.',
      donateCta: 'Doar Agora',
      stewardshipCta: 'Transparência Verificada',
    },
    transparency: {
      badge: 'Credibilidade e Transparência',
      heading: 'Gestão Responsável, Registrada e Honesta',
      inspectCert: 'Ver Certificado de Registro',
      donateCta: 'Doar Agora',
      copy: 'Copiar',
      copied: 'Copiado',
      viewFullCert: 'Ver Certificado Completo',
    },
    urgentNeeds: {
      badge: 'Necessidades Urgentes',
      headingLine1: 'Necessidades Urgentes em',
      headingLine2: 'Wakiso Hoje',
      donateUrgentCta: 'Doar para Necessidades Urgentes',
      callingBadge: 'Nosso Chamado Cristão',
      scriptureQuote:
        '“A religião que Deus, o nosso Pai, aceita como pura e imaculada é esta: cuidar dos órfãos e das viúvas em suas dificuldades.”',
      scriptureRef: 'Tiago 1:27',
      appealBadge: 'Apelo Final',
      appealHeading: 'Seja a Resposta à Oração de uma Criança Hoje',
      donateCta: 'Doar Agora',
      contactCta: 'Fale Conosco',
    },
    footer: {
      taglinePrefix: 'Compartilhando o Amor de Deus em',
      foundedByPrefix: 'Fundada por',
      sendMessage: 'Envie uma mensagem ou pedido de oração',
      stayInTouch: 'Fique em contato',
      emailPlaceholder: 'Seu e-mail',
      subscribe: 'Inscrever-se',
      marqueePart1: 'COMPARTILHANDO O AMOR DE DEUS',
      marqueePart2: 'UMA CRIANÇA DE CADA VEZ',
      donateCta: 'Doar Agora',
      privacy: 'Privacidade',
      accountability: 'Transparência',
      contact: 'Contato',
    },
    modals: {
      donateTitle: 'Doar para Kaweesa Children’s Ministries',
      paypalTab: 'PayPal',
      bankTab: 'Transferência Bancária',
      copyLink: 'Copiar Link',
      copied: 'Copiado',
      giveViaPaypal: 'Doar via PayPal',
      copyAll: 'Copiar Tudo',
      allCopied: 'Copiado',
      close: 'Fechar',
      sendMessage: 'Enviar Mensagem',
    },
  },
  nl: {
    nav: {
      home: 'Home',
      about: 'Over ons',
      mission: 'Missie',
      programs: 'Programma’s',
      impact: 'Impact',
      stories: 'Verhalen',
      contact: 'Contact',
      donate: 'Doneer',
      donateNow: 'Doneer Nu',
      languageLabel: 'Taal',
      detectedLocation: 'Taal van uw regio',
      chooseLanguage: 'Kies taal',
      toggleToLocal: 'Schakel naar Nederlands',
      toggleToEnglish: 'Schakel naar Engels',
    },
    hero: {
      headline: 'Gods liefde delen, kind voor kind.',
      subtitle:
        'Kaweesa Children’s Ministries is een christelijke liefdadigheidsorganisatie in het district Wakiso, Oeganda—voor kwetsbare kinderen, wezen, straatkinderen, oudere moeders en mensen met een beperking.',
      donateCta: 'Doneer Nu',
      programsCta: 'Onze Programma’s',
    },
    about: {
      badge: 'Over ons · Wakiso District, Oeganda',
      donateCta: 'Doneer Nu',
      missionCta: 'Onze Missie',
    },
    programs: {
      badge: 'Onze Programma’s',
      heading: 'Onze Programma’s & Gemeenschapswerk',
      learnMore: 'Meer lezen',
    },
    projects2027: {
      badge: 'Vooruitkijken · Visie 2027',
      heading: 'Onze 2027 Projecten',
      supportCta: 'Steun 2027 Projecten',
      partnerCta: 'Word Partner',
    },
    stories: {
      badge: 'Verhalen van Hoop',
      heading: 'Verhalen van Hoop en Transformatie',
      readMore: 'Lees meer',
    },
    impact: {
      badge: 'Onze Impact',
      heading: 'Geverifieerde Impact. Echte Levens.',
      donateCta: 'Doneer Nu',
    },
    transparency: {
      badge: 'Geloofwaardigheid & Transparantie',
      heading: 'Verantwoord, geregistreerd en eerlijk beheer',
      inspectCert: 'Bekijk Registratiecertificaat',
      donateCta: 'Doneer Nu',
      copy: 'Kopiëren',
      copied: 'Gekopieerd',
    },
    urgentNeeds: {
      badge: 'Dringende Noden',
      headingLine1: 'Dringende Noden in',
      headingLine2: 'Wakiso Vandaag',
      donateUrgentCta: 'Doneer voor Dringende Noden',
      donateCta: 'Doneer Nu',
      contactCta: 'Contact',
    },
    footer: {
      taglinePrefix: 'Gods liefde delen in',
      subscribe: 'Aanmelden',
      donateCta: 'Doneer Nu',
      marqueePart1: 'GODS LIEFDE DELEN',
      marqueePart2: 'KIND VOOR KIND',
    },
    modals: {
      donateTitle: 'Doneer aan Kaweesa Children’s Ministries',
      bankTab: 'Bankoverschrijving',
      giveViaPaypal: 'Doneer via PayPal',
      close: 'Sluiten',
    },
  },
  it: {
    nav: {
      home: 'Home',
      about: 'Chi Siamo',
      mission: 'Missione',
      programs: 'Programmi',
      impact: 'Impatto',
      stories: 'Storie',
      contact: 'Contatti',
      donate: 'Dona',
      donateNow: 'Dona Ora',
      languageLabel: 'Lingua',
      detectedLocation: 'Lingua della tua area',
      chooseLanguage: 'Scegli lingua',
      toggleToLocal: 'Passa all’italiano',
      toggleToEnglish: 'Passa all’inglese',
    },
    hero: {
      headline: 'Condividere l’Amore di Dio, un Bambino alla Volta.',
      subtitle:
        'Kaweesa Children’s Ministries è un’organizzazione cristiana nel distretto di Wakiso, Uganda—al fianco di bambini vulnerabili, orfani, bambini di strada, madri anziane e persone con disabilità.',
      donateCta: 'Dona Ora',
      programsCta: 'I Nostri Programmi',
    },
    about: {
      badge: 'Chi Siamo · Distretto di Wakiso, Uganda',
      donateCta: 'Dona Ora',
      missionCta: 'La Nostra Missione',
    },
    programs: {
      badge: 'I Nostri Programmi',
      heading: 'Programmi e Impegno Comunitario',
      learnMore: 'Scopri di più',
    },
    projects2027: {
      badge: 'Guardando Avanti · Visione 2027',
      heading: 'I Nostri Progetti 2027',
      supportCta: 'Sostieni i Progetti 2027',
      partnerCta: 'Collabora con Noi',
    },
    stories: {
      badge: 'Storie di Speranza',
      heading: 'Storie di Speranza e Trasformazione',
      readMore: 'Leggi di più',
    },
    impact: {
      badge: 'Il Nostro Impatto',
      heading: 'Impatto Verificato. Vite Reali.',
      donateCta: 'Dona Ora',
    },
    transparency: {
      badge: 'Credibilità e Trasparenza',
      heading: 'Gestione Responsabile, Registrata e Onesta',
      inspectCert: 'Visualizza Certificato URSB',
      donateCta: 'Dona Ora',
      copy: 'Copia',
      copied: 'Copiato',
    },
    urgentNeeds: {
      badge: 'Bisogni Urgenti',
      headingLine1: 'Bisogni Urgenti a',
      headingLine2: 'Wakiso Oggi',
      donateUrgentCta: 'Dona per i Bisogni Urgenti',
      donateCta: 'Dona Ora',
      contactCta: 'Contattaci',
    },
    footer: {
      taglinePrefix: 'Condividere l’Amore di Dio a',
      subscribe: 'Iscriviti',
      donateCta: 'Dona Ora',
      marqueePart1: 'CONDIVIDERE L’AMORE DI DIO',
      marqueePart2: 'UN BAMBINO ALLA VOLTA',
    },
    modals: {
      donateTitle: 'Dona a Kaweesa Children’s Ministries',
      bankTab: 'Bonifico Bancario',
      giveViaPaypal: 'Dona con PayPal',
      close: 'Chiudi',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      mission: 'رسالتنا',
      programs: 'برامجنا',
      impact: 'أثرنا',
      stories: 'قصص الأمل',
      contact: 'تواصل معنا',
      donate: 'تبرع',
      donateNow: 'تبرع الآن',
      languageLabel: 'اللغة',
      detectedLocation: 'لغة موقعك',
      chooseLanguage: 'اختر اللغة',
      toggleToLocal: 'التبديل إلى العربية',
      toggleToEnglish: 'التبديل إلى الإنجليزية',
    },
    hero: {
      headline: 'مشاركة محبة الله، طفلًا واحدًا في كل مرة.',
      subtitle:
        'مؤسسة كاويسا لخدمة الأطفال هي جمعية خيرية مسيحية في مقاطعة واكيسو بأوغندا—تعتني بالأطفال المحتاجين والأيتام وأطفال الشوارع والأمهات المسنات وذوي الإعاقة.',
      donateCta: 'تبرع الآن',
      programsCta: 'برامجنا',
    },
    about: {
      badge: 'من نحن · مقاطعة واكيسو، أوغندا',
      donateCta: 'تبرع الآن',
      missionCta: 'رسالتنا',
    },
    programs: {
      badge: 'برامجنا',
      heading: 'برامجنا والعمل المجتمعي',
      learnMore: 'اقرأ المزيد',
    },
    projects2027: {
      badge: 'رؤية 2027',
      heading: 'مشاريعنا لعام 2027',
      supportCta: 'ادعم مشاريع 2027',
      partnerCta: 'شاركنا العمل',
    },
    stories: {
      badge: 'قصص الأمل',
      heading: 'قصص الأمل والتحول',
      readMore: 'اقرأ المزيد',
    },
    impact: {
      badge: 'أثرنا',
      heading: 'أثر موثق. حياة حقيقية.',
      donateCta: 'تبرع الآن',
    },
    transparency: {
      badge: 'المصداقية والشفافية',
      heading: 'إدارة مسؤولة ومسجلة وشفافة',
      inspectCert: 'عرض شهادة التسجيل',
      donateCta: 'تبرع الآن',
      copy: 'نسخ',
      copied: 'تم النسخ',
    },
    urgentNeeds: {
      badge: 'احتياجات عاجلة',
      headingLine1: 'احتياجات عاجلة في',
      headingLine2: 'واكيسو اليوم',
      donateUrgentCta: 'تبرع للاحتياجات العاجلة',
      donateCta: 'تبرع الآن',
      contactCta: 'تواصل معنا',
    },
    footer: {
      taglinePrefix: 'مشاركة محبة الله في',
      subscribe: 'اشترك',
      donateCta: 'تبرع الآن',
      marqueePart1: 'مشاركة محبة الله',
      marqueePart2: 'طفلًا واحدًا في كل مرة',
    },
    modals: {
      donateTitle: 'تبرع لمؤسسة كاويسا للأطفال',
      bankTab: 'تحويل بنكي',
      giveViaPaypal: 'التبرع عبر PayPal',
      close: 'إغلاق',
    },
  },
};

const CACHE: Partial<Record<LanguageCode, LocalizedContent>> = {
  en: EN_CONTENT,
};

export function getTranslations(lang: LanguageCode): LocalizedContent {
  if (CACHE[lang]) return CACHE[lang]!;
  const merged = deepMerge(
    EN_CONTENT as unknown as Record<string, unknown>,
    OVERRIDES[lang as Exclude<LanguageCode, 'en'>] as DeepPartial<Record<string, unknown>>
  ) as unknown as LocalizedContent;
  CACHE[lang] = merged;
  return merged;
}

export function getLanguageOption(code: LanguageCode): LanguageOption {
  return LANGUAGES.find((l) => l.code === code) || LANGUAGES[0];
}
