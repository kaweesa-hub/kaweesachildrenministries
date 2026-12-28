import { ExternalLink, MapPin, ShieldCheck } from 'lucide-react';
import { MINISTRY_CONTACT, REGISTRATION_INFO } from '../data/siteContent';

function GoogleMapsPinIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 2C8.13 2 5 5.13 5 9c0 1.74.5 3.37 1.41 4.84.95 1.54 2.2 2.86 3.16 4.4.47.75.81 1.45 1.17 2.26.26.55.47 1.5 1.26 1.5s1-.95 1.25-1.5c.37-.81.7-1.51 1.17-2.26.96-1.53 2.21-2.85 3.16-4.4C18.5 12.37 19 10.74 19 9c0-3.87-3.13-7-7-7z"
        fill="#EA4335"
      />
      <path
        d="M12 2C8.13 2 5 5.13 5 9c0 1.13.27 2.2.75 3.15l5.95-5.95A3 3 0 0 1 12 6a3 3 0 0 1 2.12.88l3.52-3.52A6.97 6.97 0 0 0 12 2z"
        fill="#4285F4"
      />
      <path
        d="M17.64 3.36l-3.52 3.52A2.99 2.99 0 0 1 15 9c0 .83-.34 1.58-.88 2.12l3.47 3.47C18.49 13.09 19 11.12 19 9c0-2.18-.99-4.13-2.55-5.41l1.19-.23z"
        fill="#FBBC05"
      />
      <path
        d="M14.12 11.12A2.99 2.99 0 0 1 12 12a3 3 0 0 1-2.12-.88l-4.13 4.13c.88 1.25 1.85 2.42 2.66 3.72.47.75.81 1.45 1.17 2.26.26.55.47 1.5 1.26 1.5s1-.95 1.25-1.5c.37-.81.7-1.51 1.17-2.26.78-1.25 1.72-2.38 2.57-3.58l-1.71-4.27z"
        fill="#34A853"
      />
      <circle cx="12" cy="9" r="2.75" fill="#FFFFFF" />
    </svg>
  );
}

export function FindUsOnGoogleSection() {
  return (
    <section
      id="find-us-on-google"
      aria-labelledby="find-us-google-heading"
      className="w-full bg-white pb-16 sm:pb-20 lg:pb-24 scroll-mt-6"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="rounded-[24px] border border-[#E6E6E6] bg-[#FAFAFA] p-6 sm:p-9 lg:p-11">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-10">
            <div className="max-w-[640px]">
              <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#145A40] mb-3">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{MINISTRY_CONTACT.location}</span>
              </div>

              <h2
                id="find-us-google-heading"
                className="font-display text-[#111111] font-medium tracking-[-0.025em] leading-[1.15] text-[26px] sm:text-[34px] lg:text-[38px]"
              >
                Find Us on Google
              </h2>

              <p className="mt-3 text-[13.5px] sm:text-[14.5px] leading-[1.65] text-[#4A4A4A]">
                Verify our official presence in {MINISTRY_CONTACT.location}, view location details,
                and connect directly with {MINISTRY_CONTACT.name} through our official Google
                Business Profile.
              </p>

              <div className="mt-4 inline-flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] text-[#555555]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#145A40] shrink-0" aria-hidden="true" />
                  <span>{REGISTRATION_INFO.legalName}</span>
                </span>
                <span className="tabular-nums">
                  URSB Reg. No. {REGISTRATION_INFO.registrationNumber}
                </span>
              </div>
            </div>

            <div className="shrink-0">
              <a
                href={MINISTRY_CONTACT.googleBusinessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0D0D0D] px-6 py-3.5 min-h-[48px] text-[13px] sm:text-[13.5px] font-medium text-white hover:bg-[#262626] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D0D0D]"
              >
                <GoogleMapsPinIcon className="w-5 h-5 shrink-0" />
                <span>View Our Google Business Profile</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
