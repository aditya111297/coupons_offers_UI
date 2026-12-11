import Link from 'next/link';
import { localeHref } from '@/shared/lib/locale';

interface MaintenancePageProps {
  country: string;
}

const TICKER_TEXT = 'Construction Zone • Keep Out • Hard Hats Required • Back Shortly • ';

export default function MaintenancePage({ country }: MaintenancePageProps) {
  return (
    <div className="w-full flex flex-col items-center">
      {/* Caution-tape marquee */}
      <div className="w-full marquee-container bg-primary text-white border-b border-blue-700 py-2">
        <div className="animate-marquee w-max">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span key={i} className="mx-2 inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-white whitespace-nowrap">
              <span className="material-symbols-outlined text-[14px] leading-none">warning</span>
              {TICKER_TEXT}
            </span>
          ))}
        </div>
      </div>

      <div className="page-container py-16 md:py-24 flex flex-col items-center text-center">
        <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-8 md:p-12 max-w-2xl w-full overflow-hidden">
          <div className="relative w-20 h-20 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 flex items-center justify-center text-primary mx-auto mb-6">
            <span className="material-symbols-outlined text-[36px] leading-none">construction</span>
            <span className="absolute -bottom-2 -right-2 w-9 h-9 rounded-full bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 flex items-center justify-center text-primary shadow-xs">
              <span className="material-symbols-outlined text-[18px] leading-none animate-[spin_3s_linear_infinite]">settings</span>
            </span>
          </div>

          <h1 className="font-display font-black text-2xl md:text-3xl text-gray-900 dark:text-white leading-tight mb-4">
            We&apos;ll Be Back Soon!
          </h1>
          <p className="text-base md:text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Pardon our pixels while we tune things up.
          </p>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed max-w-lg mx-auto mb-8">
            We&apos;re performing scheduled maintenance to make DealQuest faster and more reliable.
            Verified coupons, bank offers, and festival deals will all be back online shortly —
            thanks for your patience.
          </p>

          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/40 mb-8">
            <span className="material-symbols-outlined text-primary text-[20px] leading-none">schedule</span>
            <div className="text-left">
              <span className="block text-xs font-black uppercase tracking-wider text-gray-400 dark:text-gray-500">
                Estimated Return
              </span>
              <span className="block text-sm md:text-base font-bold text-gray-900 dark:text-white">
                Expected back: September 1, 2026, 2:00 PM
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:hello@dealquest.com"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-btn-blue transition-colors"
            >
              <span className="material-symbols-outlined text-[16px] leading-none">support_agent</span>
              Contact Support
            </a>
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-500 font-bold text-sm rounded-xl cursor-not-allowed"
            >
              <span className="material-symbols-outlined text-[16px] leading-none">refresh</span>
              Check for Updates
            </button>
          </div>
        </div>

        <Link
          href={localeHref(country, '/')}
          className="mt-8 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-blue-700 transition-colors"
        >
          <span className="material-symbols-outlined text-[16px] leading-none">arrow_back</span>
          Return to Homepage
        </Link>
      </div>
    </div>
  );
}
