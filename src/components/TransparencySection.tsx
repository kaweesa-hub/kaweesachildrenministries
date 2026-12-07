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
} from 'lucide-react';
import {
  MINISTRY_CONTACT,
  REGISTRATION_INFO,
  TRANSPARENCY_PILLARS,
} from '../data/siteContent';

interface TransparencySectionProps {
  onDonateClick: (defaultProgram?: string) => void;
  onContactClick: () => void;
  onViewCertificate: () => void;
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
}: TransparencySectionProps) {
  const [copiedReg, setCopiedReg] = useState(false);

  const handleCopyRegNumber = async () => {
    try {
      await navigator.clipboard.writeText(REGISTRATION_INFO.registrationNumber);
      setCopiedReg(true);
      setTimeout(() => setCopiedReg(false), 2200);
    } catch {
      // Fallback silently if clipboard permission is unavailable
      setCopiedReg(true);
      setTimeout(() => setCopiedReg(false), 2200);
    }
  };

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
              Credibility &amp; Transparency
            </span>

            <h2 className="font-display text-[#111111] font-medium tracking-[-0.028em] leading-[1.12] text-[30px] sm:text-[40px] lg:text-[46px] [text-wrap:balance]">
              Accountable, Registered, and Honest Stewardship
            </h2>

            <p className="mt-4 text-[#4A4A4A] text-[13.5px] sm:text-[15px] leading-[1.65] max-w-[600px]">
              Trust is earned through openness. Below you will find who founded Kaweesa
              Children’s Ministries, our official Uganda registration certificate, how we
              safeguard children, how gifts are used, and how you can verify our work
              directly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onViewCertificate}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DCDCDC] bg-white px-5 py-2.5 min-h-[44px] text-[12.5px] font-medium text-[#111111] hover:bg-[#F7F7F7] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <FileCheck2 className="w-4 h-4 text-[#55A583]" aria-hidden="true" />
              Inspect Registration Certificate
            </button>
            <button
              type="button"
              onClick={() => onDonateClick()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-2.5 min-h-[44px] text-[12.5px] font-medium text-white hover:bg-[#262626] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D0D0D]"
            >
              <Heart className="w-3.5 h-3.5 fill-white text-white" aria-hidden="true" />
              Donate Now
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
                <span>Officially Incorporated in the Republic of Uganda</span>
              </div>

              <h3 className="mt-3 font-display text-[22px] sm:text-[26px] font-medium tracking-[-0.02em] text-[#111111] leading-[1.2]">
                {REGISTRATION_INFO.legalName}
              </h3>

              <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#454545]">
                Incorporated with limited liability under Section 18(3) of the Companies Act
                2012 as a nonprofit company{' '}
                <strong className="font-semibold text-[#111111]">
                  {REGISTRATION_INFO.entityType}
                </strong>
                . Registration details can be verified independently through the Uganda
                Registration Services Bureau (URSB).
              </p>

              <dl className="mt-6 divide-y divide-[#E4E4E4] border-t border-b border-[#E4E4E4] text-[13px]">
                <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <dt className="text-[#666666]">Registration Number</dt>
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
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>

                <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <dt className="text-[#666666]">Date of Incorporation</dt>
                  <dd className="font-medium text-[#111111] tabular-nums">
                    {REGISTRATION_INFO.incorporationDate}
                  </dd>
                </div>

                <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <dt className="text-[#666666]">Issuing Authority</dt>
                  <dd className="font-medium text-[#111111]">
                    {REGISTRATION_INFO.issuingAuthority}
                  </dd>
                </div>

                <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <dt className="text-[#666666]">Founder &amp; Ministry Base</dt>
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
                    <span>View Full Certificate</span>
                  </div>
                </button>
                <p className="mt-2.5 text-[11.5px] text-[#5F5F5F] px-1">
                  Certificate of Incorporation issued by Uganda Registration Services Bureau
                  (URSB), Kampala, on 14 December 2023.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 8 Core Transparency & Accountability Pillars (Hairline Grid matching site motif) */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#E6E6E6]">
          {TRANSPARENCY_PILLARS.map((pillar, index) => (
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
                  {pillar.title}
                </h3>

                <p className="mt-2.5 text-[13.5px] leading-[1.68] text-[#454545]">
                  {pillar.body}
                </p>

                {pillar.bulletPoints && (
                  <ul className="mt-3.5 space-y-2 text-[13px] text-[#333333]">
                    {pillar.bulletPoints.map((pt) => (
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
                    Contact {MINISTRY_CONTACT.founder}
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
          ))}
        </div>

        {/* Dedicated Verified Records & Community Documentation Spaces (No Fabricated Data) */}
        <div className="mt-14 sm:mt-18">
          <div className="max-w-[640px]">
            <span className="inline-block -rotate-[2deg] rounded-full bg-[#F9D3EB] px-3.5 py-1.5 font-display text-[11px] sm:text-[12px] font-semibold text-[#111111] mb-3.5">
              Verified Records &amp; Media
            </span>
            <h3 className="font-display text-[24px] sm:text-[30px] font-medium tracking-[-0.025em] text-[#111111] leading-[1.18]">
              Dedicated Space for Genuine Ministry Documentation
            </h3>
            <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#4F4F4F]">
              We never publish invented testimonials, fabricated financial figures, or
              unverified statistics. The three spaces below are reserved strictly for
              authentic, approved documentation from Wakiso District.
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
                  Safeguarding-Reviewed Gallery
                </div>
                <h4 className="mt-1 font-display text-[18px] font-medium text-[#111111]">
                  Genuine Field Photographs
                </h4>
                <p className="mt-2.5 text-[13px] leading-[1.62] text-[#4A4A4A]">
                  Reserved for authentic photographs of food outreach, school support,
                  community visits, and fellowship in Wakiso District—published only after
                  caregiver consent and child-safeguarding review.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E6E6E6] flex items-center justify-between gap-2 text-[12px]">
                <span className="text-[#555555]">Wakiso outreach photos featured</span>
                <button
                  type="button"
                  onClick={onContactClick}
                  className="font-semibold text-[#111111] underline underline-offset-4 hover:opacity-75 cursor-pointer whitespace-nowrap"
                >
                  Request Updates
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
                  Accountability Archive
                </div>
                <h4 className="mt-1 font-display text-[18px] font-medium text-[#111111]">
                  Verified Impact &amp; Activity Reports
                </h4>
                <p className="mt-2.5 text-[13px] leading-[1.62] text-[#4A4A4A]">
                  Space dedicated to verified ministry activity summaries, community
                  distribution records, and financial accountability reports as they are
                  compiled and formally reviewed—with zero estimated or invented figures.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E6E6E6] flex items-center justify-between gap-2 text-[12px]">
                <span className="text-[#555555]">URSB Reg. {REGISTRATION_INFO.registrationNumber}</span>
                <button
                  type="button"
                  onClick={onContactClick}
                  className="font-semibold text-[#111111] underline underline-offset-4 hover:opacity-75 cursor-pointer whitespace-nowrap"
                >
                  Inquire Directly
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
                  Verified Voices Only
                </div>
                <h4 className="mt-1 font-display text-[18px] font-medium text-[#111111]">
                  Real Community &amp; Supporter Testimonials
                </h4>
                <p className="mt-2.5 text-[13px] leading-[1.62] text-[#4A4A4A]">
                  Reserved exclusively for genuine, verified reflections from real donors,
                  local church partners, and community members in Wakiso District who have
                  given explicit permission for their words to be shared.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E6E6E6] flex items-center justify-between gap-2 text-[12px]">
                <span className="text-[#555555]">No placeholder reviews used</span>
                <button
                  type="button"
                  onClick={onContactClick}
                  className="font-semibold text-[#111111] underline underline-offset-4 hover:opacity-75 cursor-pointer whitespace-nowrap"
                >
                  Share a Reflection
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
