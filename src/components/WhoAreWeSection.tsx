import { Heart } from 'lucide-react';
import { WHO_ARE_WE_PHOTOS } from '../data/siteContent';
import { SafeImage } from './SafeImage';

interface WhoAreWeSectionProps {
  onLearnAboutClick: () => void;
  onDonateClick: (defaultProgram?: string) => void;
}

export function WhoAreWeSection({
  onLearnAboutClick,
  onDonateClick,
}: WhoAreWeSectionProps) {
  return (
    <section
      id="about-us"
      className="w-full bg-white py-16 sm:py-24 lg:py-28 scroll-mt-6"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Tilted Pink Badge */}
        <div className="mb-5">
          <span className="inline-block -rotate-[2.5deg] rounded-full bg-[#F9D3EB] px-3.5 py-1.5 font-display text-[11px] sm:text-[12px] font-semibold text-[#111111] tracking-[-0.01em]">
            About Us · Wakiso District, Uganda
          </span>
        </div>

        {/* Display Mission Statement */}
        <h2 className="font-display text-[#111111] font-medium tracking-[-0.028em] leading-[1.14] text-[28px] sm:text-[38px] lg:text-[46px] max-w-[880px] [text-wrap:balance]">
          Kaweesa Children’s Ministries Stands With Vulnerable Children, Orphans, Street
          Children, Elderly Mothers, and People With Disabilities
        </h2>

        {/* 4 Tilted Rounded Photo Cards */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7 lg:gap-7 py-2">
          {WHO_ARE_WE_PHOTOS.map((photo, index) => (
            <div
              key={photo.src}
              className={`group relative overflow-hidden rounded-[22px] sm:rounded-[26px] aspect-[4/5] bg-[#F5F5F5] shadow-[0_10px_28px_rgba(0,0,0,0.06)] transition-transform duration-300 ease-out hover:rotate-0 hover:scale-[1.02] ${photo.tiltClass}`}
            >
              <SafeImage
                src={photo.src}
                alt={photo.alt}
                loading={index < 2 ? 'eager' : 'lazy'}
                className="w-full h-full object-cover object-center"
              />
            </div>
          ))}
        </div>

        {/* Two-Column Split: Needs of Vulnerable Children & Our Mission */}
        <div
          id="our-mission"
          className="mt-14 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start scroll-mt-10"
        >
          <div className="lg:col-span-6">
            <div className="text-xs font-semibold text-[#666666] mb-3">
              The Needs of Vulnerable Children
            </div>
            <p className="font-display text-[#111111] font-medium tracking-[-0.02em] leading-[1.32] text-[20px] sm:text-[24px] lg:text-[26px] max-w-[510px]">
              Across Wakiso District, Uganda, orphaned and street-connected children face
              hunger, interrupted schooling, untreated illness, and unsafe nights—while
              elderly mothers and people with disabilities often struggle alone.
            </p>
          </div>

          <div className="lg:col-span-6 lg:pl-6">
            <div className="text-xs font-semibold text-[#666666] mb-3">Our Mission</div>
            <div className="space-y-4 text-[#3A3A3A] text-[14px] sm:text-[14.5px] leading-[1.68]">
              <p>
                Founded by <strong className="font-semibold text-[#111111]">Kaweesa Medard</strong>{' '}
                and incorporated in Uganda as KAWEESA CHILDREN&apos;S MINISTRY LIMITED (URSB
                Reg. No. 80034726846345), we are a faith-based children’s charity called to
                reflect the compassion of Jesus Christ in practical, life-giving ways across
                Wakiso District.
              </p>
              <p>
                Our mission extends beyond emergency relief: we restore dignity, protect
                children with strict safeguarding standards, and surround orphans, street
                children, elderly mothers, and people with disabilities with food, medicine,
                education, shelter, and genuine Christian love.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onDonateClick()}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-2.5 min-h-[42px] text-[12px] sm:text-[12.5px] font-medium text-white hover:bg-[#262626] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D0D0D]"
              >
                <Heart className="w-3.5 h-3.5 fill-white text-white" aria-hidden="true" />
                Donate Now
              </button>

              <button
                type="button"
                onClick={onLearnAboutClick}
                className="inline-flex items-center justify-center rounded-full border border-[#DCDCDC] bg-white px-6 py-2.5 min-h-[42px] text-[12px] sm:text-[12.5px] font-medium text-[#111111] hover:bg-[#F7F7F7] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#111111]"
              >
                Our Mission
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
