import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import {
  X,
  Heart,
  CheckCircle2,
  ArrowRight,
  Globe2,
  ShieldCheck,
  MapPin,
  Mail,
  Clock,
  FileCheck2,
  ExternalLink,
  Copy,
  Check,
  Building2,
  CreditCard,
  MessageCircle,
} from 'lucide-react';
import {
  DONATION_CHANNELS,
  MINISTRY_CONTACT,
  MINISTRY_LOGO,
  PROGRAMS,
  PROJECTS_2027,
  REGISTRATION_INFO,
  SOCIAL_LINKS,
  URGENT_NEEDS,
  buildWhatsAppUrl,
  type ProgramItem,
  type StoryItem,
} from '../data/siteContent';
import { SafeImage } from './SafeImage';
import { useLanguage } from '../i18n/LanguageContext';

function ModalShell({
  open,
  onClose,
  title,
  maxWidthClass = 'max-w-lg',
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  maxWidthClass?: string;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`relative w-full ${maxWidthClass} max-h-[90vh] overflow-y-auto rounded-[24px] bg-white shadow-2xl border border-black/5`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#111111] shadow-sm hover:bg-neutral-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
        >
          <X className="w-4 h-4" />
        </button>
        {children}
      </div>
    </div>
  );
}

const PRESET_AMOUNTS = [25, 50, 100, 250];

export function DonateModal({
  open,
  initialProgram,
  onClose,
}: {
  open: boolean;
  initialProgram?: string;
  onClose: () => void;
}) {
  const { t } = useLanguage();
  const [method, setMethod] = useState<'paypal' | 'bank'>('paypal');
  const [amount, setAmount] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState('');
  const [program, setProgram] = useState(initialProgram || 'Where Most Needed');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setProgram(initialProgram || 'Where Most Needed');
      setCopiedKey(null);
    }
  }, [open, initialProgram]);

  const effectiveAmount = customAmount ? Number(customAmount) : amount;
  const paypalHref =
    effectiveAmount && !Number.isNaN(effectiveAmount) && effectiveAmount > 0
      ? `${DONATION_CHANNELS.paypalUrl}/${effectiveAmount}`
      : DONATION_CHANNELS.paypalUrl;

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard fallback
    }
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2200);
  };

  const bankSummaryText = [
    `Bank Name: ${DONATION_CHANNELS.bank.bankName}`,
    `Account Name: ${DONATION_CHANNELS.bank.accountName}`,
    `Account Number: ${DONATION_CHANNELS.bank.accountNumber}`,
    `SWIFT Code: ${DONATION_CHANNELS.bank.swiftCode}`,
  ].join('\n');

  return (
    <ModalShell open={open} onClose={onClose} title={t.modals.donateTitle}>
      <div className="p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3 pr-10">
          <img
            src={MINISTRY_LOGO}
            alt="Kaweesa Children's Ministries — Hope Begins With You"
            className="h-9 w-auto object-contain"
          />
        </div>

        <div className="mt-3">
          <span className="inline-block -rotate-2 rounded-full bg-[#F3FF8A] px-3 py-1 font-display text-[11px] font-semibold text-[#111111]">
            URSB Reg. {REGISTRATION_INFO.registrationNumber}
          </span>
        </div>

        <h3 className="mt-3 font-display text-2xl sm:text-[26px] font-medium tracking-tight text-[#111111]">
          {t.modals.donateTitle}
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm text-[#555555]">
          {t.modals.donateSubtitle}
        </p>

        {/* Payment Method Selector */}
        <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-xl bg-[#F4F4F4] p-1">
          <button
            type="button"
            onClick={() => setMethod('paypal')}
            className={`min-h-[42px] inline-flex items-center justify-center gap-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              method === 'paypal'
                ? 'bg-white text-[#111111] shadow-sm'
                : 'text-[#5A5A5A] hover:text-[#111111]'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" aria-hidden="true" />
            {t.modals.paypalTab}
          </button>
          <button
            type="button"
            onClick={() => setMethod('bank')}
            className={`min-h-[42px] inline-flex items-center justify-center gap-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              method === 'bank'
                ? 'bg-white text-[#111111] shadow-sm'
                : 'text-[#5A5A5A] hover:text-[#111111]'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
            {t.modals.bankTab}
          </button>
        </div>

        {/* Optional Gift Designation */}
        <div className="mt-4">
          <label htmlFor="program-select" className="block text-[11px] font-medium text-[#555555] mb-1">
            {t.modals.giftDesignation}
          </label>
          <select
            id="program-select"
            value={program}
            onChange={(e) => setProgram(e.target.value)}
            className="w-full min-h-[42px] rounded-xl border border-[#E5E5E5] bg-white px-3 text-xs font-medium text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#111111]/20"
          >
            <option value="Where Most Needed">{t.modals.whereMostNeeded}</option>
            <option value="Urgent Needs Fund">{t.modals.urgentNeedsFund}</option>
            <option value="2027 Projects Fund">{t.modals.projects2027Fund}</option>
            {PROJECTS_2027.map((proj) => (
              <option key={proj.id} value={`2027 Project: ${proj.title}`}>
                2027: {t.projects2027.items[proj.id]?.title || proj.title}
              </option>
            ))}
            {URGENT_NEEDS.map((n) => (
              <option key={n.id} value={n.title}>
                {t.urgentNeeds.items[n.id]?.title || n.title}
              </option>
            ))}
            {PROGRAMS.map((p) => (
              <option key={p.id} value={p.title}>
                {t.programs.items[p.id]?.title || p.title}
              </option>
            ))}
          </select>
        </div>

        {method === 'paypal' ? (
          <div className="mt-4">
            {/* Suggested Amounts for PayPal.me */}
            <div className="grid grid-cols-4 gap-2">
              {PRESET_AMOUNTS.map((val) => {
                const active = !customAmount && amount === val;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => {
                      setAmount(val);
                      setCustomAmount('');
                    }}
                    className={`min-h-[44px] rounded-xl border text-sm font-semibold tabular-nums transition-all cursor-pointer ${
                      active
                        ? 'border-[#111111] bg-[#111111] text-white'
                        : 'border-[#E5E5E5] bg-white text-[#111111] hover:border-[#111111]/40'
                    }`}
                  >
                    ${val}
                  </button>
                );
              })}
            </div>

            <div className="mt-3">
              <label htmlFor="custom-amount" className="block text-[11px] font-medium text-[#555555] mb-1">
                {t.modals.customAmountLabel}
              </label>
              <input
                id="custom-amount"
                type="number"
                min={1}
                placeholder={t.modals.customAmountPlaceholder}
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                className="w-full min-h-[42px] rounded-xl border border-[#E5E5E5] px-3.5 text-sm text-[#111111] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#111111]/20"
              />
            </div>

            {/* Official PayPal Link Box */}
            <div className="mt-4 rounded-2xl bg-[#F7F7F7] p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-[#666666]">
                  {t.modals.officialPaypalLabel}
                </div>
                <div className="font-display text-sm font-semibold text-[#111111] truncate">
                  {DONATION_CHANNELS.paypalDisplay}
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyText('paypal', DONATION_CHANNELS.paypalUrl)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCDCDC] bg-white px-3 py-2 text-[11.5px] font-medium text-[#111111] hover:bg-neutral-50 transition-colors cursor-pointer shrink-0"
              >
                {copiedKey === 'paypal' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#145A40]" aria-hidden="true" />
                    <span>{t.modals.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.modals.copyLink}</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={paypalHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-3 text-sm font-medium text-white hover:bg-[#262626] active:scale-[0.99] transition-all"
            >
              <Heart className="w-4 h-4 fill-white text-white" aria-hidden="true" />
              <span>
                {t.modals.giveViaPaypal}
                {effectiveAmount > 0 ? ` ($${effectiveAmount})` : ''}
              </span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
            </a>

            <p className="mt-3 text-[11.5px] text-[#555555] leading-relaxed text-center">
              {t.modals.paypalNotePrefix}{' '}
              <span className="font-medium text-[#111111]">{DONATION_CHANNELS.paypalDisplay}</span>{' '}
              {t.modals.paypalNoteMiddle} <span className="font-medium text-[#111111]">“{program}”</span>{' '}
              {t.modals.paypalNoteSuffix}
            </p>
          </div>
        ) : (
          <div className="mt-4">
            {/* Official Equity Bank Uganda Ltd Details */}
            <div className="rounded-2xl bg-[#F7F7F7] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E5E5E5]">
                <div>
                  <div className="text-[11px] font-medium text-[#666666]">
                    {t.modals.directBankTransfer}
                  </div>
                  <div className="font-display text-sm font-semibold text-[#111111]">
                    {DONATION_CHANNELS.bank.bankName}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyText('bank-all', bankSummaryText)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCDCDC] bg-white px-3 py-1.5 text-[11.5px] font-medium text-[#111111] hover:bg-neutral-50 transition-colors cursor-pointer shrink-0"
                >
                  {copiedKey === 'bank-all' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#145A40]" aria-hidden="true" />
                      <span>{t.modals.allCopied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.modals.copyAll}</span>
                    </>
                  )}
                </button>
              </div>

              <dl className="divide-y divide-[#E7E7E7] text-xs sm:text-[13px]">
                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="text-[#666666]">{t.urgentNeeds.bankLabel}</dt>
                  <dd className="font-medium text-[#111111] text-right">
                    {DONATION_CHANNELS.bank.bankName}
                  </dd>
                </div>

                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="text-[#666666]">{t.urgentNeeds.accountNameLabel}</dt>
                  <dd className="font-medium text-[#111111] text-right">
                    {DONATION_CHANNELS.bank.accountName}
                  </dd>
                </div>

                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="text-[#666666]">{t.urgentNeeds.accountNoLabel}</dt>
                  <dd className="flex items-center gap-2 font-display font-semibold text-[#111111] tabular-nums">
                    <span>{DONATION_CHANNELS.bank.accountNumber}</span>
                    <button
                      type="button"
                      onClick={() => copyText('acc', DONATION_CHANNELS.bank.accountNumber)}
                      aria-label="Copy account number"
                      className="inline-flex items-center justify-center h-7 w-7 rounded-md border border-[#DCDCDC] bg-white text-[#333333] hover:bg-neutral-50 cursor-pointer"
                    >
                      {copiedKey === 'acc' ? (
                        <Check className="w-3.5 h-3.5 text-[#145A40]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </dd>
                </div>

                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="text-[#666666]">{t.urgentNeeds.swiftLabel}</dt>
                  <dd className="flex items-center gap-2 font-display font-semibold text-[#111111] tabular-nums">
                    <span>{DONATION_CHANNELS.bank.swiftCode}</span>
                    <button
                      type="button"
                      onClick={() => copyText('swift', DONATION_CHANNELS.bank.swiftCode)}
                      aria-label="Copy SWIFT code"
                      className="inline-flex items-center justify-center h-7 w-7 rounded-md border border-[#DCDCDC] bg-white text-[#333333] hover:bg-neutral-50 cursor-pointer"
                    >
                      {copiedKey === 'swift' ? (
                        <Check className="w-3.5 h-3.5 text-[#145A40]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </dd>
                </div>
              </dl>
            </div>

            <p className="mt-3.5 text-[11.5px] text-[#555555] leading-relaxed">
              Use reference <strong className="text-[#111111]">“{program}”</strong> when
              sending your transfer. To receive confirmation from Founder{' '}
              {MINISTRY_CONTACT.founder}, email{' '}
              <a
                href={`mailto:${MINISTRY_CONTACT.email}`}
                className="font-medium text-[#111111] underline underline-offset-2"
              >
                {MINISTRY_CONTACT.email}
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </ModalShell>
  );
}

export function CertificateModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useLanguage();

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={t.transparency.inspectCert}
      maxWidthClass="max-w-3xl"
    >
      <div className="p-5 sm:p-7">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#145A40]">
          <FileCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.modals.certRecord}</span>
        </div>

        <h3 className="mt-2 font-display text-xl sm:text-2xl font-medium tracking-tight text-[#111111]">
          {REGISTRATION_INFO.legalName}
        </h3>

        <div className="mt-4 overflow-hidden rounded-[16px] border border-[#E5E5E5] bg-white">
          <img
            src={REGISTRATION_INFO.certificateImage}
            alt="Full-size Republic of Uganda Certificate of Incorporation for Kaweesa Children's Ministry Limited, Registration Number 80034726846345, dated 14 December 2023"
            className="w-full h-auto object-contain"
          />
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-[#F7F7F7] p-3.5">
            <div className="text-[#666666]">{t.modals.regNo}</div>
            <div className="mt-1 font-display font-semibold text-[#111111] tabular-nums">
              {REGISTRATION_INFO.registrationNumber}
            </div>
          </div>
          <div className="rounded-xl bg-[#F7F7F7] p-3.5">
            <div className="text-[#666666]">{t.modals.incorporated}</div>
            <div className="mt-1 font-display font-semibold text-[#111111]">
              {REGISTRATION_INFO.incorporationDate}
            </div>
          </div>
          <div className="rounded-xl bg-[#F7F7F7] p-3.5">
            <div className="text-[#666666]">{t.modals.legalForm}</div>
            <div className="mt-1 font-display font-semibold text-[#111111]">
              Limited By Guarantee
            </div>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

export function ProgramModal({
  program,
  onClose,
  onDonateForProgram,
}: {
  program: ProgramItem | null;
  onClose: () => void;
  onDonateForProgram: (programTitle: string) => void;
}) {
  const { t } = useLanguage();

  return (
    <ModalShell
      open={Boolean(program)}
      onClose={onClose}
      title={program?.title || t.programs.badge}
      maxWidthClass="max-w-xl"
    >
      {program && (
        <div>
          <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#1E1E1E]">
            <SafeImage
              src={program.image}
              alt={program.imageAlt}
              className={`w-full h-full object-cover ${program.imagePosition || 'object-center'}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6">
              <span className="inline-block -rotate-2 rounded-full bg-[#F3FF8A] px-3 py-1 font-display text-[11px] font-semibold text-[#111111] mb-2">
                {t.programs.badge}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-white tracking-tight">
                {program.title}
              </h3>
            </div>
          </div>

          <div className="p-6 sm:p-7">
            <div className="text-xs font-semibold text-[#55A583]">{program.focusArea}</div>
            <p className="mt-2.5 text-sm text-[#3A3A3A] leading-relaxed">
              {program.fullDescription}
            </p>

            <div className="mt-5 space-y-2.5">
              {program.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl bg-[#F7F7F7] px-3.5 py-2.5 text-xs sm:text-[13px] text-[#222222]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#55A583] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const title = program.title;
                  onClose();
                  onDonateForProgram(title);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-2.5 min-h-[42px] text-xs font-medium text-white hover:bg-[#262626] transition-colors cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5 fill-white text-white" aria-hidden="true" />
                {t.modals.supportPrefix} {program.title}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-full border border-[#E5E5E5] px-5 py-2.5 min-h-[42px] text-xs font-medium text-[#111111] hover:bg-[#F7F7F7] transition-colors cursor-pointer"
              >
                {t.modals.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

export function StoryModal({
  story,
  onClose,
  onDonateForProgram,
}: {
  story: StoryItem | null;
  onClose: () => void;
  onDonateForProgram: (programTitle: string) => void;
}) {
  const { t } = useLanguage();

  return (
    <ModalShell
      open={Boolean(story)}
      onClose={onClose}
      title={story?.name || t.stories.badge}
      maxWidthClass="max-w-xl"
    >
      {story && (
        <div>
          <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-[#F4F4F4]">
            <SafeImage
              src={story.image}
              alt={story.imageAlt}
              className={`w-full h-full object-cover ${story.imagePosition || 'object-center'}`}
            />
          </div>

          <div className="p-6 sm:p-7">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#666666]">
              <span>{story.location}</span>
              <span aria-hidden="true">·</span>
              <span>{story.category}</span>
              <span aria-hidden="true">·</span>
              <span>{story.programSupported}</span>
            </div>

            <h3 className="mt-2 font-display text-2xl sm:text-[28px] font-medium tracking-tight text-[#111111]">
              {story.name}
            </h3>

            <p className="mt-4 rounded-2xl bg-[#F7F7F7] p-4 text-sm font-medium text-[#222222] leading-relaxed">
              {story.summary}
            </p>

            <div className="mt-4 space-y-3 text-sm text-[#444444] leading-relaxed">
              {story.fullStory.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const prog = story.programSupported;
                  onClose();
                  onDonateForProgram(prog);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-2.5 min-h-[42px] text-xs font-medium text-white hover:bg-[#262626] transition-colors cursor-pointer"
              >
                <span>
                  {t.modals.supportPrefix} {story.programSupported}
                </span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

export function ContactModal({
  open,
  onClose,
  onDonateClick,
}: {
  open: boolean;
  onClose: () => void;
  onDonateClick: () => void;
}) {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Inquiry');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (open) {
      setSent(false);
      setError('');
    }
  }, [open]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(t.modals.errName);
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.modals.errEmail);
      return;
    }
    if (!notes.trim()) {
      setError(t.modals.errMessage);
      return;
    }
    setError('');
    setSent(true);
    setNotes('');
  };

  return (
    <ModalShell open={open} onClose={onClose} title={t.modals.contactBadge}>
      {sent ? (
        <div className="p-7 sm:p-9 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#73EEC7]/35 text-[#0E5A42]">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-[#111111]">
            {t.modals.messageReceived}
          </h3>
          <p className="mt-3 text-sm text-[#4A4A4A] leading-relaxed max-w-sm mx-auto">
            {t.modals.messageThanksPrefix} {MINISTRY_CONTACT.founder}{' '}
            {t.modals.messageThanksSuffix}{' '}
            <span className="font-medium text-[#111111]">{email}</span>.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-[#0D0D0D] px-6 py-2.5 text-xs font-medium text-white hover:bg-[#262626] transition-colors cursor-pointer"
            >
              {t.modals.close}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onDonateClick();
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DCDCDC] px-5 py-2.5 text-xs font-medium text-[#111111] hover:bg-[#F7F7F7] transition-colors cursor-pointer"
            >
              <Heart className="w-3.5 h-3.5" aria-hidden="true" />
              {t.nav.donateNow}
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8">
          <span className="inline-block -rotate-2 rounded-full bg-[#C7BAE3] px-3.5 py-1 font-display text-[11px] font-semibold text-[#111111]">
            {t.modals.contactBadge}
          </span>
          <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-[#111111]">
            {t.modals.contactTitle} {MINISTRY_CONTACT.founder} &amp; Team
          </h3>

          <div className="mt-4 rounded-2xl bg-[#F7F7F7] p-4 space-y-2 text-xs text-[#333333]">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#55A583] shrink-0" aria-hidden="true" />
              <span>{MINISTRY_CONTACT.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#8C7AE6] shrink-0" aria-hidden="true" />
              <a href={`mailto:${MINISTRY_CONTACT.email}`} className="underline">
                {MINISTRY_CONTACT.email}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-[#115E3C] shrink-0" aria-hidden="true" />
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="underline tabular-nums"
              >
                WhatsApp: {MINISTRY_CONTACT.whatsappDisplay}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-[#145A40] shrink-0" aria-hidden="true" />
              <span className="tabular-nums">
                URSB Reg. No. {REGISTRATION_INFO.registrationNumber}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#666666] shrink-0" aria-hidden="true" />
              <span>{MINISTRY_CONTACT.hours}</span>
            </div>
            <div className="pt-1.5 border-t border-black/5 flex flex-wrap items-center gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#111111] border border-black/10 hover:bg-[#EFEFEF] transition-colors"
                >
                  {social.label}
                  <ExternalLink className="w-2.5 h-2.5 text-[#666666]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="contact-name" className="block text-[11px] font-medium text-[#555555] mb-1">
                {t.modals.yourName}
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.modals.yourNamePlaceholder}
                className="w-full min-h-[42px] rounded-xl border border-[#E5E5E5] px-3.5 text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#111111]/20"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-[11px] font-medium text-[#555555] mb-1">
                {t.modals.yourEmail}
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full min-h-[42px] rounded-xl border border-[#E5E5E5] px-3.5 text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#111111]/20"
              />
            </div>
          </div>

          <div className="mt-3">
            <label htmlFor="contact-topic" className="block text-[11px] font-medium text-[#555555] mb-1">
              {t.modals.howConnect}
            </label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full min-h-[42px] rounded-xl border border-[#E5E5E5] bg-white px-3 text-xs font-medium text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#111111]/20"
            >
              <option value="General Inquiry">General Inquiry</option>
              <option value="Verification & Registration Question">
                Verification &amp; Registration Question
              </option>
              <option value="Donation or Giving Support">Donation or Giving Support</option>
              <option value="Church or Ministry Partnership">Church or Ministry Partnership</option>
              <option value="Share a Verified Testimonial">Share a Verified Testimonial</option>
              <option value="Prayer Request">Prayer Request</option>
            </select>
          </div>

          <div className="mt-3">
            <label htmlFor="contact-message" className="block text-[11px] font-medium text-[#555555] mb-1">
              {t.modals.messageLabel}
            </label>
            <textarea
              id="contact-message"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t.modals.messagePlaceholder}
              className="w-full rounded-xl border border-[#E5E5E5] p-3.5 text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#111111]/20"
            />
          </div>

          {error && (
            <p role="alert" className="mt-2.5 text-xs font-medium text-[#B91C1C]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-4 w-full min-h-[46px] inline-flex items-center justify-center rounded-full bg-[#0D0D0D] px-6 py-3 text-sm font-medium text-white hover:bg-[#262626] transition-colors cursor-pointer"
          >
            {t.modals.sendMessage}
          </button>
        </form>
      )}
    </ModalShell>
  );
}

export function InfoModal({
  topic,
  onClose,
  onDonateClick,
}: {
  topic: string | null;
  onClose: () => void;
  onDonateClick: () => void;
}) {
  const isMission = topic === 'Our Mission';
  const isImpact = topic === 'Verified Stewardship';

  return (
    <ModalShell
      open={Boolean(topic)}
      onClose={onClose}
      title={topic || 'Ministry Information'}
      maxWidthClass="max-w-lg"
    >
      {topic && (
        <div className="p-6 sm:p-8">
          <span
            className={`inline-block -rotate-2 rounded-full px-3.5 py-1 font-display text-[11px] font-semibold text-[#111111] ${
              isMission
                ? 'bg-[#F9D3EB]'
                : isImpact
                  ? 'bg-[#73EEC7]'
                  : 'bg-[#C7BAE3]'
            }`}
          >
            {isMission
              ? 'Our Mission'
              : isImpact
                ? 'Verified Stewardship'
                : 'Kaweesa Children’s Ministries'}
          </span>

          <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-[#111111]">
            {topic}
          </h3>

          {isMission ? (
            <div className="mt-4 space-y-3.5 text-sm text-[#444444] leading-relaxed">
              <p>
                Founded by <strong className="text-[#111111]">{MINISTRY_CONTACT.founder}</strong>{' '}
                and incorporated in Uganda as {REGISTRATION_INFO.legalName} (URSB Reg. No.{' '}
                {REGISTRATION_INFO.registrationNumber}), Kaweesa Children’s Ministries is a
                faith-based charity in Wakiso District caring for vulnerable children,
                orphans, street children, elderly mothers, and people with disabilities.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="rounded-2xl bg-[#F7F7F7] p-4">
                  <ShieldCheck className="w-5 h-5 text-[#55A583] mb-2" />
                  <div className="font-display text-sm font-semibold text-[#111111]">
                    Child Safeguarding
                  </div>
                  <p className="text-xs text-[#555555] mt-1">
                    Strict protection, caregiver consent, and dignity in every program and
                    story we share.
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F7F7F7] p-4">
                  <Globe2 className="w-5 h-5 text-[#8C7AE6] mb-2" />
                  <div className="font-display text-sm font-semibold text-[#111111]">
                    Wakiso District
                  </div>
                  <p className="text-xs text-[#555555] mt-1">
                    Direct community care rooted locally in Wakiso District, Uganda.
                  </p>
                </div>
              </div>
            </div>
          ) : isImpact ? (
            <div className="mt-4 space-y-3.5 text-sm text-[#444444] leading-relaxed">
              <p>
                We publish only confirmed, verifiable facts about Kaweesa Children’s
                Ministries rather than invented estimates:
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-[#222222]">
                <li className="rounded-xl bg-[#F7F7F7] px-4 py-2.5 flex justify-between gap-4">
                  <span>Registered Entity</span>
                  <strong className="text-right">{REGISTRATION_INFO.legalName}</strong>
                </li>
                <li className="rounded-xl bg-[#F7F7F7] px-4 py-2.5 flex justify-between gap-4">
                  <span>URSB Registration No.</span>
                  <strong className="text-right tabular-nums">
                    {REGISTRATION_INFO.registrationNumber}
                  </strong>
                </li>
                <li className="rounded-xl bg-[#F7F7F7] px-4 py-2.5 flex justify-between gap-4">
                  <span>Incorporation Date</span>
                  <strong className="text-right">{REGISTRATION_INFO.incorporationDate}</strong>
                </li>
                <li className="rounded-xl bg-[#F7F7F7] px-4 py-2.5 flex justify-between gap-4">
                  <span>Founder &amp; Location</span>
                  <strong className="text-right">
                    {MINISTRY_CONTACT.founder} · {MINISTRY_CONTACT.location}
                  </strong>
                </li>
              </ul>
            </div>
          ) : (
            <p className="mt-4 text-sm text-[#444444] leading-relaxed">
              {REGISTRATION_INFO.legalName} (URSB Registration No.{' '}
              {REGISTRATION_INFO.registrationNumber}, incorporated{' '}
              {REGISTRATION_INFO.incorporationDate}) operates in Wakiso District, Uganda
              with transparent Christian stewardship and child safeguarding. Reach Founder{' '}
              {MINISTRY_CONTACT.founder} anytime at{' '}
              <span className="font-medium text-[#111111]">{MINISTRY_CONTACT.email}</span>.
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onDonateClick();
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D0D0D] px-6 py-2.5 min-h-[42px] text-xs font-medium text-white hover:bg-[#262626] transition-colors cursor-pointer"
            >
              <Heart className="w-3.5 h-3.5 fill-white text-white" aria-hidden="true" />
              Donate Now
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-full border border-[#E5E5E5] px-5 py-2.5 min-h-[42px] text-xs font-medium text-[#111111] hover:bg-[#F7F7F7] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </ModalShell>
  );
}
