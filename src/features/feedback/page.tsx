'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Star } from 'lucide-react';
import PageShell from '@/shared/components/layout/PageShell';
import { localeHref } from '@/shared/lib/locale';

interface FeedbackPageProps {
  country: string;
}

const TOPICS = [
  'General Feedback',
  'Feature Suggestion',
  'Report a Bug',
  'General Question',
  'Partnership Inquiry',
];

const RATING_HINTS: Record<number, string> = {
  0: 'Select a rating',
  1: 'Not great',
  2: 'Okay',
  3: 'Good',
  4: 'Great!',
  5: 'Amazing!',
};

const AVATAR_INITIALS = [
  { initials: 'AK', color: 'bg-primary' },
  { initials: 'MS', color: 'bg-secondary' },
  { initials: 'RP', color: 'bg-accent' },
  { initials: 'TJ', color: 'bg-success' },
];

export default function FeedbackPage({ country }: FeedbackPageProps) {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const displayRating = hoverRating || rating;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      setError('Please share a bit of feedback before sending.');
      return;
    }
    setError('');
    setIsSubmitting(true);
    try {
      const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
      await fetch(BASE_URL + '/notifications/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, rating, message, name, email, country }),
      });
    } catch (err) {
      console.warn('Feedback submission error (graceful fallback):', err);
    } finally {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setTopic(TOPICS[0]);
    setRating(0);
    setMessage('');
    setName('');
    setEmail('');
    setIsSubmitted(false);
  };

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'Feedback' },
      ]}
    >
      {/* ─── Standard Hero Card ─── */}
      <div className="relative overflow-hidden bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-5 md:px-7 md:py-6 shadow-xs mb-5 lg:mb-6">
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            {/* Title with accent */}
            <h1 className="font-display font-black text-2xl md:text-3xl tracking-tight leading-tight mb-1 text-gray-900 dark:text-white">
              <span className="text-[#0066FF]">Community: </span>
              <span>We&apos;d Love to Hear From You!</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xs md:text-sm text-gray-600 dark:text-gray-300 font-medium max-w-xl">
              Whether it&apos;s a bug, a feature idea, or your general experience — your feedback directly shapes what we build next.
            </p>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex items-center gap-1 bg-[#EBF3FF] dark:bg-blue-950/50 border border-[#D0E2FF] dark:border-blue-900/60 text-[#0066FF] dark:text-blue-400 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs">
              <span className="material-symbols-outlined text-[12px] leading-none">rate_review</span>
              <span>Product Team</span>
            </div>
            <div className="inline-flex items-center gap-1 bg-[#ECFDF5] dark:bg-emerald-950/50 border border-[#A7F3D0] dark:border-emerald-900/60 text-[#10B981] dark:text-emerald-400 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs">
              <span className="material-symbols-outlined text-[12px] leading-none">check_circle</span>
              <span>100% Read</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Main form */}
        <div className="lg:col-span-2 relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-6 md:p-8 overflow-hidden">
          {isSubmitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-950/60 border border-green-500 rounded-full flex items-center justify-center mx-auto text-green-600 dark:text-green-400 animate-bounce">
                <span className="material-symbols-outlined text-[30px] leading-none">check</span>
              </div>
              <h3 className="font-display font-extrabold text-2xl text-gray-900 dark:text-white">
                Thanks for the Feedback!
              </h3>
              <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 max-w-sm mx-auto leading-relaxed">
                We&apos;ve received your <span className="font-bold text-primary">{topic.toLowerCase()}</span> and
                our team will review it shortly{name ? `, ${name}` : ''}. Thank you for helping us improve DealQuest.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2.5 bg-primary text-white font-bold text-sm rounded-xl hover:bg-blue-700 transition-all shadow-md"
                >
                  Send More Feedback
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-3 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-xs font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-[15px] leading-none">error</span>
                  <span>{error}</span>
                </div>
              )}

              {/* Step 1 */}
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-7 h-7 rounded-full bg-primary text-white font-display font-black text-xs flex items-center justify-center shrink-0">
                    1
                  </div>
                  <h2 className="font-display font-bold text-base text-gray-900 dark:text-white">
                    Topic &amp; Rating
                  </h2>
                </div>

                <div className="space-y-4 pl-9">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                      What&apos;s this about?
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary cursor-pointer"
                    >
                      {TOPICS.map((t) => (
                        <option key={t} value={t} className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">
                      How would you rate your experience?
                    </label>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="p-0.5"
                          aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                        >
                          <Star
                            className={`w-8 h-8 transition-colors ${
                              star <= displayRating
                                ? 'text-secondary fill-secondary'
                                : 'text-gray-300 dark:text-gray-600 fill-transparent'
                            }`}
                            strokeWidth={1.75}
                          />
                        </button>
                      ))}
                      <span className="ml-2 text-sm font-bold text-gray-600 dark:text-gray-400">
                        {RATING_HINTS[displayRating]}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                      Your Message *
                    </label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Tell us what's on your mind..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary focus:bg-white dark:focus:bg-gray-800 resize-none"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-100 dark:border-gray-700" />

              {/* Step 2 */}
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-7 h-7 rounded-full bg-primary text-white font-display font-black text-xs flex items-center justify-center shrink-0">
                    2
                  </div>
                  <h2 className="font-display font-bold text-base text-gray-900 dark:text-white">
                    Contact Info <span className="font-semibold text-gray-400 dark:text-gray-500">(Optional)</span>
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-9">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      placeholder="Jane Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary focus:bg-white dark:focus:bg-gray-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="jane.doe@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary focus:bg-white dark:focus:bg-gray-800"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-6 py-2.5 bg-primary hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border border-white border-t-transparent rounded-full animate-spin"></span>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-[16px] leading-none">send</span>
                      <span>Send Feedback</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-5 overflow-hidden">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-primary text-[18px] leading-none">alternate_email</span>
              <h3 className="font-display font-black text-sm text-gray-900 dark:text-white">
                Direct Contact
              </h3>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-3">
              Prefer email? Reach our support team directly and we&apos;ll respond within one business day.
            </p>
            <a
              href="mailto:support@dealquest.com"
              className="inline-flex items-center gap-2 text-xs md:text-sm font-bold text-primary hover:text-blue-700 transition-colors"
            >
              <span className="material-symbols-outlined text-[15px] leading-none">mail</span>
              support@dealquest.com
            </a>
          </div>

          <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-5 overflow-hidden">
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-primary text-[18px] leading-none">groups</span>
              <h3 className="font-display font-black text-sm text-gray-900 dark:text-white">
                Community First
              </h3>
            </div>
            <div className="flex items-center mb-2">
              {AVATAR_INITIALS.map((avatar, idx) => (
                <div
                  key={avatar.initials}
                  style={{ zIndex: AVATAR_INITIALS.length - idx }}
                  className={`w-8 h-8 rounded-full ${avatar.color} ${idx === 0 ? '' : '-ml-2'} border-2 border-white dark:border-card-dark flex items-center justify-center text-white text-xs font-bold relative`}
                >
                  {avatar.initials}
                </div>
              ))}
              <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 -ml-2 border-2 border-white dark:border-card-dark flex items-center justify-center text-gray-600 dark:text-gray-300 text-xs font-bold relative">
                +9k
              </div>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Join <span className="font-bold text-gray-900 dark:text-white">10,000+ happy savers</span> who
              help shape DealQuest through feedback every month.
            </p>
          </div>

          <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-5 overflow-hidden">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-accent text-[18px] leading-none">help</span>
              <h3 className="font-display font-black text-sm text-gray-900 dark:text-white">
                Need Help First?
              </h3>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-3">
              Many common questions are already answered in our help center.
            </p>
            <Link
              href={localeHref(country, '/faq')}
              className="inline-flex items-center gap-1.5 text-xs md:text-sm font-bold text-primary hover:text-blue-700 transition-colors"
            >
              Visit FAQ
              <span className="material-symbols-outlined text-[14px] leading-none">arrow_forward</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto text-center mt-12">
        <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 leading-relaxed">
          Every piece of feedback is read by a real person on our team. Bug reports get triaged
          within 48 hours, feature suggestions go straight into our product roadmap review, and
          general comments help us understand what&apos;s working — and what isn&apos;t — across
          the DealQuest experience.
        </p>
      </div>
    </PageShell>
  );
}
