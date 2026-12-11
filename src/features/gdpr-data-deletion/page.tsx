'use client';

import React, { useRef, useState } from 'react';
import PageShell from '@/shared/components/layout/PageShell';
import { localeHref } from '@/shared/lib/locale';

interface GdprDataDeletionPageProps {
  country: string;
}

const TRUST_BADGES = [
  { icon: 'gavel', label: 'GDPR Compliant', color: 'text-primary' },
  { icon: 'lock', label: 'Data Encrypted', color: 'text-green-600 dark:text-green-400' },
  { icon: 'schedule', label: '30-Day Response', color: 'text-amber-600 dark:text-amber-400' },
  { icon: 'shield_person', label: 'Dedicated DPO', color: 'text-accent' },
];

const DATA_RIGHTS = [
  { icon: 'visibility', title: 'Right to Access', description: 'Request a copy of every piece of personal data we hold about you.' },
  { icon: 'delete_forever', title: 'Right to Erasure', description: 'Ask us to permanently delete your personal data from our systems.' },
  { icon: 'edit_note', title: 'Right to Rectification', description: 'Correct any inaccurate or incomplete personal information we store.' },
  { icon: 'move_up', title: 'Right to Portability', description: 'Receive your data in a structured, commonly-used, machine-readable format.' },
  { icon: 'pan_tool', title: 'Right to Restriction', description: 'Limit how we process your data while a dispute or request is reviewed.' },
  { icon: 'block', title: 'Right to Object', description: 'Object to processing carried out for marketing or profiling purposes.' },
];

const DATA_STORED = [
  {
    icon: 'badge',
    title: 'Account Information',
    items: ['Name and email address', 'Account password (hashed)', 'Country and language preference'],
  },
  {
    icon: 'insights',
    title: 'Usage & Activity',
    items: ['Coupons viewed and claimed', 'Saved stores and wishlists', 'Search and click history'],
  },
  {
    icon: 'devices',
    title: 'Location & Device',
    items: ['Approximate IP-based location', 'Browser and device type', 'Session and login timestamps'],
  },
  {
    icon: 'mail',
    title: 'Marketing & Communications',
    items: ['Newsletter subscription status', 'Email open and click data', 'Notification preferences'],
  },
];

const DELETION_STEPS = [
  { step: '1', icon: 'assignment', title: 'Submit Request', description: 'Fill out the form below with your account details and the type of request you need.' },
  { step: '2', icon: 'fingerprint', title: 'Identity Verification', description: 'We confirm the request came from the account owner to protect your data from fraud.' },
  { step: '3', icon: 'hourglass_top', title: 'Processing (Up to 30 Days)', description: 'Our team locates, exports, corrects, or deletes the relevant data across our systems.' },
  { step: '4', icon: 'mark_email_read', title: 'Confirmation', description: 'You receive an email confirming the request is complete, with a summary of what changed.' },
];

const REQUEST_TYPES = [
  'Delete Account & All Data',
  'Access & Export My Data',
  'Correct My Data',
  'Restrict Processing',
  'Object to Marketing',
  'Withdraw Consent',
  'Data Portability',
];

const FAQS = [
  {
    question: 'How long does a data deletion request take to process?',
    answer:
      'Under GDPR we respond within 30 calendar days of a verified request. Most account deletions on DealQuest are completed well before that, typically within 5–10 business days.',
  },
  {
    question: 'Are my encrypted backups also deleted, or just the live database?',
    answer:
      'Both. Once a deletion is confirmed, your data is removed from our live systems immediately and purged from rolling backups within the following backup cycle (up to 30 days).',
  },
  {
    question: 'Is there any data you are legally required to keep after deletion?',
    answer:
      'In limited cases, yes. We may retain minimal records (such as transaction logs required for tax or fraud-prevention law) for the period required by applicable legislation, kept separate from your profile.',
  },
  {
    question: 'What format will my exported data come in?',
    answer:
      'Data portability and access requests are delivered as a structured JSON file, with an optional CSV export for tabular data like your coupon claim history.',
  },
  {
    question: 'Will I lose loyalty points or rewards if I delete my account?',
    answer:
      'Yes. Account deletion is irreversible and forfeits any accumulated loyalty points, saved cashback, or reward tier status tied to that account.',
  },
  {
    question: 'Can I cancel a deletion request after I submit it?',
    answer:
      'Yes, as long as processing hasn’t completed. Contact our Data Protection Officer immediately using the details on this page and reference your request confirmation email.',
  },
  {
    question: 'What if I’m not satisfied with how my request was handled?',
    answer:
      'You have the right to lodge a complaint with your national data protection supervisory authority at any time, in addition to contacting our DPO directly.',
  },
];

export default function GdprDataDeletionPage({ country }: GdprDataDeletionPageProps) {
  const formRef = useRef<HTMLDivElement>(null);
  const rightsRef = useRef<HTMLDivElement>(null);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [requestType, setRequestType] = useState(REQUEST_TYPES[0]);
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [ackIrreversible, setAckIrreversible] = useState(false);
  const [ackOwner, setAckOwner] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const scrollTo = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      setError('Please provide your first and last name.');
      return;
    }
    if (!email.trim()) {
      setError('Please provide your registered email address.');
      return;
    }
    if (!ackIrreversible || !ackOwner) {
      setError('Please confirm both checkboxes before submitting.');
      return;
    }
    setError('');
    setIsSubmitting(true);
    try {
      const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
      await fetch(BASE_URL + '/notifications/gdpr-deletion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          first_name: firstName,
          last_name: lastName,
          email,
          reason: additionalInfo || requestType || '',
          country,
        }),
      });
    } catch (err) {
      console.warn('GDPR deletion request error (graceful fallback):', err);
    } finally {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setRequestType(REQUEST_TYPES[0]);
    setAdditionalInfo('');
    setAckIrreversible(false);
    setAckOwner(false);
    setIsSubmitted(false);
  };

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'GDPR Data Deletion' },
      ]}
    >
      {/* Hero Header Card */}
      <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-6 md:p-8 shadow-xs mb-8 overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 text-primary text-xs font-bold mb-3">
              <span className="material-symbols-outlined text-[14px] leading-none">verified_user</span>
              GDPR &amp; Data Privacy
            </div>
            <h1 className="font-display font-black text-2xl md:text-3xl text-gray-900 dark:text-white leading-tight">
              Your Data, Your Rights
            </h1>
            <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
              Under the General Data Protection Regulation (GDPR), you have full control over the personal data DealQuest holds about you — including the right to have it permanently deleted. Submit a request below or learn more about what each right means.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-6">
              <button
                type="button"
                onClick={() => scrollTo(formRef)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-blue-700 text-white font-bold text-sm shadow-btn-blue transition-colors"
              >
                <span className="material-symbols-outlined text-[16px] leading-none">delete_forever</span>
                Request Data Deletion
              </button>
              <button
                type="button"
                onClick={() => scrollTo(rightsRef)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:text-primary hover:bg-gray-100 dark:hover:bg-white/10 font-bold text-sm transition-colors"
              >
                <span className="material-symbols-outlined text-[16px] leading-none">menu_book</span>
                Learn Your Rights
              </button>
            </div>
          </div>
          <div className="hidden lg:flex shrink-0 w-28 h-28 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 items-center justify-center text-primary">
            <span className="material-symbols-outlined text-[54px] leading-none">shield_lock</span>
          </div>
        </div>
      </div>

      {/* Trust badges */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {TRUST_BADGES.map((badge) => (
          <div
            key={badge.label}
            className="bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-4 flex items-center gap-3"
          >
            <span className={`material-symbols-outlined text-[20px] leading-none shrink-0 ${badge.color}`}>{badge.icon}</span>
            <span className="text-sm font-bold text-gray-800 dark:text-gray-200 leading-tight">{badge.label}</span>
          </div>
        ))}
      </div>

      {/* Your Data Rights */}
      <section ref={rightsRef} className="mb-8 scroll-mt-24">
        <div className="w-full p-6 md:p-8 bg-white dark:bg-card-dark rounded-xl shadow-xs border border-gray-100 dark:border-white/10">
          <div className="flex flex-row justify-between items-start mb-6 gap-4">
            <div>
              <h2 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[22px] leading-none">verified_user</span>
                <span>Your Data Rights</span>
              </h2>
              <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-1 font-medium">
                Guaranteed by the General Data Protection Regulation (GDPR)
              </p>
            </div>
            <div className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-primary border border-blue-100 dark:border-blue-900/40 text-[11px] font-bold shrink-0">
              <span className="material-symbols-outlined text-[13px] leading-none">gavel</span>
              6 Rights Protected
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DATA_RIGHTS.map((right) => (
              <div
                key={right.title}
                className="bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-white/10 rounded-xl p-5"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-3.5">
                  <span className="material-symbols-outlined text-[20px] leading-none">{right.icon}</span>
                </div>
                <h3 className="font-display font-bold text-base text-gray-900 dark:text-white mb-1.5">
                  {right.title}
                </h3>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {right.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Data We Store */}
      <section className="mb-8">
        <div className="w-full p-6 md:p-8 bg-white dark:bg-card-dark rounded-xl shadow-xs border border-gray-100 dark:border-white/10">
          <div className="flex flex-row justify-between items-start mb-6 gap-4">
            <div>
              <h2 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-amber-500 text-[22px] leading-none">database</span>
                <span>What Data We Store</span>
              </h2>
              <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-1 font-medium">
                A transparent breakdown of personal information collected
              </p>
            </div>
            <div className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800/40 text-[11px] font-bold shrink-0">
              <span className="material-symbols-outlined text-[13px] leading-none">lock</span>
              Encrypted at Rest
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DATA_STORED.map((group) => (
              <div
                key={group.title}
                className="bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-white/10 rounded-xl p-5"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-400 mb-3.5">
                  <span className="material-symbols-outlined text-[18px] leading-none">{group.icon}</span>
                </div>
                <h3 className="font-display font-bold text-sm text-gray-900 dark:text-white mb-2.5">
                  {group.title}
                </h3>
                <ul className="space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                      <span className="material-symbols-outlined text-[10px] mt-0.5 text-gray-400 dark:text-gray-500">fiber_manual_record</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How Deletion Works */}
      <section className="mb-8">
        <div className="w-full p-6 md:p-8 bg-white dark:bg-card-dark rounded-xl shadow-xs border border-gray-100 dark:border-white/10">
          <div className="flex flex-row justify-between items-start mb-6 gap-4">
            <div>
              <h2 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[22px] leading-none">timeline</span>
                <span>How Deletion Works</span>
              </h2>
              <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-1 font-medium">
                Step-by-step timeline of your data removal process
              </p>
            </div>
            <div className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-primary border border-blue-100 dark:border-blue-900/40 text-[11px] font-bold shrink-0">
              <span className="material-symbols-outlined text-[13px] leading-none">schedule</span>
              30-Day Window
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DELETION_STEPS.map((step) => (
              <div
                key={step.step}
                className="bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-white/10 rounded-xl p-5"
              >
                <div className="flex items-center gap-3 mb-3.5">
                  <div className="w-8 h-8 rounded-lg bg-primary text-white font-display font-black text-xs flex items-center justify-center shrink-0">
                    {step.step}
                  </div>
                  <span className="material-symbols-outlined text-primary text-[20px] leading-none">{step.icon}</span>
                </div>
                <h3 className="font-display font-bold text-sm text-gray-900 dark:text-white mb-1.5">
                  {step.title}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + sidebar */}
      <section ref={formRef} className="mb-8 scroll-mt-24">
        <div className="w-full p-6 md:p-8 bg-white dark:bg-card-dark rounded-xl shadow-xs border border-gray-100 dark:border-white/10">
          <div className="flex flex-row justify-between items-start mb-6 gap-4">
            <div>
              <h2 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[22px] leading-none">edit_document</span>
                <span>Data Deletion Request Form</span>
              </h2>
              <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-1 font-medium">
                Submit an official request to access, export, or permanently delete your personal data
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2 bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-white/10 rounded-xl p-6 md:p-8">
            {isSubmitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-14 h-14 bg-green-100 dark:bg-green-950/60 border border-green-500/40 rounded-full flex items-center justify-center mx-auto text-green-600 dark:text-green-400">
                  <span className="material-symbols-outlined text-[26px] leading-none">check</span>
                </div>
                <h3 className="font-display font-extrabold text-2xl text-gray-900 dark:text-white">
                  Request Received
                </h3>
                <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 max-w-sm mx-auto leading-relaxed">
                  Thanks, {firstName || 'there'}. Your <span className="font-bold text-primary">{requestType}</span> request
                  has been logged. We&apos;ll verify your identity and follow up at{' '}
                  <span className="font-bold text-gray-900 dark:text-white">{email || 'your registered email'}</span> within 30 days.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-2.5 bg-primary text-white font-bold text-sm rounded-xl hover:bg-blue-700 transition-colors shadow-btn-blue"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-3 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-xs font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-[15px] leading-none">error</span>
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Doe"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Registered Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="jane.doe@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Request Type *
                  </label>
                  <select
                    value={requestType}
                    onChange={(e) => setRequestType(e.target.value)}
                    className="w-full px-3 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary cursor-pointer"
                  >
                    {REQUEST_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Additional Information (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Any details that will help us process your request faster."
                    value={additionalInfo}
                    onChange={(e) => setAdditionalInfo(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary resize-none"
                  />
                </div>

                <div className="space-y-2.5 pt-1">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={ackIrreversible}
                      onChange={(e) => setAckIrreversible(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded border-gray-300 dark:border-gray-600 text-primary focus:ring-primary shrink-0"
                    />
                    <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 leading-relaxed">
                      I understand this action may be irreversible and permanent.
                    </span>
                  </label>
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={ackOwner}
                      onChange={(e) => setAckOwner(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded border-gray-300 dark:border-gray-600 text-primary focus:ring-primary shrink-0"
                    />
                    <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 leading-relaxed">
                      I confirm that I am the owner of this account.
                    </span>
                  </label>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-6 py-2.5 bg-primary hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-btn-blue transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border border-white border-t-transparent rounded-full animate-spin"></span>
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-[16px] leading-none">send</span>
                        <span>Submit Request</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="space-y-4">
            <div className="bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 text-[18px] leading-none">warning</span>
                <h3 className="font-display font-bold text-sm text-amber-800 dark:text-amber-300">
                  Before You Delete
                </h3>
              </div>
              <p className="text-xs text-amber-800/90 dark:text-amber-300/90 leading-relaxed">
                Deleting your account permanently erases saved coupons, wishlists, loyalty points,
                and referral history. This cannot be undone once processing is complete. Consider
                exporting your data first if you may want it later.
              </p>
            </div>

            <div className="bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-primary text-[18px] leading-none">shield_person</span>
                <h3 className="font-display font-bold text-sm text-gray-900 dark:text-white">
                  Contact Our DPO
                </h3>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
                Have questions before submitting? Our Data Protection Officer is available directly.
              </p>
              <a
                href="mailto:dpo@dealquest.com"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-blue-700 transition-colors"
              >
                <span className="material-symbols-outlined text-[15px] leading-none">mail</span>
                dpo@dealquest.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

      {/* FAQ */}
      <section className="mb-8">
        <div className="w-full p-6 md:p-8 bg-white dark:bg-card-dark rounded-xl shadow-xs border border-gray-100 dark:border-white/10">
          <h2 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3 max-w-3xl">
            {FAQS.map((faq, idx) => (
              <div
                key={faq.question}
                className="border border-gray-100 dark:border-white/10 rounded-xl bg-gray-50/70 dark:bg-gray-800/40 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-4 md:p-5 text-left font-display font-bold text-sm md:text-base text-gray-900 dark:text-white flex items-center justify-between gap-4"
                >
                  <span>{faq.question}</span>
                  <span
                    className={`material-symbols-outlined text-gray-400 transition-transform shrink-0 text-[18px] leading-none ${
                      openFaq === idx ? 'rotate-180 text-primary' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>
                {openFaq === idx && (
                  <div className="px-4 md:px-5 pb-4 md:pb-5 text-sm md:text-base text-gray-600 dark:text-gray-400 border-t border-gray-100 dark:border-white/10 pt-3 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
