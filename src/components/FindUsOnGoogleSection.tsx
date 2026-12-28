import { ExternalLink, MapPin, Clock, ShieldCheck } from 'lucide-react';
import { MINISTRY_CONTACT, REGISTRATION_INFO } from '../data/siteContent';

function GoogleMapsPinIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 2C7.86 2 4.5 5.36 4.5 9.5c0 2.02.79 3.85 2.08 5.21l5.42 7.29 5.42-7.29A7.47 7.47 0 0 0 19.5 9.5C19.5 5.36 16.14 2 12 2z"
        fill="#EA4335"
      />
      <path
        d="M12 2c-2.66 0-5 1.39-6.33 3.48l4.46 3.74A3 3 0 0 1 12 6.5V2z"
        fill="#EA4335"
      />
      <path
        d="M12 2v4.5a3 3 0 0 1 2.91 2.26l4.38-1.42A7.51 7.51 0 0 0 12 2z"
        fill="#4285F4"
      />
      <path
        d="M19.29 7.34l-4.38 1.42a3 3 0 0 1-.82 2.91l3.33 3.04A7.47 7.47 0 0 0 19.5 9.5c0-.75-.08-1.47-.21-2.16z"
        fill="#FBBC04"
      />
      <path
        d="M14.09 11.67A3 3 0 0 1 9.1 10.6l-3.9 2.38c.38.62.85 1.2 1.38 1.73L12 22l5.42-7.29-3.33-3.04z"
        fill="#34A853"
      />
      <circle cx="12" cy="9.5" r="2.6" fill="#FFFFFF" />
    </svg>
  );
}

export function FindUsOnGoogleSection() {
  return (
    <section
      id="find-us-on-google"
      aria-labelledby="find-us-on-google-heading"
      className="w-full bg-white py-14 sm:py-20 border-t border-[#EFEFEF] scroll-mt-6"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="rounded-[24px] bg-[#F7F7F7] border border-[#E8E8E8] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Editorial Copy & Verified Location Details */}
            <div className="lg:col-span-7">
              <p className="text-[12px] font-medium text-[#1A4331] tracking-[0.01em]">
                Google Business Profile · {MINISTRY_CONTACT.location} · URSB Reg. No.{' '}
                {REGISTRATION_INFO.registrationNumber}
              </p>

              <h2
                id="find-us-on-google-heading"
                className="mt-3 font-display text-[#111111] font-medium tracking-[-0.028em] leading-[1.12] text-[30px] sm:text-[38px] lg:text-[44px] [text-wrap:balance]"
              >
                Find Us on Google
              </h2>

              <p className="mt-3.5 text-[#4A4A4A] text-[14px] sm:text-[15.5px] leading-[1.65] max-w-[560px]">
                View our official Google Business Profile to see our verified location in Wakiso
                District, Uganda, ministry hours, community photos, and direct contact details.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-x-6 gap-y-2.5 text-[13px] text-[#333333]">
                <div className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#1A4331] shrink-0" aria-hidden="true" />
                  <span>{MINISTRY_CONTACT.location}</span>
                </div>
                <div className="inline-flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#555555] shrink-0" aria-hidden="true" />
                  <span>{MINISTRY_CONTACT.hours}</span>
                </div>
                <div className="inline-flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#1A4331] shrink-0" aria-hidden="true" />
                  <span>Registered Nonprofit in Uganda</span>
                </div>
              </div>
            </div>

            {/* Right: Google Maps Action Card */}
            <div className="lg:col-span-5">
              <div className="rounded-[18px] bg-white border border-[#E6E6E6] p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-[#F5F7F6] border border-[#E5EAE7] flex items-center justify-center shrink-0">
                    <GoogleMapsPinIcon className="w-7 h-7" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-[16px] font-semibold text-[#111111] leading-snug">
                      {MINISTRY_CONTACT.name}
                    </div>
                    <p className="mt-0.5 text-[12.5px] text-[#555555]">
                      {MINISTRY_CONTACT.location} · Google Maps &amp; Search
                    </p>
                  </div>
                </div>

                <a
                  href={MINISTRY_CONTACT.googleBusinessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0D0D0D] hover:bg-[#262626] active:scale-[0.98] px-6 py-3 min-h-[48px] text-[13px] sm:text-[13.5px] font-semibold text-white transition-all text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D0D0D]"
                >
                  <GoogleMapsPinIcon className="w-4 h-4 shrink-0" />
                  <span>View Our Google Business Profile</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-85" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
