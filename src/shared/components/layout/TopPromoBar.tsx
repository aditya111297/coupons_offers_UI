'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faWhatsapp,
  faTelegram,
  faPinterestP,
  faLinkedinIn,
  faFacebookF,
  faInstagram,
  faXTwitter,
  faYoutube,
} from '@fortawesome/free-brands-svg-icons';

interface TopPromoBarProps {
  country?: string;
}

const PROMO_ITEMS = [
  {
    text: 'Extra 10% off on all Electronics! Use code:',
    code: 'TECH1',
  },
  {
    text: 'Double points on all fashion purchases today!',
    code: null,
  },
  {
    text: 'Extra 10% off on all Electronics! Use code:',
    code: 'TECH1',
  },
  {
    text: 'Double points on all fashion purchases today!',
    code: null,
  },
  {
    text: 'Extra 10% off on all Electronics! Use code:',
    code: 'TECH1',
  },
  {
    text: 'Double points on all fashion purchases today!',
    code: null,
  },
];

export default function TopPromoBar({ country: propCountry }: TopPromoBarProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!notifOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setNotifOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [notifOpen]);

  const scrollToSection = (sectionId: string) => {
    setNotifOpen(false);
    if (typeof window !== 'undefined') {
      const el = document.querySelector(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.classList.add('ring-4', 'ring-amber-400', 'transition-all', 'duration-500');
        setTimeout(() => {
          el.classList.remove('ring-4', 'ring-amber-400');
        }, 1500);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      id="top-promo-bar"
      className="w-full bg-white dark:bg-card-dark text-gray-700 dark:text-gray-300 border-b border-gray-200/80 dark:border-white/10 text-xs relative z-50 select-none transition-colors duration-200"
    >
      <div className="page-container h-8 sm:h-9 flex items-center justify-between !px-2.5 sm:!px-4 lg:!px-6">
        {/* ═══ MOBILE TOP BAR: Notification Icon on Left | Divider | Join Community | All 8 Social Icons ═══ */}
        <div className="flex lg:hidden items-center justify-between w-full h-full relative overflow-x-auto hide-scrollbar gap-1 sm:gap-2">
          {/* Left: Notification Icon (smaller) + Divider + Join Community */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-primary hover:text-blue-700 dark:text-blue-400 hover:bg-gray-100 dark:hover:bg-white/10 active:scale-95 transition-all flex items-center justify-center cursor-pointer shrink-0 z-10"
              title="Notifications"
              aria-label="Notifications"
              aria-expanded={notifOpen}
            >
              <span className="material-symbols-outlined !text-[19px] leading-none">
                notifications
              </span>
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full ring-1.5 ring-white dark:ring-card-dark" />
            </button>

            {/* Vertical Divider */}
            <div className="h-3.5 w-px bg-gray-300 dark:bg-white/20 shrink-0" />

            {/* "Join Community" Text */}
            <span className="text-[10.5px] sm:text-[11px] font-bold text-gray-700 dark:text-gray-200 tracking-tight whitespace-nowrap shrink-0">
              Join Community
            </span>
          </div>

          {/* Right: All 8 Social Media Icons Visible Across Mobile & Desktop */}
          <div className="flex items-center gap-0.5 sm:gap-1 shrink-0 text-gray-500 dark:text-gray-400">
            <a
              href="https://whatsapp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-5 h-5 rounded flex items-center justify-center hover:text-[#25D366] transition-colors"
              title="WhatsApp"
              aria-label="WhatsApp"
            >
              <FontAwesomeIcon icon={faWhatsapp} className="w-3 h-3" />
            </a>
            <a
              href="https://telegram.org"
              target="_blank"
              rel="noopener noreferrer"
              className="w-5 h-5 rounded flex items-center justify-center hover:text-[#229ED9] transition-colors"
              title="Telegram"
              aria-label="Telegram"
            >
              <FontAwesomeIcon icon={faTelegram} className="w-3 h-3" />
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-5 h-5 rounded flex items-center justify-center hover:text-[#E60023] transition-colors"
              title="Pinterest"
              aria-label="Pinterest"
            >
              <FontAwesomeIcon icon={faPinterestP} className="w-3 h-3" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-5 h-5 rounded flex items-center justify-center hover:text-[#0A66C2] transition-colors"
              title="LinkedIn"
              aria-label="LinkedIn"
            >
              <FontAwesomeIcon icon={faLinkedinIn} className="w-3 h-3" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-5 h-5 rounded flex items-center justify-center hover:text-[#1877F2] transition-colors"
              title="Facebook"
              aria-label="Facebook"
            >
              <FontAwesomeIcon icon={faFacebookF} className="w-3 h-3" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-5 h-5 rounded flex items-center justify-center hover:text-[#E4405F] transition-colors"
              title="Instagram"
              aria-label="Instagram"
            >
              <FontAwesomeIcon icon={faInstagram} className="w-3 h-3" />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-5 h-5 rounded flex items-center justify-center hover:text-black dark:hover:text-white transition-colors"
              title="X (Twitter)"
              aria-label="X (Twitter)"
            >
              <FontAwesomeIcon icon={faXTwitter} className="w-3 h-3" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-5 h-5 rounded flex items-center justify-center hover:text-[#FF0000] transition-colors"
              title="YouTube"
              aria-label="YouTube"
            >
              <FontAwesomeIcon icon={faYoutube} className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* ═══ DESKTOP TOP BAR: Marquee on Left + Join Community & Social Icons on Right ═══ */}
        <div className="hidden lg:flex items-center justify-between w-full h-full gap-12">
          {/* Left: Seamless Marquee Ticker */}
          <div className="flex-1 min-w-0 overflow-hidden marquee-container relative h-full flex items-center pr-2 sm:pr-4 [mask-image:linear-gradient(to_right,black_calc(100%-24px),transparent)]">
            <div className="marquee-track flex w-max items-center cursor-pointer">
              {/* Group 1 */}
              <div className="marquee-group flex items-center shrink-0">
                {PROMO_ITEMS.map((item, idx) => (
                  <div key={`g1-${idx}`} className="flex items-center pr-10 sm:pr-12 shrink-0">
                    <span className="text-[12px] text-gray-700 dark:text-gray-300 font-medium whitespace-nowrap">
                      {item.text}{' '}
                      {item.code && (
                        <span className="text-primary font-bold underline decoration-primary/40">
                          {item.code}
                        </span>
                      )}
                    </span>
                  </div>
                ))}
              </div>

              {/* Group 2 (Exact duplicate for seamless infinite loop) */}
              <div className="marquee-group flex items-center shrink-0" aria-hidden="true">
                {PROMO_ITEMS.map((item, idx) => (
                  <div key={`g2-${idx}`} className="flex items-center pr-10 sm:pr-14 shrink-0">
                    <span className="text-[11px] text-gray-700 dark:text-gray-300 font-medium whitespace-nowrap">
                      {item.text}{' '}
                      {item.code && (
                        <span className="text-primary font-bold underline decoration-primary/40">
                          {item.code}
                        </span>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Join Community & Social Media */}
          <div className="shrink-0 flex items-center gap-1.5 sm:gap-2.5 pl-2 border-l border-gray-200/60 dark:border-white/10 sm:border-0">
            <span className="text-[11px] sm:text-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
              Join Community:
            </span>

            <div className="flex items-center gap-0.5 sm:gap-1 text-gray-500 dark:text-gray-400">
              {/* WhatsApp */}
              <a
                href="https://whatsapp.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 rounded flex items-center justify-center hover:text-[#25D366] hover:bg-gray-100 dark:hover:bg-white/10 dark:hover:text-[#25D366] transition-colors"
                title="WhatsApp"
                aria-label="WhatsApp"
              >
                <FontAwesomeIcon icon={faWhatsapp} className="w-3.5 h-3.5" />
              </a>

              {/* Telegram */}
              <a
                href="https://telegram.org"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 rounded flex items-center justify-center hover:text-[#229ED9] hover:bg-gray-100 dark:hover:bg-white/10 dark:hover:text-[#229ED9] transition-colors"
                title="Telegram"
                aria-label="Telegram"
              >
                <FontAwesomeIcon icon={faTelegram} className="w-3.5 h-3.5" />
              </a>

              {/* Pinterest */}
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 rounded flex items-center justify-center hover:text-[#E60023] hover:bg-gray-100 dark:hover:bg-white/10 dark:hover:text-[#E60023] transition-colors"
                title="Pinterest"
                aria-label="Pinterest"
              >
                <FontAwesomeIcon icon={faPinterestP} className="w-3.5 h-3.5" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 rounded flex items-center justify-center hover:text-[#0A66C2] hover:bg-gray-100 dark:hover:bg-white/10 dark:hover:text-[#0A66C2] transition-colors"
                title="LinkedIn"
                aria-label="LinkedIn"
              >
                <FontAwesomeIcon icon={faLinkedinIn} className="w-3.5 h-3.5" />
              </a>

              {/* Additional Social Media Icons (Facebook, Instagram, X, YouTube) */}
              <div className="hidden sm:flex items-center gap-0.5 sm:gap-1">
                {/* Facebook */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-6 h-6 rounded flex items-center justify-center hover:text-[#1877F2] hover:bg-gray-100 dark:hover:bg-white/10 dark:hover:text-[#1877F2] transition-colors"
                  title="Facebook"
                  aria-label="Facebook"
                >
                  <FontAwesomeIcon icon={faFacebookF} className="w-3.5 h-3.5" />
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-6 h-6 rounded flex items-center justify-center hover:text-[#E4405F] hover:bg-gray-100 dark:hover:bg-white/10 dark:hover:text-[#E4405F] transition-colors"
                  title="Instagram"
                  aria-label="Instagram"
                >
                  <FontAwesomeIcon icon={faInstagram} className="w-3.5 h-3.5" />
                </a>

                {/* X (Twitter) */}
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-6 h-6 rounded flex items-center justify-center hover:text-black hover:bg-gray-100 dark:hover:bg-white/10 dark:hover:text-white transition-colors"
                  title="X (Twitter)"
                  aria-label="X (Twitter)"
                >
                  <FontAwesomeIcon icon={faXTwitter} className="w-3.5 h-3.5" />
                </a>

                {/* YouTube */}
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-6 h-6 rounded flex items-center justify-center hover:text-[#FF0000] hover:bg-gray-100 dark:hover:bg-white/10 dark:hover:text-[#FF0000] transition-colors"
                  title="YouTube"
                  aria-label="YouTube"
                >
                  <FontAwesomeIcon icon={faYoutube} className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Notifications Portal (rendered into document.body to prevent parent clipping) */}
      {mounted && notifOpen && typeof document !== 'undefined' && createPortal(
        <>
          <div
            className="fixed inset-0 z-[99998] bg-black/50 backdrop-blur-2xs transition-opacity lg:hidden"
            onClick={() => setNotifOpen(false)}
            aria-hidden="true"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-label="Notifications"
            className="fixed top-12 left-3 right-3 max-w-sm mx-auto sm:left-4 sm:right-auto sm:w-84 bg-white dark:bg-card-dark rounded-xl border border-gray-200 dark:border-gray-700 shadow-2xl p-4 z-[99999] animate-in fade-in zoom-in-95 duration-150 text-left lg:hidden"
          >
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-2">
                <h3 className="font-display font-bold text-gray-900 dark:text-white text-base">
                  Notifications
                </h3>
                <span className="bg-primary/10 text-primary text-[11px] font-bold px-2 py-0.5 rounded-md">
                  Recent
                </span>
              </div>
              <button
                type="button"
                onClick={() => setNotifOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-white p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 cursor-pointer"
                aria-label="Close notifications"
              >
                <span className="material-symbols-outlined text-base">close</span>
              </button>
            </div>

            <div className="space-y-2 max-h-80 overflow-y-auto">
              <div
                onClick={() => scrollToSection('#todays-deals')}
                className="flex items-start gap-3 p-2.5 rounded-xl bg-gray-50/80 dark:bg-gray-800/60 hover:bg-blue-50/60 dark:hover:bg-blue-950/40 transition-colors border border-gray-100 dark:border-gray-700/60 cursor-pointer"
              >
                <div className="w-8 h-8 bg-primary/10 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-primary text-base">bolt</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-gray-900 dark:text-white leading-tight">
                    ⚡ Flash Sale: 50% off Boat Earbuds!
                  </p>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 font-semibold mt-0.5">
                    Electronics · Use code <span className="text-primary font-bold">TECH1</span> · 2m ago
                  </p>
                </div>
                <span className="w-2 h-2 bg-red-500 rounded-full mt-1.5 shrink-0" />
              </div>

              <div
                onClick={() => scrollToSection('#sales')}
                className="flex items-start gap-3 p-2.5 rounded-xl bg-gray-50/80 dark:bg-gray-800/60 hover:bg-blue-50/60 dark:hover:bg-blue-950/40 transition-colors border border-gray-100 dark:border-gray-700/60 cursor-pointer"
              >
                <div className="w-8 h-8 bg-amber-100 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-amber-600 text-base">checkroom</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-gray-900 dark:text-white leading-tight">
                    Myntra End of Reason Sale is LIVE
                  </p>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 font-semibold mt-0.5">
                    Fashion · Up to 80% off · 15m ago
                  </p>
                </div>
                <span className="w-2 h-2 bg-red-500 rounded-full mt-1.5 shrink-0" />
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('#todays-deals')}
              className="w-full mt-3 py-2.5 bg-primary hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer text-center shadow-xs"
            >
              View All Notifications
            </button>
          </div>
        </>,
        document.body
      )}
    </div>
  );
}
