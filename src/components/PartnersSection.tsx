import { ArrowRight, Heart, Utensils, Stethoscope, BookOpen, Home, ExternalLink } from 'lucide-react';
import { DONATION_CHANNELS, URGENT_NEEDS, type UrgentNeedItem } from '../data/siteContent';

interface PartnersSectionProps {
  onDonateClick: (defaultProgram?: string) => void;
  onContactClick: () => void;
}

function UrgentNeedIcon({ type }: { type: UrgentNeedItem['iconType'] }) {
  const baseClass =
    'inline-flex h-10 w-10 items-center justify-center rounded-xl mb-4';
  switch (type) {
    case 'food':
      return (
        <span className={`${baseClass} bg-[#F3FF8A] text-[#111111]`}>
          <Utensils className="w-5 h-5" aria-hidden="true" />
        </span>
      );
    case 'medicine':
      return (
        <span className={`${baseClass} bg-[#F9D3EB] text-[#111111]`}>
          <Stethoscope className="w-5 h-5" aria-hidden="true" />
        </span>
      );
    case 'education':
      return (
        <span className={`${baseClass} bg-[#A899F4]/35 text-[#111111]`}>
          <BookOpen className="w-5 h-5" aria-hidden="true" />
        </span>
      );
    case 'shelter':
      return (
        <span className={`${baseClass} bg-[#73EEC7]/50 text-[#111111]`}>
          <Home className="w-5 h-5" aria-hidden="true" />
        </span>
      );
  }
}

export function PartnersSection({
  onDonateClick,
  onContactClick,
}: PartnersSectionProps) {
  return (
    <section
      id="urgent-needs"
      className="w-full bg-white pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 scroll-mt-6"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Urgent Needs Header (preserving the exact visual cadence) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[560px]">
            <span className="inline-block -rotate-[2.5deg] rounded-full bg-[#55A583] px-3.5 py-1.5 font-display text-[11px] sm:text-[12px] font-semibold text-[#0A0A0A] tracking-[-0.01em] mb-4">
              Urgent Needs
            </span>

            <h2 className="font-display text-[#111111] font-medium tracking-[-0.028em] leading-[1.12] text-[30px] sm:text-[40px] lg:text-[46px]">
              Urgent Needs in
              <br />
              Wakiso District Today
            </h2>

            <p className="mt-4 text-[#4A4A4A] text-[13px] sm:text-[14px] leading-[1.6] max-w-[440px]">
              Every day, vulnerable children, orphans, street children, elderly mothers, and
              people with disabilities rely on urgent essentials—food, medicine, education,
              and safe shelter.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onDonateClick('Urgent Needs Fund')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-2.5 min-h-[44px] text-[12.5px] font-medium text-white hover:bg-[#262626] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D0D0D]"
            >
              <Heart className="w-3.5 h-3.5 fill-white text-white" aria-hidden="true" />
              Donate to Urgent Needs
            </button>
          </div>
        </div>

        {/* Hairline-Bordered 4-Column Urgent Needs Grid (matching original grid motif) */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E6E6E6]">
          {URGENT_NEEDS.map((need) => (
            <div
              key={need.id}
              className="flex flex-col justify-between p-6 sm:p-7 border-r border-b border-[#E6E6E6] bg-white transition-colors hover:bg-[#FAFAFA]"
            >
              <div>
                <UrgentNeedIcon type={need.iconType} />
                <h3 className="font-display text-[18px] sm:text-[19px] font-medium tracking-[-0.02em] text-[#111111]">
                  {need.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.6] text-[#4F4F4F]">
                  {need.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onDonateClick(need.title)}
                className="mt-6 inline-flex items-center gap-2 self-start text-[12px] font-semibold text-[#111111] hover:opacity-75 transition-opacity cursor-pointer py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-sm"
              >
                <span>{need.ctaLabel}</span>
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#111111] text-white">
                  <ArrowRight className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
                </span>
              </button>
            </div>
          ))}
        </div>

        {/* Powerful Christian Message About Caring for Orphans + Final Donation Appeal */}
        <div className="mt-14 sm:mt-20 rounded-[24px] bg-[#F7F7F7] p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Christian Calling & Scripture */}
            <div className="lg:col-span-7">
              <span className="inline-block -rotate-[2deg] rounded-full bg-[#F9D3EB] px-3.5 py-1.5 font-display text-[11px] sm:text-[12px] font-semibold text-[#111111] tracking-[-0.01em] mb-4">
                Our Christian Calling
              </span>

              <blockquote className="font-display text-[#111111] font-medium tracking-[-0.025em] leading-[1.22] text-[22px] sm:text-[28px] lg:text-[32px] [text-wrap:balance]">
                “Religion that God our Father accepts as pure and faultless is this: to look
                after orphans and widows in their distress.”
              </blockquote>
              <div className="mt-3 text-xs sm:text-[13px] font-semibold text-[#555555]">
                James 1:27 (NIV)
              </div>

              <p className="mt-4 text-[13.5px] sm:text-[14.5px] leading-[1.68] text-[#3F3F3F] max-w-[600px]">
                Scripture calls us to defend the fatherless, welcome the stranger, and honor
                the vulnerable. At Kaweesa Children’s Ministries, every meal shared, every
                medicine provided, and every child placed in school is a living testimony of
                Christ’s unconditional love in Wakiso District, Uganda.
              </p>
            </div>

            {/* Final Donation Appeal Box */}
            <div className="lg:col-span-5 rounded-[20px] bg-white p-6 sm:p-8 border border-[#EAEAEA]">
              <span className="inline-block -rotate-[2deg] rounded-full bg-[#F3FF8A] px-3 py-1 font-display text-[11px] font-semibold text-[#111111] mb-3">
                Final Appeal
              </span>
              <h3 className="font-display text-[22px] sm:text-[25px] font-medium tracking-[-0.02em] leading-[1.2] text-[#111111]">
                Be the Answer to a Child’s Prayer Today
              </h3>
              <p className="mt-3 text-[13px] leading-[1.6] text-[#4F4F4F]">
                Give directly via PayPal or bank transfer to bring food, medicine, education,
                and safe shelter to vulnerable children and families in Wakiso District.
              </p>

              {/* Direct Giving Quick Reference */}
              <div className="mt-4 rounded-2xl bg-[#F7F7F7] p-4 space-y-2.5 text-[12px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#666666]">PayPal</span>
                  <a
                    href={DONATION_CHANNELS.paypalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#111111] underline underline-offset-4 hover:opacity-75"
                  >
                    <span>{DONATION_CHANNELS.paypalDisplay}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
                <div className="border-t border-[#E6E6E6] pt-2.5 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#666666]">Bank</span>
                    <span className="font-medium text-[#111111] text-right">
                      {DONATION_CHANNELS.bank.bankName}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#666666]">Account Name</span>
                    <span className="font-medium text-[#111111] text-right">
                      {DONATION_CHANNELS.bank.accountName}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#666666]">Account No.</span>
                    <span className="font-display font-semibold text-[#111111] tabular-nums">
                      {DONATION_CHANNELS.bank.accountNumber}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#666666]">SWIFT Code</span>
                    <span className="font-display font-semibold text-[#111111] tabular-nums">
                      {DONATION_CHANNELS.bank.swiftCode}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onDonateClick()}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-3 min-h-[44px] text-[13px] font-medium text-white hover:bg-[#262626] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D0D0D]"
                >
                  <Heart className="w-3.5 h-3.5 fill-white text-white" aria-hidden="true" />
                  Donate Now
                </button>
                <button
                  type="button"
                  onClick={onContactClick}
                  className="inline-flex items-center justify-center rounded-full border border-[#DCDCDC] bg-white px-5 py-3 min-h-[44px] text-[12.5px] font-medium text-[#111111] hover:bg-[#F7F7F7] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#111111]"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
