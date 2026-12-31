import { useState } from 'react';
import {
  ShieldCheck,
  FileCheck2,
  UserCheck,
  HeartHandshake,
  Cross,
  Users,
  Layers,
  Wallet,
  Mail,
  Copy,
  Check,
  Maximize2,
  Camera,
  FileText,
  MessageSquareQuote,
  Heart,
  ChevronDown,
  Eye,
  Download,
} from 'lucide-react';
import {
  MEMORANDUM_ARTICLES_PDF,
  MINISTRY_CONTACT,
  REGISTRATION_INFO,
  TRANSPARENCY_PILLARS,
} from '../data/siteContent';
import { useLanguage } from '../i18n/LanguageContext';

interface TransparencySectionProps {
  onDonateClick: (defaultProgram?: string) => void;
  onContactClick: () => void;
  onViewCertificate: () => void;
  onViewMemorandum: () => void;
}

function PillarIcon({ id }: { id: string }) {
  const cls = 'w-4 h-4 text-[#111111] shrink-0';
  switch (id) {
    case 'founder':
      return <UserCheck className={cls} aria-hidden="true" />;
    case 'why-established':
      return <HeartHandshake className={cls} aria-hidden="true" />;
    case 'christian-foundation':
      return <Cross className={cls} aria-hidden="true" />;
    case 'communities-served':
      return <Users className={cls} aria-hidden="true" />;
    case 'current-programs':
      return <Layers className={cls} aria-hidden="true" />;
    case 'how-donations-used':
      return <Wallet className={cls} aria-hidden="true" />;
    case 'child-safeguarding':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    default:
      return <Mail className={cls} aria-hidden="true" />;
  }
}

export function TransparencySection({
  onDonateClick,
  onContactClick,
  onViewCertificate,
  onViewMemorandum,
}: TransparencySectionProps) {
  const { t } = useLanguage();
  const [copiedReg, setCopiedReg] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqItems = [
    {
      q: 'Is Kaweesa Children’s Ministries an officially registered charity in Uganda?',
      a: `Yes. Kaweesa Children’s Ministries is legally incorporated in the Republic of Uganda as ${REGISTRATION_INFO.legalName}, a nonprofit company ${REGISTRATION_INFO.entityType}, registered on ${REGISTRATION_INFO.incorporationDate} under URSB Registration Number ${REGISTRATION_INFO.registrationNumber}.`,
    },
    {
      q: 'Who does Kaweesa Children’s Ministries serve and where is it located?',
      a: `Founded by ${MINISTRY_CONTACT.founder}, the ministry operates directly in ${MINISTRY_CONTACT.location}—serving vulnerable children, orphans, street children, elderly mothers, and people with disabilities with food, medicine, education, safe shelter, and Christian care.`,
    },
    {
      q: 'How can I donate to Kaweesa Children’s Ministries?',
      a: 'Supporters can give directly online via PayPal at paypal.me/Fiona202283 or by direct bank transfer to Equity Bank Uganda Ltd (Account Name: Kaweesa Medard, Account Number: 1011101249360, SWIFT Code: EQBLUGKA).',
    },
    {
      q: 'What are Kaweesa Children’s Ministries’ 2027 outreach projects?',
      a: 'Our 2027 projects focus on four vulnerable groups in Wakiso District: visiting pregnant mothers who have no one beside them in hospitals, visiting and caring for elderly people, reaching children living on the streets, and supporting children with disabilities.',
    },
  ];

  const handleCopyRegNumber = async () => {
    try {
      await navigator.clipboard.writeText(REGISTRATION_INFO.registrationNumber);
      setCopiedReg(true);
      setTimeout(() => setCopiedReg(false), 2200);
    } catch {
      setCopiedReg(true);
      setTimeout(() => setCopiedReg(false), 2200);
    }
  };

  const [cardPhotos, cardReports, cardTestimonials] = t.transparency.recordsCards;

  return (
    <section
      id="transparency"
      className="w-full bg-white py-16 sm:py-24 lg:py-28 border-t border-[#EFEFEF] scroll-mt-6"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[680px]">
            <span className="inline-block -rotate-[2deg] rounded-full bg-[#73EEC7] px-3.5 py-1.5 font-display text-[11px] sm:text-[12px] font-semibold text-[#111111] tracking-[-0.01em] mb-4">
              {t.transparency.badge}
            </span>

            <h2 className="font-display text-[#111111] font-medium tracking-[-0.028em] leading-[1.12] text-[30px] sm:text-[40px] lg:text-[46px] [text-wrap:balance]">
              {t.transparency.heading}
            </h2>

            <p className="mt-4 text-[#4A4A4A] text-[13.5px] sm:text-[15px] leading-[1.65] max-w-[600px]">
              {t.transparency.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onViewCertificate}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DCDCDC] bg-white px-5 py-2.5 min-h-[44px] text-[12.5px] font-medium text-[#111111] hover:bg-[#F7F7F7] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <FileCheck2 className="w-4 h-4 text-[#55A583]" aria-hidden="true" />
              {t.transparency.inspectCert}
            </button>
            <button
              type="button"
              onClick={() => onDonateClick()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-2.5 min-h-[44px] text-[12.5px] font-medium text-white hover:bg-[#262626] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D0D0D]"
            >
              <Heart className="w-3.5 h-3.5 fill-white text-white" aria-hidden="true" />
              {t.transparency.donateCta}
            </button>
          </div>
        </div>

        {/* Official Registration Verification Card (URSB Certificate) */}
        <div className="mt-12 sm:mt-14 rounded-[24px] bg-[#F7F7F7] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Verified Certificate Details */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#145A40]">
                <FileCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.transparency.incorporatedTag}</span>
              </div>

              <h3 className="mt-3 font-display text-[22px] sm:text-[26px] font-medium tracking-[-0.02em] text-[#111111] leading-[1.2]">
                {REGISTRATION_INFO.legalName}
              </h3>

              <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#454545]">
                {t.transparency.incorporatedDescBefore}
                <strong className="font-semibold text-[#111111]">
                  {REGISTRATION_INFO.entityType}
                </strong>
                {t.transparency.incorporatedDescAfter}
              </p>

              <dl className="mt-6 divide-y divide-[#E4E4E4] border-t border-b border-[#E4E4E4] text-[13px]">
                <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <dt className="text-[#666666]">{t.transparency.regNumberLabel}</dt>
                  <dd className="flex items-center gap-2 font-display font-semibold text-[#111111] tabular-nums">
                    <span>{REGISTRATION_INFO.registrationNumber}</span>
                    <button
                      type="button"
                      onClick={handleCopyRegNumber}
                      aria-label="Copy URSB registration number"
                      className="inline-flex items-center gap-1 rounded-md border border-[#DCDCDC] bg-white px-2 py-1 text-[11px] font-medium text-[#333333] hover:bg-neutral-50 transition-colors cursor-pointer"
                    >
                      {copiedReg ? (
                        <>
                          <Check className="w-3 h-3 text-[#145A40]" aria-hidden="true" />
                          <span>{t.transparency.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          <span>{t.transparency.copy}</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>

                <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <dt className="text-[#666666]">{t.transparency.dateLabel}</dt>
                  <dd className="font-medium text-[#111111] tabular-nums">
                    {REGISTRATION_INFO.incorporationDate}
                  </dd>
                </div>

                <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <dt className="text-[#666666]">{t.transparency.authorityLabel}</dt>
                  <dd className="font-medium text-[#111111]">
                    {REGISTRATION_INFO.issuingAuthority}
                  </dd>
                </div>

                <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <dt className="text-[#666666]">{t.transparency.founderBaseLabel}</dt>
                  <dd className="font-medium text-[#111111]">
                    {MINISTRY_CONTACT.founder} · {MINISTRY_CONTACT.location}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right: Authentic URSB Certificate Preview */}
            <div className="lg:col-span-6">
              <div className="rounded-[18px] bg-white p-3 sm:p-4 border border-[#E5E5E5]">
                <button
                  type="button"
                  onClick={onViewCertificate}
                  className="group relative block w-full overflow-hidden rounded-[12px] bg-white border border-[#EFEFEF] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                  aria-label="Open full-size URSB Certificate of Incorporation"
                >
                  <img
                    src={REGISTRATION_INFO.certificateImage}
                    alt="Official Republic of Uganda Certificate of Incorporation for Kaweesa Children's Ministry Limited, Registration Number 80034726846345, issued 14 December 2023 by Uganda Registration Services Bureau"
                    className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                  <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#0D0D0D]/90 px-3.5 py-1.5 text-[11.5px] font-medium text-white shadow-sm group-hover:bg-[#0D0D0D] transition-colors">
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.transparency.viewFullCert}</span>
                  </div>
                </button>
                <p className="mt-2.5 text-[11.5px] text-[#5F5F5F] px-1">
                  {t.transparency.certCaption}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Official Governing Document Card (Memorandum and Articles of Association — 19-Page PDF) */}
        <article
          aria-labelledby="memorandum-document-title"
          className="mt-6 sm:mt-8 rounded-[24px] border border-[#E5E5E5] bg-white p-6 sm:p-8 lg:p-9 shadow-[0_2px_12px_rgba(17,17,17,0.03)]"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-10">
            <div className="flex flex-col sm:flex-row items-start gap-5 min-w-0">
              {/* Branded PDF Document Icon */}
              <div
                className="relative flex h-16 w-14 shrink-0 flex-col items-center justify-center rounded-[14px] border border-[#E6D6D6] bg-[#FDF6F6] text-[#B42318]"
                aria-hidden="true"
              >
                <FileText className="w-6 h-6 stroke-[1.8]" />
                <span className="mt-1 rounded bg-[#B42318] px-1.5 py-0.5 font-display text-[9px] font-bold tracking-[0.06em] text-white leading-none">
                  PDF
                </span>
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#145A40]">
                  <span className="inline-flex items-center gap-1.5">
                    <FileCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Certified URSB Governing Document</span>
                  </span>
                  <span className="text-[#BDBDBD]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#555555] font-medium tabular-nums">
                    {MEMORANDUM_ARTICLES_PDF.pageCount} Pages · Certified{' '}
                    {MEMORANDUM_ARTICLES_PDF.certifiedDate}
                  </span>
                </div>

                <h3
                  id="memorandum-document-title"
                  className="mt-2 font-display text-[21px] sm:text-[24px] font-medium tracking-[-0.02em] text-[#111111] leading-[1.2]"
                >
                  {MEMORANDUM_ARTICLES_PDF.title}
                </h3>

                <p className="mt-2 text-[13.5px] sm:text-[14px] leading-[1.65] text-[#454545] max-w-[640px]">
                  {MEMORANDUM_ARTICLES_PDF.description}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[#5F5F5F]">
                  <span>{REGISTRATION_INFO.legalName}</span>
                  <span className="tabular-nums">
                    Registrar: {MEMORANDUM_ARTICLES_PDF.registrarName}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons: View On-Site & Download PDF */}
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onViewMemorandum}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-3 min-h-[44px] text-[12.5px] font-semibold text-white hover:bg-[#262626] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D0D0D]"
              >
                <Eye className="w-4 h-4" aria-hidden="true" />
                <span>View Document</span>
              </button>

              <a
                href={MEMORANDUM_ARTICLES_PDF.url}
                download={MEMORANDUM_ARTICLES_PDF.downloadFilename}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1A4331] bg-white px-6 py-3 min-h-[44px] text-[12.5px] font-semibold text-[#1A4331] hover:bg-[#1A4331] hover:text-white active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1A4331]"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </article>

        {/* 8 Core Transparency & Accountability Pillars */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#E6E6E6]">
          {TRANSPARENCY_PILLARS.map((pillar, index) => {
            const loc = t.transparency.pillars[pillar.id];
            const title = loc?.title || pillar.title;
            const body = loc?.body || pillar.body;
            const bullets = loc?.bulletPoints || pillar.bulletPoints;

            return (
              <div
                key={pillar.id}
                className="p-6 sm:p-8 border-r border-b border-[#E6E6E6] bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F7F7F7]">
                      <PillarIcon id={pillar.id} />
                    </span>
                    <span className="font-display text-[11px] font-semibold text-[#8A8A8A] tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-[18px] sm:text-[20px] font-medium tracking-[-0.02em] text-[#111111]">
                    {title}
                  </h3>

                  <p className="mt-2.5 text-[13.5px] leading-[1.68] text-[#454545]">
                    {body}
                  </p>

                  {bullets && (
                    <ul className="mt-3.5 space-y-2 text-[13px] text-[#333333]">
                      {bullets.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-[#111111] shrink-0"
                            aria-hidden="true"
                          />
                          <span className="leading-[1.55]">{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {pillar.id === 'contact-transparency' && (
                  <div className="mt-5 pt-4 border-t border-[#F0F0F0] flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={onContactClick}
                      className="inline-flex items-center justify-center rounded-full bg-[#0D0D0D] px-5 py-2 min-h-[40px] text-[12px] font-medium text-white hover:bg-[#262626] transition-colors cursor-pointer"
                    >
                      {t.transparency.contactFounderPrefix} {MINISTRY_CONTACT.founder}
                    </button>
                    <a
                      href={`mailto:${MINISTRY_CONTACT.email}`}
                      className="text-[12.5px] font-medium text-[#111111] underline underline-offset-4 hover:opacity-75"
                    >
                      {MINISTRY_CONTACT.email}
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Dedicated Verified Records & Community Documentation Spaces */}
        <div className="mt-14 sm:mt-18">
          <div className="max-w-[640px]">
            <span className="inline-block -rotate-[2deg] rounded-full bg-[#F9D3EB] px-3.5 py-1.5 font-display text-[11px] sm:text-[12px] font-semibold text-[#111111] mb-3.5">
              {t.transparency.recordsBadge}
            </span>
            <h3 className="font-display text-[24px] sm:text-[30px] font-medium tracking-[-0.025em] text-[#111111] leading-[1.18]">
              {t.transparency.recordsHeading}
            </h3>
            <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#4F4F4F]">
              {t.transparency.recordsSubtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* 1. Genuine Field Photographs */}
            <div className="rounded-[20px] bg-[#F7F7F7] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#111111] border border-[#E8E8E8] mb-4">
                  <Camera className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="text-[11px] font-semibold text-[#666666]">
                  {cardPhotos.eyebrow}
                </div>
                <h4 className="mt-1 font-display text-[18px] font-medium text-[#111111]">
                  {cardPhotos.title}
                </h4>
                <p className="mt-2.5 text-[13px] leading-[1.62] text-[#4A4A4A]">
                  {cardPhotos.body}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E6E6E6] flex items-center justify-between gap-2 text-[12px]">
                <span className="text-[#555555]">{cardPhotos.note}</span>
                <button
                  type="button"
                  onClick={onContactClick}
                  className="font-semibold text-[#111111] underline underline-offset-4 hover:opacity-75 cursor-pointer whitespace-nowrap"
                >
                  {cardPhotos.cta}
                </button>
              </div>
            </div>

            {/* 2. Verified Impact & Financial Reports */}
            <div className="rounded-[20px] bg-[#F7F7F7] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#111111] border border-[#E8E8E8] mb-4">
                  <FileText className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="text-[11px] font-semibold text-[#666666]">
                  {cardReports.eyebrow}
                </div>
                <h4 className="mt-1 font-display text-[18px] font-medium text-[#111111]">
                  {cardReports.title}
                </h4>
                <p className="mt-2.5 text-[13px] leading-[1.62] text-[#4A4A4A]">
                  {cardReports.body}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E6E6E6] flex items-center justify-between gap-2 text-[12px]">
                <span className="text-[#555555]">
                  {cardReports.notePrefix} {REGISTRATION_INFO.registrationNumber}
                </span>
                <button
                  type="button"
                  onClick={onContactClick}
                  className="font-semibold text-[#111111] underline underline-offset-4 hover:opacity-75 cursor-pointer whitespace-nowrap"
                >
                  {cardReports.cta}
                </button>
              </div>
            </div>

            {/* 3. Real Testimonials */}
            <div className="rounded-[20px] bg-[#F7F7F7] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#111111] border border-[#E8E8E8] mb-4">
                  <MessageSquareQuote className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="text-[11px] font-semibold text-[#666666]">
                  {cardTestimonials.eyebrow}
                </div>
                <h4 className="mt-1 font-display text-[18px] font-medium text-[#111111]">
                  {cardTestimonials.title}
                </h4>
                <p className="mt-2.5 text-[13px] leading-[1.62] text-[#4A4A4A]">
                  {cardTestimonials.body}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E6E6E6] flex items-center justify-between gap-2 text-[12px]">
                <span className="text-[#555555]">{cardTestimonials.note}</span>
                <button
                  type="button"
                  onClick={onContactClick}
                  className="font-semibold text-[#111111] underline underline-offset-4 hover:opacity-75 cursor-pointer whitespace-nowrap"
                >
                  {cardTestimonials.cta}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Frequently Asked Questions (1:1 aligned with FAQPage Schema.org JSON-LD) */}
        <div id="faq" className="mt-14 sm:mt-18 pt-12 border-t border-[#EFEFEF] scroll-mt-10">
          <div className="max-w-[640px]">
            <span className="inline-block -rotate-[2deg] rounded-full bg-[#F3FF8A] px-3.5 py-1.5 font-display text-[11px] sm:text-[12px] font-semibold text-[#111111] mb-3.5">
              Common Questions
            </span>
            <h3 className="font-display text-[24px] sm:text-[30px] font-medium tracking-[-0.025em] text-[#111111] leading-[1.18]">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="mt-7 divide-y divide-[#E6E6E6] border-t border-b border-[#E6E6E6]">
            {faqItems.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-4 sm:py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-sm py-1"
                  >
                    <h4 className="font-display text-[15.5px] sm:text-[17px] font-medium text-[#111111] leading-[1.35]">
                      {item.q}
                    </h4>
                    <ChevronDown
                      className={`w-4 h-4 text-[#555555] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 pr-8 text-[13.5px] leading-[1.68] text-[#4A4A4A] max-w-[820px]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
