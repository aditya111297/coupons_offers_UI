import Link from 'next/link';
import PageShell from '@/shared/components/layout/PageShell';
import { localeHref } from '@/shared/lib/locale';
import { getCountry } from '@/shared/data/countries';

interface AppDownloadPageProps {
  country: string;
}

const MARQUEE_TAGS = ['Flash Deals', 'Hot Coupons', 'Cashback', 'Price Drops'];

const FEATURES = [
  {
    icon: 'notifications_active',
    title: 'Real-Time Alerts',
    desc: 'Get pinged the second a deal drops for the stores and categories you follow.',
  },
  {
    icon: 'content_copy',
    title: 'One-Tap Coupon Copy',
    desc: 'Copy a verified code and jump straight to checkout without typing a thing.',
  },
  {
    icon: 'trending_down',
    title: 'Price Drop Tracker',
    desc: 'Track any product and get notified the moment its price falls.',
  },
  {
    icon: 'qr_code_scanner',
    title: 'In-Store QR Scanner',
    desc: 'Scan a barcode in-store to instantly check for a better online price or coupon.',
  },
  {
    icon: 'auto_awesome',
    title: 'AI Recommendations',
    desc: 'Personalized deal picks that learn from what you shop for and love.',
  },
  {
    icon: 'account_balance_wallet',
    title: 'Cashback Wallet',
    desc: 'Track every rupee of cashback earned and withdraw it straight to your bank.',
  },
];

const STEPS = [
  {
    step: '01',
    icon: 'storefront',
    title: 'Choose your store',
    desc: 'Head to the App Store or Google Play and search for DealQuest.',
  },
  {
    step: '02',
    icon: 'download',
    title: 'Search & Install',
    desc: 'Tap install and the app will be ready to go in under a minute.',
  },
  {
    step: '03',
    icon: 'redeem',
    title: 'Sign up for a welcome bonus',
    desc: 'Create your free account and claim an exclusive first-time welcome offer.',
  },
];

function DownloadButtons({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  const isDark = variant === 'dark';
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <span
        aria-disabled="true"
        className={`inline-flex items-center gap-3 px-5 py-3 rounded-xl border cursor-not-allowed select-none ${
          isDark
            ? 'bg-white/10 border-white/20 text-white'
            : 'bg-gray-900 dark:bg-gray-800 border-gray-900 dark:border-gray-700 text-white'
        }`}
      >
        <span className="material-symbols-outlined text-[20px] leading-none">apple</span>
        <span className="text-left leading-tight">
          <span className="block text-[10px] opacity-80">Download on the</span>
          <span className="block text-sm font-bold">App Store</span>
        </span>
      </span>
      <span
        aria-disabled="true"
        className={`inline-flex items-center gap-3 px-5 py-3 rounded-xl border cursor-not-allowed select-none ${
          isDark
            ? 'bg-white/10 border-white/20 text-white'
            : 'bg-gray-900 dark:bg-gray-800 border-gray-900 dark:border-gray-700 text-white'
        }`}
      >
        <span className="material-symbols-outlined text-[20px] leading-none">play_arrow</span>
        <span className="text-left leading-tight">
          <span className="block text-[10px] opacity-80">Get it on</span>
          <span className="block text-sm font-bold">Google Play</span>
        </span>
      </span>
    </div>
  );
}

export default function AppDownloadPage({ country }: AppDownloadPageProps) {
  const { currencySymbol } = getCountry(country);
  const savedStat = currencySymbol === '$' ? `${currencySymbol}280` : `${currencySymbol}2,300`;

  const stats = [
    { icon: 'group', value: '45M+', label: 'Users' },
    { icon: 'storefront', value: '12K+', label: 'Stores' },
    { icon: 'savings', value: `Avg ${savedStat}`, label: 'Saved / User' },
    { icon: 'star', value: '4.8★', label: 'App Rating' },
  ];

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'App Download' },
      ]}
    >
      {/* ─── Standard Hero Card ─── */}
      <div className="relative overflow-hidden bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-5 md:px-7 md:py-6 shadow-xs mb-5 lg:mb-6">
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            {/* Title with accent */}
            <h1 className="font-display font-black text-2xl md:text-3xl tracking-tight leading-tight mb-1 text-gray-900 dark:text-white">
              <span className="text-[#0066FF]">Mobile: </span>
              <span>Save More. Every Day.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xs md:text-sm text-gray-600 dark:text-gray-300 font-medium max-w-xl">
              Take verified coupons, real-time price drops, and cashback tracking wherever you shop with the official DealQuest app.
            </p>
          </div>

          {/* Feature Badges */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex items-center gap-1 bg-[#EBF3FF] dark:bg-blue-950/50 border border-[#D0E2FF] dark:border-blue-900/60 text-[#0066FF] dark:text-blue-400 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs">
              <span className="material-symbols-outlined text-[12px] leading-none">phone_iphone</span>
              <span>iOS &amp; Android</span>
            </div>
            <div className="inline-flex items-center gap-1 bg-[#ECFDF5] dark:bg-emerald-950/50 border border-[#A7F3D0] dark:border-emerald-900/60 text-[#10B981] dark:text-emerald-400 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs">
              <span className="material-symbols-outlined text-[12px] leading-none">star</span>
              <span>4.8 Rating</span>
            </div>
            <div className="inline-flex items-center gap-1 bg-[#FFF4ED] dark:bg-orange-950/50 border border-[#FFD8C2] dark:border-orange-900/60 text-[#FF5500] dark:text-orange-400 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs">
              <span className="material-symbols-outlined text-[12px] leading-none">bolt</span>
              <span>Instant Alerts</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Download Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-12 md:mb-16">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 text-primary text-[11px] font-bold uppercase tracking-wider mb-4">
            <span className="material-symbols-outlined text-[13px] leading-none">phone_iphone</span>
            DealQuest Mobile
          </span>
          <h2 className="font-display font-black text-2xl md:text-3xl text-gray-900 dark:text-white leading-tight mb-3">
            Your Pocket Deal Hunter
          </h2>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed max-w-lg mb-6">
            Take verified coupons, real-time price drops, and cashback tracking wherever you shop.
            The DealQuest app puts every deal on the site directly in your pocket.
          </p>

          <DownloadButtons />
          <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 mt-3 flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[14px] leading-none">schedule</span>
            Coming soon to iOS and Android — download buttons are ready for launch.
          </p>
        </div>

        {/* CSS-only phone mockup */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative w-[220px] h-[440px] md:w-[250px] md:h-[500px] rounded-[2.5rem] border-[6px] border-gray-900 dark:border-white/20 bg-gray-900 dark:bg-gray-800 shadow-md">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 w-24 h-5 bg-gray-900 dark:bg-gray-800 rounded-b-xl z-10" />
            <div className="w-full h-full rounded-[2rem] overflow-hidden bg-gradient-to-br from-blue-600 to-blue-800 p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between text-white/90 text-[10px] font-bold px-1 pt-2">
                <span>9:41</span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[12px] leading-none">signal_cellular_alt</span>
                  <span className="material-symbols-outlined text-[12px] leading-none">wifi</span>
                  <span className="material-symbols-outlined text-[12px] leading-none">battery_full</span>
                </span>
              </div>
              <div className="text-white font-display font-black text-lg px-1">DealQuest</div>
              <div className="bg-white/95 dark:bg-card-dark rounded-xl p-2.5 flex items-center gap-2 shadow-sm">
                <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-purple-600 text-[15px] leading-none">local_offer</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="h-2 w-3/4 bg-gray-200 dark:bg-gray-700 rounded-full mb-1.5" />
                  <div className="h-1.5 w-1/2 bg-gray-100 dark:bg-gray-800 rounded-full" />
                </div>
              </div>
              <div className="bg-white/95 dark:bg-card-dark rounded-xl p-2.5 flex items-center gap-2 shadow-sm">
                <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary text-[15px] leading-none">bolt</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="h-2 w-2/3 bg-gray-200 dark:bg-gray-700 rounded-full mb-1.5" />
                  <div className="h-1.5 w-1/3 bg-gray-100 dark:bg-gray-800 rounded-full" />
                </div>
              </div>
              <div className="bg-white/95 dark:bg-card-dark rounded-xl p-2.5 flex items-center gap-2 shadow-sm">
                <div className="w-8 h-8 rounded-lg bg-rose-100 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-accent text-[15px] leading-none">redeem</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="h-2 w-3/5 bg-gray-200 dark:bg-gray-700 rounded-full mb-1.5" />
                  <div className="h-1.5 w-2/5 bg-gray-100 dark:bg-gray-800 rounded-full" />
                </div>
              </div>
              <div className="mt-auto grid grid-cols-2 gap-2">
                <div className="h-14 rounded-xl bg-white/20 border border-white/20" />
                <div className="h-14 rounded-xl bg-white/20 border border-white/20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee ticker */}
      <section className="mb-16 md:mb-24 -mx-4 md:-mx-6 lg:-mx-8">
        <div className="marquee-container bg-blue-50 dark:bg-blue-950/30 border-y border-blue-100 dark:border-blue-900 py-4">
          <div className="animate-marquee w-max">
            {[...MARQUEE_TAGS, ...MARQUEE_TAGS, ...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, idx) => (
              <span
                key={`${tag}-${idx}`}
                className="mx-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-card-dark border border-blue-100 dark:border-blue-900 text-xs font-bold text-primary whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[13px] leading-none">bolt</span>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mb-16 md:mb-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-4 md:p-5 text-center overflow-hidden"
            >
              <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-primary mx-auto mb-2">
                <span className="material-symbols-outlined text-[18px] leading-none">{s.icon}</span>
              </div>
              <div className="font-display font-black text-xl md:text-2xl text-gray-900 dark:text-white leading-none">
                {s.value}
              </div>
              <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mb-16 md:mb-24">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-gray-900 dark:text-white mb-3">
            App Features
          </h2>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400">
            Everything you love about DealQuest, built for a faster mobile experience.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-5 md:p-6 overflow-hidden"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-3.5">
                <span className="material-symbols-outlined text-[20px] leading-none">{f.icon}</span>
              </div>
              <h3 className="font-display font-black text-base md:text-lg text-gray-900 dark:text-white mb-1.5">{f.title}</h3>
              <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How to Download */}
      <section className="mb-16 md:mb-24">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-gray-900 dark:text-white mb-3">
            How to Download
          </h2>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400">
            Three simple steps and you&apos;re saving from your phone.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {STEPS.map((s) => (
            <div
              key={s.step}
              className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-5 md:p-6 overflow-hidden"
            >
              <span className="absolute top-4 right-5 font-display font-black text-3xl text-gray-100 dark:text-gray-800 select-none">
                {s.step}
              </span>
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-primary mb-3.5">
                <span className="material-symbols-outlined text-[20px] leading-none">{s.icon}</span>
              </div>
              <h3 className="font-display font-black text-base md:text-lg text-gray-900 dark:text-white mb-1.5">{s.title}</h3>
              <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-navy dark:bg-gray-900 border border-gray-800 rounded-xl md:rounded-xl p-8 md:p-12 text-center text-white">
        <h2 className="font-display font-black text-2xl md:text-3xl mb-3">Get the App</h2>
        <p className="text-sm md:text-base text-gray-300 max-w-xl mx-auto mb-6">
          Everything you love about DealQuest, now built for your pocket. Be the first to know
          when it launches.
        </p>
        <div className="flex justify-center">
          <DownloadButtons variant="dark" />
        </div>
        <p className="text-xs font-bold text-gray-400 mt-4 uppercase tracking-wider">
          Free &middot; No ads &middot; No subscription
        </p>
      </section>
    </PageShell>
  );
}
