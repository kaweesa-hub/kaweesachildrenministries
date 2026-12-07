import { useState, type FormEvent } from 'react';
import { Heart, CheckCircle2, MapPin, Mail, ExternalLink, MessageCircle } from 'lucide-react';
import {
  DONATION_CHANNELS,
  FOOTER_COLUMNS,
  MINISTRY_CONTACT,
  MINISTRY_LOGO,
  SOCIAL_LINKS,
  buildWhatsAppUrl,
} from '../data/siteContent';
import { useLanguage } from '../i18n/LanguageContext';

interface FooterSectionProps {
  onDonateClick: (defaultProgram?: string) => void;
  onContactClick: () => void;
  onInfoLinkClick: (title: string) => void;
  onNavigatePath: (path: string) => void;
}

function HouseEmblem() {
  return (
    <svg
      viewBox="0 0 80 80"
      className="inline-block w-[0.78em] h-[0.78em] mx-[0.22em] -mt-[0.12em] shrink-0"
      aria-hidden="true"
    >
      <rect x="14" y="34" width="52" height="38" rx="4" fill="#F5EBDD" stroke="#3B2E2A" strokeWidth="2.5" />
      <polygon points="40,10 72,36 8,36" fill="#C94A38" stroke="#3B2E2A" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="52" y="14" width="9" height="14" rx="1.5" fill="#9E3B2E" stroke="#3B2E2A" strokeWidth="2" />
      <rect x="33" y="47" width="14" height="25" rx="2" fill="#8B5A2B" stroke="#3B2E2A" strokeWidth="2" />
      <circle cx="43.5" cy="60" r="1.5" fill="#F3FF8A" />
      <rect x="19" y="45" width="10" height="10" rx="1.5" fill="#8FD3F4" stroke="#3B2E2A" strokeWidth="2" />
      <rect x="51" y="45" width="10" height="10" rx="1.5" fill="#8FD3F4" stroke="#3B2E2A" strokeWidth="2" />
      <path d="M12 72h56" stroke="#4D8B55" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function HaloRibbonEmblem() {
  return (
    <svg
      viewBox="0 0 80 80"
      className="inline-block w-[0.78em] h-[0.78em] mx-[0.22em] -mt-[0.12em] shrink-0"
      aria-hidden="true"
    >
      <ellipse
        cx="40"
        cy="42"
        rx="28"
        ry="14"
        transform="rotate(28 40 42)"
        fill="none"
        stroke="#F6C343"
        strokeWidth="9"
      />
      <ellipse
        cx="40"
        cy="42"
        rx="28"
        ry="14"
        transform="rotate(28 40 42)"
        fill="none"
        stroke="#FFF3B0"
        strokeWidth="3"
      />
    </svg>
  );
}

export function FooterSection({
  onDonateClick,
  onContactClick,
  onInfoLinkClick,
  onNavigatePath,
}: FooterSectionProps) {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setMessage(t.footer.emailError);
      return;
    }
    setStatus('success');
    setMessage(t.footer.emailSuccess);
    setEmail('');
  };

  const handleFooterNav = (label: string, href: string) => {
    if (href === '#donate-modal') {
      onDonateClick();
      return;
    }
    if (href === '#contact-us') {
      onContactClick();
      return;
    }
    if (href.startsWith('/')) {
      onNavigatePath(href);
      return;
    }
    onInfoLinkClick(label);
  };

  return (
    <footer
      id="contact-us"
      className="w-full bg-[#C7BAE3] text-[#141414] overflow-hidden scroll-mt-6"
    >
      {/* Top Content Grid */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-18 lg:pt-20 pb-10 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Left Column: Ministry Intro, Contact Info & Newsletter */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="mb-5">
                <img
                  src={MINISTRY_LOGO}
                  alt="Kaweesa Children's Ministries — Hope Begins With You"
                  className="h-10 sm:h-11 w-auto object-contain"
                />
              </div>

              <h2 className="font-display text-[19px] sm:text-[21px] font-medium leading-[1.35] tracking-[-0.02em] text-[#141414] max-w-[340px]">
                {t.footer.taglinePrefix} {MINISTRY_CONTACT.location}.
              </h2>

              <div className="mt-5 space-y-2 text-[12.5px] text-[#221D2D]">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#3B3150] shrink-0" aria-hidden="true" />
                  <span>
                    {t.footer.foundedByPrefix} {MINISTRY_CONTACT.founder} · {MINISTRY_CONTACT.location}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#3B3150] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${MINISTRY_CONTACT.email}`}
                    className="hover:underline underline-offset-4"
                  >
                    {MINISTRY_CONTACT.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-3.5 h-3.5 text-[#115E3C] shrink-0" aria-hidden="true" />
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline underline-offset-4 tabular-nums"
                  >
                    WhatsApp: {MINISTRY_CONTACT.whatsappDisplay}
                  </a>
                </div>
                <div className="text-[11.5px] text-[#43395A] tabular-nums pt-0.5">
                  {t.footer.incorporatedNote}
                </div>
                <div className="pt-1.5 space-y-1 text-[12px] text-[#1B1724]">
                  <div>
                    PayPal:{' '}
                    <a
                      href={DONATION_CHANNELS.paypalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 hover:opacity-75"
                    >
                      {DONATION_CHANNELS.paypalDisplay}
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                  <div className="text-[11.5px] text-[#3B3150] tabular-nums">
                    {DONATION_CHANNELS.bank.bankName} · Acc: {DONATION_CHANNELS.bank.accountNumber} · SWIFT: {DONATION_CHANNELS.bank.swiftCode}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                <button
                  type="button"
                  onClick={onContactClick}
                  className="text-[12px] font-semibold text-[#141414] underline underline-offset-4 hover:opacity-75 transition-opacity cursor-pointer"
                >
                  {t.footer.sendMessage}
                </button>
              </div>

              {/* Verified Social Media Links */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow Kaweesa Children’s Ministries on ${social.label}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/75 hover:bg-white px-3 py-1.5 text-[11.5px] font-semibold text-[#141414] border border-black/10 transition-colors"
                  >
                    {social.id === 'instagram' && (
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <rect x="2" y="2" width="20" height="20" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                      </svg>
                    )}
                    {social.id === 'facebook' && (
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor" aria-hidden="true">
                        <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3z" />
                      </svg>
                    )}
                    {social.id === 'threads' && (
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M19 12a7 7 0 1 0-3.2 5.9" />
                        <path d="M15.5 11.5c0-2-1.4-3.3-3.5-3.3-2 0-3.4 1.2-3.4 2.8 0 1.7 1.3 2.7 3.2 2.7 2.2 0 3.7-1.1 3.7-3.4 0-3.3-2.3-5.3-5.6-5.3" />
                        <path d="M15.5 10.8c0 2.5.8 3.7 2 3.7 1.1 0 1.8-1 1.8-2.6" />
                      </svg>
                    )}
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 sm:mt-10">
              <div className="text-[11px] font-medium text-[#5A5070]">
                {t.footer.stayInTouch}
              </div>
              <p className="mt-1.5 text-[12.5px] sm:text-[13px] leading-[1.55] text-[#1F1B29] max-w-[310px]">
                {t.footer.newsletterDesc}
              </p>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-[350px]"
              >
                <label htmlFor="kcm-newsletter-email" className="sr-only">
                  {t.footer.emailPlaceholder}
                </label>
                <input
                  id="kcm-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder={t.footer.emailPlaceholder}
                  className="flex-1 min-h-[42px] rounded-[8px] bg-white px-3.5 py-2.5 text-[12.5px] text-[#111111] placeholder:text-neutral-400 border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#111111]/30"
                />
                <button
                  type="submit"
                  className="min-h-[42px] rounded-[8px] bg-[#0D0D0D] px-5 py-2.5 text-[12px] font-medium text-white hover:bg-[#262626] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D0D0D]"
                >
                  {t.footer.subscribe}
                </button>
              </form>

              {status === 'error' && (
                <p role="alert" className="mt-2 text-[11.5px] font-medium text-[#8A1C1C]">
                  {message}
                </p>
              )}
              {status === 'success' && (
                <p
                  role="status"
                  className="mt-2 inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#144D36]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  {message}
                </p>
              )}
            </div>
          </div>

          {/* Right Columns: 4 Link Lists */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8 lg:pl-8">
            {FOOTER_COLUMNS.map((col, colIdx) => (
              <div key={`${col.heading}-${colIdx}`}>
                <h3 className="text-[11px] font-medium text-[#6B6084] mb-4">
                  {t.footer.columns[colIdx] || col.heading}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => {
                    const isExternal = link.href.startsWith('http');
                    return (
                      <li key={link.label}>
                        {isExternal ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[12px] font-medium text-[#1B1724] hover:text-black hover:underline underline-offset-4 transition-colors"
                          >
                            {t.footer.links[link.label] || link.label}
                            <ExternalLink className="w-3 h-3 opacity-60" aria-hidden="true" />
                          </a>
                        ) : (
                          <a
                            href={link.href}
                            onClick={(e) => {
                              e.preventDefault();
                              handleFooterNav(link.label, link.href);
                            }}
                            className="text-[12px] font-medium text-[#1B1724] hover:text-black hover:underline underline-offset-4 transition-colors"
                          >
                            {t.footer.links[link.label] || link.label}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Giant Bold Typography Strip + Centered Tilted Lime-Yellow Donate Pill */}
      <div className="relative w-full py-4 sm:py-6 select-none overflow-hidden" dir="ltr">
        <div className="flex w-max animate-carely-marquee items-center">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex items-center whitespace-nowrap font-display font-extrabold tracking-[-0.04em] leading-none text-[#080808] text-[60px] sm:text-[96px] md:text-[122px] lg:text-[148px]"
            >
              <HaloRibbonEmblem />
              <span>{t.footer.marqueePart1}</span>
              <HouseEmblem />
              <span>{t.footer.marqueePart2}</span>
            </div>
          ))}
        </div>

        {/* Floating Tilted Donate Now Pill */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <button
            type="button"
            onClick={() => onDonateClick()}
            className="pointer-events-auto inline-flex items-center gap-2 rotate-[11deg] hover:rotate-[6deg] hover:scale-105 active:scale-95 transition-all duration-200 rounded-full bg-[#F3FF8A] px-5 sm:px-6 py-2.5 sm:py-3 shadow-[0_8px_24px_rgba(0,0,0,0.22)] font-display text-[12px] sm:text-[13px] font-semibold text-[#111111] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
          >
            <Heart className="w-3.5 h-3.5 fill-[#111111] text-[#111111]" aria-hidden="true" />
            {t.footer.donateCta}
          </button>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-6 sm:py-7">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#5F5575]">
          <div>
            © {new Date().getFullYear()} Kaweesa Children’s Ministries · Wakiso District,
            Uganda
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
            {[
              { id: 'Privacy Policy', label: t.footer.privacy },
              { id: 'Donor Accountability', label: t.footer.accountability },
              { id: 'Contact Us', label: t.footer.contact },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  item.id === 'Contact Us' ? onContactClick() : onInfoLinkClick(item.id)
                }
                className="hover:text-[#111111] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-sm"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
