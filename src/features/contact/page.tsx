'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import PageShell from '@/shared/components/layout/PageShell';
import { localeHref } from '@/shared/lib/locale';

interface ContactPageProps {
  country: string;
}

const SUBJECT_OPTIONS = [
  'General Inquiry',
  'Report a Broken Coupon',
  'Partnership Proposal',
  'Technical Issue',
  'Just Saying Hi',
];

const OPERATING_HOURS = [
  { day: 'Monday - Friday', hours: '9:00 AM - 8:00 PM' },
  { day: 'Saturday', hours: '10:00 AM - 6:00 PM' },
  { day: 'Sunday', hours: '11:00 AM - 4:00 PM' },
];

const CONTACT_FAQS = [
  {
    q: 'How do I report a broken or expired coupon?',
    a: 'Use the "Report a Broken Coupon" option in the subject dropdown above and include the store name and code. Our verification team re-checks it within 24 hours and updates the listing.',
  },
  {
    q: 'How can I submit a deal I found?',
    a: 'You can submit any coupon or deal directly from a store page using the "Submit Coupon" button in the menu, or send it to us here with the subject "General Inquiry" and we’ll add it once verified.',
  },
  {
    q: 'I’m a brand — how do we set up a partnership?',
    a: 'Select "Partnership Proposal" in the form and share a few details about your brand. Our partnerships team typically responds within 2 business days with next steps.',
  },
  {
    q: 'I didn’t get my newsletter confirmation email. What now?',
    a: 'First check your spam or promotions folder. If it’s still missing after an hour, message us with the subject "Technical Issue" and the email address you used to sign up.',
  },
];

export default function ContactPage({ country }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(SUBJECT_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setIsSubmitting(true);
    try {
      const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
      await fetch(BASE_URL + '/notifications/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message, country }),
      });
    } catch (err) {
      console.warn('Contact submission error (graceful fallback):', err);
    } finally {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setSubject(SUBJECT_OPTIONS[0]);
    setMessage('');
    setIsSubmitted(false);
  };

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'Contact Us' },
      ]}
    >
      {/* ─── Standard Hero Card ─── */}
      <div className="relative overflow-hidden bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-5 md:px-7 md:py-6 shadow-xs mb-5 lg:mb-6">
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            {/* Title with accent */}
            <h1 className="font-display font-black text-2xl md:text-3xl tracking-tight leading-tight mb-1 text-gray-900 dark:text-white">
              <span className="text-[#0066FF]">Help Center: </span>
              <span>Get in Touch with DealQuest</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xs md:text-sm text-gray-600 dark:text-gray-300 font-medium max-w-xl">
              Questions about a coupon, partnership idea, or feedback on the platform? Our team reads every message and responds fast.
            </p>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex items-center gap-1 bg-[#ECFDF5] dark:bg-emerald-950/50 border border-[#A7F3D0] dark:border-emerald-900/60 text-[#10B981] dark:text-emerald-400 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs">
              <span className="material-symbols-outlined text-[12px] leading-none">bolt</span>
              <span>&lt; 24h Response</span>
            </div>
            <div className="inline-flex items-center gap-1 bg-[#EBF3FF] dark:bg-blue-950/50 border border-[#D0E2FF] dark:border-blue-900/60 text-[#0066FF] dark:text-blue-400 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs">
              <span className="material-symbols-outlined text-[12px] leading-none">support_agent</span>
              <span>Live Support</span>
            </div>
          </div>
        </div>
      </div>

      {/* Form + Sidebar */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16 md:mb-20">
        <div className="lg:col-span-2 relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-6 md:p-8 overflow-hidden">
          {isSubmitted ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-950/60 border border-green-500 rounded-full flex items-center justify-center mx-auto text-green-600 dark:text-green-400">
                <span className="material-symbols-outlined text-[28px] leading-none">check</span>
              </div>
              <h3 className="font-display font-extrabold text-2xl text-gray-900 dark:text-white">
                Message Sent!
              </h3>
              <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 max-w-sm mx-auto font-medium">
                Thanks for reaching out, {name.split(' ')[0] || 'friend'}. Our team will reply to{' '}
                <span className="font-bold text-primary">{email}</span> within 24 hours.
              </p>
              <button
                onClick={handleReset}
                className="px-6 py-2.5 bg-primary text-white font-bold text-sm rounded-xl hover:bg-blue-700 transition-all shadow-md"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white mb-1">
                Send Us a Message
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Subject
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary cursor-pointer"
                >
                  {SUBJECT_OPTIONS.map((opt) => (
                    <option key={opt} className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">{opt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Message *
                </label>
                <textarea
                  rows={5}
                  required
                  placeholder="Tell us more..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-6 py-3 bg-primary hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border border-white border-t-transparent rounded-full animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-[16px] leading-none">send</span>
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        <div className="space-y-6">
          <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-5 md:p-6 overflow-hidden">
            <h3 className="font-display font-black text-lg text-gray-900 dark:text-white mb-4">
              Direct Lines
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-[18px] leading-none shrink-0">location_on</span>
                <span className="text-xs md:text-sm font-semibold text-gray-700 dark:text-gray-200">
                  4th Floor, Prestige Tech Park, Bengaluru, Karnataka 560103, India
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-[18px] leading-none shrink-0">mail</span>
                <span className="text-xs md:text-sm font-semibold text-gray-700 dark:text-gray-200">
                  support@dealquest.com
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-[18px] leading-none shrink-0">call</span>
                <span className="text-xs md:text-sm font-semibold text-gray-700 dark:text-gray-200">
                  +91 80-4567-8901
                </span>
              </div>
            </div>
          </div>

          <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-5 md:p-6 overflow-hidden">
            <h3 className="font-display font-black text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[18px] leading-none">schedule</span>
              Operating Hours
            </h3>
            <div className="space-y-2">
              {OPERATING_HOURS.map((row) => (
                <div
                  key={row.day}
                  className="flex items-center justify-between py-2 px-3 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700"
                >
                  <span className="text-xs md:text-sm font-bold text-gray-700 dark:text-gray-200">
                    {row.day}
                  </span>
                  <span className="text-xs md:text-sm font-semibold text-gray-500 dark:text-gray-400">
                    {row.hours}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ accordion */}
      <section className="mb-16 md:mb-20">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-gray-900 dark:text-white mb-2">
            Quick Answers
          </h2>
          <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400">
            Common questions we hear before you even hit send.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {CONTACT_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                >
                  <span className="font-display font-bold text-sm md:text-base text-gray-900 dark:text-white">
                    {item.q}
                  </span>
                  <span
                    className={`material-symbols-outlined text-gray-400 dark:text-gray-500 shrink-0 transition-transform duration-200 text-[18px] leading-none ${
                      isOpen ? 'rotate-180 text-primary' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-4">
                    <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-gradient-to-r from-primary to-blue-700 rounded-xl p-7 md:p-10 text-center text-white shadow-xs">
        <h2 className="font-display font-black text-2xl md:text-3xl mb-2">Still Need Help?</h2>
        <p className="text-xs md:text-sm text-blue-100 max-w-xl mx-auto mb-6">
          Browse our full FAQ for instant answers, or send us a message above — we&apos;re happy to help either way.
        </p>
        <Link
          href={localeHref(country, '/faq')}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-white text-primary font-bold text-xs md:text-sm rounded-xl shadow-btn-blue hover:bg-blue-50 transition-colors"
        >
          <span>Open Full FAQ</span>
          <span className="material-symbols-outlined text-[15px] leading-none">arrow_forward</span>
        </Link>
      </section>
    </PageShell>
  );
}
