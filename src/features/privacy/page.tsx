'use client';

import React, { useState } from 'react';
import PageShell from '@/shared/components/layout/PageShell';
import { localeHref } from '@/shared/lib/locale';
import TabbedLegalLayout, { LegalSection } from '@/shared/components/legal/TabbedLegalLayout';

interface PrivacyPageProps {
  country: string;
}

function SectionHeading({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-2.5 font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white mb-4">
      <span className="material-symbols-outlined text-primary text-[22px] leading-none" aria-hidden="true">
        {icon}
      </span>
      {children}
    </h2>
  );
}

const sharingCards = [
  {
    icon: 'handshake',
    title: 'Trusted Partners',
    text: 'Affiliate networks, payment processors, and analytics providers who help us run the Service, bound by strict data-processing agreements.',
    tone: 'text-primary bg-primary/10',
  },
  {
    icon: 'gavel',
    title: 'Legal Compliance',
    text: "We may disclose information when required by law, court order, or to protect DealQuest's rights, users, or the public.",
    tone: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40',
  },
  {
    icon: 'block',
    title: 'We Never Sell Your Data',
    text: 'DealQuest does not sell, rent, or trade your personal information to third parties for their own marketing purposes. Period.',
    tone: 'text-success bg-success/10',
  },
];

const securityCards = [
  { icon: 'lock', title: 'SSL Encryption', text: 'All data in transit between your device and DealQuest is encrypted using industry-standard TLS.' },
  { icon: 'database', title: 'Secure Storage', text: 'Personal data is stored in access-controlled databases with encryption at rest and strict internal permissions.' },
  { icon: 'fact_check', title: 'Regular Audits', text: 'We periodically review our systems and third-party vendors for security and privacy compliance.' },
  { icon: 'support_agent', title: 'Contact Us', text: 'Our privacy team is available to answer questions or investigate concerns about how your data is handled.' },
];

const rightsActions = [
  { id: 'access', icon: 'visibility', label: 'Access Data', message: 'Request received — we will email you a copy of your data within 30 days.' },
  { id: 'rectify', icon: 'edit', label: 'Rectify Errors', message: 'Request received — our support team will follow up to correct any inaccurate details.' },
  { id: 'object', icon: 'front_hand', label: 'Object to Processing', message: 'Request received — we will pause non-essential processing of your data pending review.' },
  { id: 'delete', icon: 'delete_forever', label: 'Delete Account', message: 'Request received — your account and associated data are scheduled for deletion.' },
];

export default function PrivacyPage({ country }: PrivacyPageProps) {
  const [rightsFeedback, setRightsFeedback] = useState<Record<string, boolean>>({});

  const handleRightsClick = (id: string) => {
    setRightsFeedback((prev) => ({ ...prev, [id]: true }));
  };

  const sections: LegalSection[] = [
    {
      id: 'collect',
      title: 'Information We Collect',
      icon: 'inventory_2',
      content: (
        <div>
          <SectionHeading icon="inventory_2">Information We Collect</SectionHeading>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
            To provide and improve the Service, DealQuest collects the following categories of information:
          </p>
          <ul className="space-y-3">
            <li className="flex gap-3 text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
              <span className="material-symbols-outlined text-primary text-[18px] leading-none shrink-0" aria-hidden="true">badge</span>
              <span><span className="font-bold text-gray-900 dark:text-white">Personal Information</span> — name, email address, and account credentials you provide when you register, subscribe to alerts, or contact support.</span>
            </li>
            <li className="flex gap-3 text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
              <span className="material-symbols-outlined text-primary text-[18px] leading-none shrink-0" aria-hidden="true">query_stats</span>
              <span><span className="font-bold text-gray-900 dark:text-white">Usage Data</span> — pages visited, coupons clicked or copied, search queries, and interaction timestamps used to understand how the Service is used.</span>
            </li>
            <li className="flex gap-3 text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
              <span className="material-symbols-outlined text-primary text-[18px] leading-none shrink-0" aria-hidden="true">devices</span>
              <span><span className="font-bold text-gray-900 dark:text-white">Device Information</span> — IP address, browser type, operating system, device identifiers, and general location inferred from your IP address.</span>
            </li>
            <li className="flex gap-3 text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
              <span className="material-symbols-outlined text-primary text-[18px] leading-none shrink-0" aria-hidden="true">forum</span>
              <span><span className="font-bold text-gray-900 dark:text-white">Communications</span> — messages you send us via support tickets, email, or feedback forms, including their content and metadata.</span>
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: 'use',
      title: 'How We Use It',
      icon: 'settings_suggest',
      content: (
        <div>
          <SectionHeading icon="settings_suggest">How We Use It</SectionHeading>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
            We use the information we collect for the following purposes:
          </p>
          <ul className="list-disc pl-5 space-y-2 marker:text-primary text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
            <li>To operate, maintain, and personalize the Service, including recommending relevant deals and offers.</li>
            <li>To send transactional emails, deal alerts, and — where you have opted in — marketing communications.</li>
            <li>To detect, investigate and prevent fraud, abuse, and security incidents across the platform.</li>
            <li>To analyze aggregate usage trends so we can improve site performance, features, and content quality.</li>
            <li>To comply with legal obligations and enforce our Terms &amp; Conditions.</li>
            <li>To respond to your support requests and communicate important account or policy updates.</li>
          </ul>
        </div>
      ),
    },
    {
      id: 'sharing',
      title: 'Data Sharing',
      icon: 'share',
      content: (
        <div>
          <SectionHeading icon="share">Data Sharing</SectionHeading>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
            We limit how your information is shared and only do so under the following circumstances:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {sharingCards.map((card) => (
              <div key={card.title} className="rounded-xl border border-gray-100 dark:border-white/10 p-4 bg-gray-50/70 dark:bg-gray-800/40">
                <span className={`inline-flex items-center justify-center w-10 h-10 rounded-full mb-3 ${card.tone}`}>
                  <span className="material-symbols-outlined text-[20px] leading-none" aria-hidden="true">{card.icon}</span>
                </span>
                <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base mb-1">{card.title}</p>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'rights',
      title: 'Your Rights',
      icon: 'shield_person',
      content: (
        <div>
          <SectionHeading icon="shield_person">Your Rights</SectionHeading>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
            Depending on your jurisdiction, you may have the right to access, correct, restrict, or delete your
            personal data. Use the actions below to submit a request — our privacy team will follow up by email.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {rightsActions.map((action) => (
              <div key={action.id} className="rounded-xl border border-gray-100 dark:border-white/10 p-4 bg-gray-50/70 dark:bg-gray-800/40">
                <button
                  type="button"
                  onClick={() => handleRightsClick(action.id)}
                  className="w-full flex items-center gap-2.5 justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm px-4 py-2.5 hover:bg-primary/20 transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px] leading-none" aria-hidden="true">{action.icon}</span>
                  {action.label}
                </button>
                {rightsFeedback[action.id] && (
                  <p className="flex items-center gap-1.5 justify-center text-xs md:text-sm font-semibold text-success mt-2">
                    <span className="material-symbols-outlined text-[15px] leading-none" aria-hidden="true">check_circle</span>
                    {action.message}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'cookies',
      title: 'Cookies & Tracking',
      icon: 'cookie',
      content: (
        <div>
          <SectionHeading icon="cookie">Cookies & Tracking</SectionHeading>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
            DealQuest uses cookies and similar tracking technologies to keep you signed in, remember preferences,
            and understand how the Service is used. In short, we use cookies to:
          </p>
          <ul className="list-disc pl-5 space-y-2 marker:text-primary text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
            <li>Keep your session active and remember your language, currency and country preferences.</li>
            <li>Measure site performance and understand which deals and categories are most popular.</li>
            <li>Attribute clicks to the correct retailer so affiliate commissions and cashback are tracked accurately.</li>
          </ul>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
            For a full breakdown of cookie types, durations, and how to manage your preferences, see our{' '}
            <a href={localeHref(country, '/cookie-policy')} className="font-bold text-primary hover:text-blue-700 transition-colors">
              Cookie Policy
            </a>
            .
          </p>
        </div>
      ),
    },
    {
      id: 'security',
      title: 'Data Security',
      icon: 'security',
      content: (
        <div>
          <SectionHeading icon="security">Data Security</SectionHeading>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
            We take reasonable technical and organizational measures designed to protect your personal information
            from unauthorized access, alteration, disclosure, or destruction.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {securityCards.map((card) => (
              <div key={card.title} className="rounded-xl border border-gray-100 dark:border-white/10 p-4 flex gap-3 bg-gray-50/70 dark:bg-gray-800/40">
                <span className="material-symbols-outlined text-primary text-[22px] leading-none shrink-0" aria-hidden="true">{card.icon}</span>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base mb-1">{card.title}</p>
                  <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{card.text}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs md:text-sm text-gray-500 dark:text-gray-500 leading-relaxed mt-5">
            No method of transmission or storage is 100% secure. While we work hard to protect your information, we
            cannot guarantee its absolute security.
          </p>
        </div>
      ),
    },
  ];

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'Privacy Policy' },
      ]}
    >
      <TabbedLegalLayout title="Privacy Policy" lastUpdated="January 2026" sections={sections} />

      <p className="text-xs text-gray-400 dark:text-gray-500 text-center mt-8 max-w-2xl mx-auto leading-relaxed">
        This page is demonstration content for the DealQuest sample application and does not constitute a legally
        binding privacy policy. Consult a licensed attorney before using similar text for a live product.
      </p>
    </PageShell>
  );
}
