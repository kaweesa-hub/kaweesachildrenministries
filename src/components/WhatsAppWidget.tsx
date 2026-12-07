import { useEffect, useState } from 'react';
import { Send, X } from 'lucide-react';
import {
  MINISTRY_CONTACT,
  WHATSAPP_TEMPLATES,
  buildWhatsAppUrl,
} from '../data/siteContent';

function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.3.6 4.54 1.74 6.52L3 29l6.65-1.74A12.95 12.95 0 0 0 16.04 29C23.22 29 29.05 23.18 29.05 16S23.22 3 16.04 3zm0 23.8c-2.06 0-4.08-.56-5.84-1.6l-.42-.25-3.95 1.03 1.05-3.85-.27-.44A10.76 10.76 0 0 1 5.23 16c0-5.96 4.85-10.8 10.81-10.8 5.96 0 10.81 4.84 10.81 10.8 0 5.96-4.85 10.8-10.81 10.8zm5.93-8.08c-.32-.16-1.92-.95-2.22-1.06-.3-.11-.52-.16-.73.16-.22.33-.84 1.06-1.03 1.28-.19.22-.38.24-.7.08-.32-.16-1.37-.5-2.61-1.61-.97-.86-1.62-1.92-1.81-2.25-.19-.32-.02-.5.14-.66.15-.15.32-.38.49-.57.16-.19.22-.33.32-.54.11-.22.05-.41-.03-.57-.08-.16-.73-1.77-1-2.42-.26-.64-.53-.55-.73-.56h-.62c-.22 0-.57.08-.86.41-.3.32-1.14 1.11-1.14 2.71s1.16 3.15 1.33 3.37c.16.22 2.29 3.5 5.55 4.91.78.34 1.38.54 1.85.69.78.25 1.49.21 2.05.13.62-.09 1.92-.78 2.19-1.54.27-.76.27-1.41.19-1.55-.08-.14-.3-.22-.62-.38z" />
    </svg>
  );
}

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string>(WHATSAPP_TEMPLATES[0].id);
  const [message, setMessage] = useState<string>(WHATSAPP_TEMPLATES[0].message);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleSelectTemplate = (id: string, templateMessage: string) => {
    setSelectedId(id);
    setMessage(templateMessage);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end">
      {/* Expandable Quick-Message Card */}
      {open && (
        <div
          role="dialog"
          aria-label="Chat with Kaweesa Children’s Ministries on WhatsApp"
          className="mb-3 w-[calc(100vw-2rem)] max-w-[350px] rounded-2xl bg-white shadow-[0_18px_48px_rgba(0,0,0,0.2)] border border-black/10 overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#115E3C] text-white px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                <WhatsAppIcon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="font-display text-[13.5px] font-semibold leading-tight truncate">
                  {MINISTRY_CONTACT.name}
                </div>
                <div className="text-[11px] text-white/85 tabular-nums mt-0.5">
                  WhatsApp · {MINISTRY_CONTACT.whatsappDisplay}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp chat"
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 bg-[#F5F2EB] space-y-3">
            {/* Greeting bubble */}
            <div className="rounded-xl rounded-tl-sm bg-white px-3.5 py-2.5 text-[12.5px] leading-[1.5] text-[#222222] shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
              <p className="font-semibold text-[#115E3C] text-[11px] mb-1">
                {MINISTRY_CONTACT.founder} &amp; Team · Wakiso, Uganda
              </p>
              <p>
                Peace and blessings! Pick a quick message below or edit your note to start a
                WhatsApp chat directly with us.
              </p>
            </div>

            {/* Quick message templates */}
            <div className="flex flex-wrap gap-1.5">
              {WHATSAPP_TEMPLATES.map((tpl) => {
                const active = selectedId === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => handleSelectTemplate(tpl.id, tpl.message)}
                    className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#115E3C] text-white'
                        : 'bg-white text-[#222222] border border-black/10 hover:bg-[#EAE6DD]'
                    }`}
                  >
                    {tpl.label}
                  </button>
                );
              })}
            </div>

            {/* Editable Message Box */}
            <div>
              <label htmlFor="kcm-whatsapp-message" className="sr-only">
                Your WhatsApp message
              </label>
              <textarea
                id="kcm-whatsapp-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-xl bg-white px-3 py-2.5 text-[12.5px] leading-[1.45] text-[#111111] border border-black/12 focus:outline-none focus:ring-2 focus:ring-[#25D366]/50 resize-none"
              />
            </div>

            {/* Direct WhatsApp Link */}
            <a
              href={buildWhatsAppUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] active:scale-[0.98] px-5 py-2.5 text-[13px] font-semibold text-[#0B2E1A] shadow-sm transition-all"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              Start Chat on WhatsApp
            </a>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close WhatsApp chat' : 'Chat with us on WhatsApp'}
        className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] active:scale-[0.97] text-[#0B2E1A] shadow-[0_8px_28px_rgba(0,0,0,0.22)] px-3.5 sm:px-4 h-12 sm:h-12 font-display text-[13px] font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#115E3C]"
      >
        <WhatsAppIcon className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp Us</span>
      </button>
    </div>
  );
}
