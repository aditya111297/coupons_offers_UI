'use client';

import React from 'react';
import PageShell from '@/shared/components/layout/PageShell';
import { localeHref } from '@/shared/lib/locale';
import TabbedLegalLayout, { LegalSection } from '@/shared/components/legal/TabbedLegalLayout';

interface TermsPageProps {
  country: string;
}

function SectionHeading({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-2.5 font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white mb-4">
      <span className="material-symbols-outlined text-primary text-[20px] leading-none" aria-hidden="true">
        {icon}
      </span>
      {children}
    </h2>
  );
}

const prohibitedActivities = [
  {
    icon: 'smart_toy',
    title: 'Bots & Scrapers',
    text: 'Using automated tools, bots, crawlers or scrapers to extract coupon codes, pricing data or page content without written permission.',
  },
  {
    icon: 'bug_report',
    title: 'Malware & Exploits',
    text: 'Uploading viruses, malicious scripts, or attempting to probe, scan or exploit vulnerabilities in our systems or infrastructure.',
  },
  {
    icon: 'record_voice_over',
    title: 'Harassment',
    text: 'Posting abusive, threatening, defamatory or harassing content directed at other users, merchants or DealQuest staff.',
  },
  {
    icon: 'person_off',
    title: 'Impersonation',
    text: 'Impersonating DealQuest, a retailer, a brand, or another individual, or misrepresenting your affiliation with any entity.',
  },
];

export default function TermsPage({ country }: TermsPageProps) {
  const sections: LegalSection[] = [
    {
      id: 'acceptance',
      title: 'Acceptance of Terms',
      icon: 'task_alt',
      content: (
        <div>
          <SectionHeading icon="task_alt">Acceptance of Terms</SectionHeading>
          <div className="space-y-4 text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
            <p>
              Welcome to DealQuest. These Terms &amp; Conditions ("Terms") govern your access to and use of the
              DealQuest website, mobile experience, browser extensions and any related services (collectively, the
              "Service"). By accessing or using the Service, creating an account, or clicking "I Agree", you confirm
              that you have read, understood, and agree to be bound by these Terms and our Privacy Policy.
            </p>
            <p>
              If you are using the Service on behalf of a company or other legal entity, you represent that you have
              the authority to bind that entity to these Terms, in which case "you" refers to that entity. If you do
              not agree with any part of these Terms, you must not access or use the Service.
            </p>
            <p>
              We may update these Terms from time to time to reflect changes in our practices, features, or legal
              requirements. Continued use of the Service after an update constitutes acceptance of the revised
              Terms, so we encourage you to review this page periodically.
            </p>
            <ul className="list-disc pl-5 space-y-2 marker:text-primary">
              <li>You must be at least 16 years old, or the age of majority in your jurisdiction, to use the Service.</li>
              <li>You agree to use the Service only for lawful purposes and in accordance with these Terms.</li>
              <li>Access to certain features may require registration and is subject to these Terms in full.</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'accounts',
      title: 'User Accounts',
      icon: 'account_circle',
      content: (
        <div>
          <SectionHeading icon="account_circle">User Accounts</SectionHeading>
          <div className="space-y-4 text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
            <p>
              Some features of the Service, such as saving favorite deals, submitting offers, or receiving
              personalized alerts, require you to create an account. When you register, you agree to provide
              accurate, current and complete information, and to keep that information up to date.
            </p>
            <p className="font-semibold text-gray-800 dark:text-gray-200">Your security responsibilities</p>
            <ul className="list-disc pl-5 space-y-2 marker:text-primary">
              <li>Keep your password confidential and unique to DealQuest — never share your login credentials with anyone.</li>
              <li>Enable multi-factor authentication where available and use a strong, unique password.</li>
              <li>Notify us immediately at <span className="font-semibold text-gray-800 dark:text-gray-200">security@dealquest.example</span> if you suspect unauthorized access to your account.</li>
              <li>You are responsible for all activity that occurs under your account, whether or not you authorized it.</li>
            </ul>
            <p className="font-semibold text-gray-800 dark:text-gray-200">If your account is compromised</p>
            <p>
              Should we detect or be notified of a security breach affecting your account, we may temporarily suspend
              access, require a password reset, and notify you at your registered email address. We reserve the
              right to terminate accounts that show signs of compromise, fraudulent activity, or repeated policy
              violations in order to protect you and the wider DealQuest community.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 'content',
      title: 'Content Submission',
      icon: 'edit_note',
      content: (
        <div>
          <SectionHeading icon="edit_note">Content Submission</SectionHeading>
          <div className="space-y-4 text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
            <p>
              DealQuest allows registered users to submit coupon codes, deals, reviews, ratings, comments and
              related content ("User Content"). You are solely responsible for the User Content you submit and for
              ensuring it is accurate, lawful, and does not infringe on the rights of any third party.
            </p>
            <p>
              We reserve the right, but not the obligation, to review, verify, edit, remove or refuse to publish any
              User Content at our sole discretion, including content that we believe is inaccurate, misleading,
              spammy, or in violation of these Terms.
            </p>
            <div className="rounded-xl border border-primary/20 bg-primary/5 dark:bg-primary/10 p-4 md:p-5 flex gap-3">
              <span className="material-symbols-outlined text-primary text-[20px] leading-none shrink-0" aria-hidden="true">
                info
              </span>
              <div>
                <p className="font-bold text-gray-900 dark:text-white mb-1">License You Grant to DealQuest</p>
                <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                  By submitting User Content, you grant DealQuest a worldwide, non-exclusive, royalty-free,
                  transferable, and sublicensable license to host, store, reproduce, adapt, publish, translate and
                  distribute that content, in whole or in part, across the Service and in promotional materials,
                  for as long as the content remains published. You retain ownership of your User Content, but this
                  license is necessary for us to display coupons and offers you submit to other shoppers.
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'prohibited',
      title: 'Prohibited Activities',
      icon: 'block',
      content: (
        <div>
          <SectionHeading icon="block">Prohibited Activities</SectionHeading>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
            To keep DealQuest safe and trustworthy for everyone, the following activities are strictly prohibited.
            Violating any of these may result in immediate suspension or termination of your account.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prohibitedActivities.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-gray-100 dark:border-white/10 p-4 flex gap-3 bg-gray-50/70 dark:bg-gray-800/40"
              >
                <span className="material-symbols-outlined text-accent text-[20px] leading-none shrink-0" aria-hidden="true">
                  {item.icon}
                </span>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base mb-1">{item.title}</p>
                  <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'ip',
      title: 'Intellectual Property',
      icon: 'copyright',
      content: (
        <div>
          <SectionHeading icon="copyright">Intellectual Property</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base mb-2">IP Ownership</p>
              <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                The Service, including its design, logos, layout, text, graphics, software and underlying
                technology, is owned by DealQuest or its licensors and is protected by copyright, trademark and
                other intellectual property laws. Except for the limited license granted to use the Service for
                personal, non-commercial purposes, no rights are transferred to you. You may not copy, modify,
                distribute, sell, or lease any part of the Service without our prior written consent.
              </p>
            </div>
            <div>
              <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base mb-2">Third-Party Links</p>
              <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                DealQuest links to offers and stores hosted on third-party websites that we do not own or control.
                We are not responsible for the content, accuracy, pricing, or privacy practices of any linked
                third-party site. Following a link to a retailer is done at your own risk, and any transaction is
                strictly between you and that retailer, subject to the retailer's own terms and policies.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'disclaimers',
      title: 'Disclaimers',
      icon: 'gpp_maybe',
      content: (
        <div>
          <SectionHeading icon="gpp_maybe">Disclaimers</SectionHeading>
          <div className="space-y-4 text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
            <p>
              Coupon codes, discounts, cashback rates and expiry dates displayed on DealQuest are sourced from
              retailers and affiliate networks and may change or expire without notice. We make reasonable efforts
              to verify offers before publishing them, but we cannot guarantee that every code will work at
              checkout.
            </p>
            <div className="rounded-xl border border-gray-100 dark:border-white/10 bg-gray-50/70 dark:bg-gray-800/40 p-4 md:p-5">
              <p className="uppercase tracking-wide text-xs md:text-sm font-extrabold text-gray-800 dark:text-gray-200 leading-relaxed">
                THE SERVICE, INCLUDING ALL CONTENT, OFFERS AND MATERIALS, IS PROVIDED "AS IS" AND "AS AVAILABLE"
                WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES
                OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, NON-INFRINGEMENT, OR ACCURACY OF CONTENT.
                DEALQUEST DOES NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, ERROR-FREE, OR THAT ANY OFFER,
                COUPON, OR DISCOUNT ADVERTISED WILL BE HONORED BY THE RELEVANT RETAILER.
              </p>
            </div>
            <p>
              Some jurisdictions do not allow the exclusion of certain warranties, so some of the above exclusions
              may not apply to you. In such cases, our liability is limited to the greatest extent permitted by
              applicable law.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 'liability',
      title: 'Limit of Liability',
      icon: 'balance',
      content: (
        <div>
          <SectionHeading icon="balance">Limit of Liability</SectionHeading>
          <div className="space-y-4 text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
            <p>
              To the fullest extent permitted by applicable law, DealQuest and its officers, employees, partners and
              affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive
              damages, including loss of profits, savings, data or goodwill, arising out of or in connection with
              your use of, or inability to use, the Service — including any loss resulting from an expired,
              invalid, or misapplied coupon code.
            </p>
            <p>
              In no event shall DealQuest's total aggregate liability for any claim arising from these Terms or the
              Service exceed the greater of (a) the amount you paid us, if any, in the twelve months preceding the
              claim, or (b) one hundred US dollars (USD $100).
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div>
              <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base mb-2">Termination</p>
              <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                We may suspend or terminate your access to the Service at any time, with or without notice, for
                conduct that we believe violates these Terms or is otherwise harmful to other users, third parties,
                or DealQuest's business interests. You may stop using the Service and delete your account at any
                time by contacting support.
              </p>
            </div>
            <div>
              <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base mb-2">Governing Law</p>
              <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                These Terms are governed by and construed in accordance with the laws of the jurisdiction in which
                DealQuest is registered, without regard to conflict-of-law principles. Any disputes arising under
                these Terms shall be subject to the exclusive jurisdiction of the courts located in that
                jurisdiction.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'contact',
      title: 'Contact Us',
      icon: 'mail',
      content: (
        <div>
          <SectionHeading icon="mail">Contact Us</SectionHeading>
          <div className="space-y-4 text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
            <p className="font-semibold text-gray-800 dark:text-gray-200">Changes to These Terms</p>
            <p>
              We may revise these Terms periodically to reflect changes to our Service or applicable law. When we
              make material changes, we will update the "Last Updated" date at the top of this page and, where
              appropriate, notify registered users by email. We encourage you to review these Terms whenever you
              use the Service.
            </p>
            <p>
              If you have any questions about these Terms, believe your account was affected by a security issue, or
              want to report content that violates this policy, please reach out — we're happy to help.
            </p>
          </div>
          <div className="rounded-xl border border-gray-100 dark:border-white/10 bg-gray-50/70 dark:bg-gray-800/40 p-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-11 h-11 rounded-full bg-primary/10 text-primary shrink-0">
                <span className="material-symbols-outlined text-[20px] leading-none" aria-hidden="true">
                  gavel
                </span>
              </span>
              <div>
                <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base">Legal Team</p>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">We respond within 2–3 business days</p>
              </div>
            </div>
            <a
              href="mailto:legal@dealquest.example"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-white font-bold text-sm px-5 py-2.5 shadow-none hover:bg-primary/90 transition-colors"
            >
              <span className="material-symbols-outlined text-[16px] leading-none" aria-hidden="true">
                mail
              </span>
              legal@dealquest.example
            </a>
          </div>
        </div>
      ),
    },
  ];

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'Terms & Conditions' },
      ]}
    >
      <TabbedLegalLayout title="Terms & Conditions" lastUpdated="January 2026" sections={sections} />

      <p className="text-xs text-gray-400 dark:text-gray-500 text-center mt-8 max-w-2xl mx-auto leading-relaxed">
        This page is demonstration content for the DealQuest sample application and does not constitute a legally
        binding agreement. Consult a licensed attorney before using similar text for a live product.
      </p>
    </PageShell>
  );
}
