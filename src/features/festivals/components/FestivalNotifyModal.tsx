'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Festival } from '@/shared/types';
import { localeHref } from '@/shared/lib/locale';

interface FestivalNotifyModalProps {
  isOpen: boolean;
  onClose: () => void;
  festival: Festival;
  country: string;
}

export default function FestivalNotifyModal({
  isOpen,
  onClose,
  festival,
  country,
}: FestivalNotifyModalProps) {
  const [email, setEmail] = useState('');
  const [notified, setNotified] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Close on Escape key press
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when modal is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleNotify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || submitting) return;
    setSubmitting(true);
    try {
      const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
      await fetch(`${BASE_URL}/notifications/notify-me`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          entity_type: 'festival',
          entity_id: festival.id,
          entity_title: festival.name,
          country: country || 'in',
          channel: 'email',
          notify_on_live: true,
        }),
      });
    } catch (err) {
      console.warn('Notify Me API notice:', err);
    } finally {
      setSubmitting(false);
      setNotified(true);
      setTimeout(() => {
        setNotified(false);
        setEmail('');
        onClose();
      }, 2000);
    }
  };

  const isDiwali = festival.id === 'diwali';
  const isHoli = festival.id === 'holi';

  const headerGradient = isDiwali
    ? 'from-[#FF6A00] via-[#FF5000] to-[#E63900]'
    : isHoli
    ? 'from-[#F43F5E] via-[#EC4899] to-[#D946EF]'
    : 'from-[#0066FF] via-[#2563EB] to-[#1D4ED8]';

  const accentColor = isDiwali ? '#FF6B00' : isHoli ? '#EC4899' : '#0066FF';

  return (
    <div
      className="fixed inset-0 z-[130] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="festival-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-md bg-white dark:bg-card-dark rounded-xl shadow-2xl border border-gray-100 dark:border-white/10 overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
        {/* Header with Festive Accent Gradient */}
        <div className={`relative px-6 py-5 bg-gradient-to-r ${headerGradient} text-white shrink-0`}>
          {/* Subtle light shimmer */}
          <div className="absolute inset-0 bg-white/10 pointer-events-none" />

          <div className="relative z-10 flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[10px] font-black tracking-wider uppercase px-2.5 py-0.5 rounded-md bg-white/20 text-white backdrop-blur-xs">
                  {festival.dateLabel}
                </span>
                <span className="text-[10px] font-black tracking-wider uppercase px-2.5 py-0.5 rounded-md bg-white text-gray-900 shadow-2xs">
                  {festival.discount}
                </span>
              </div>
              <h3 id="festival-modal-title" className="font-display font-black text-xl text-white tracking-tight">
                {festival.name} Sale Alert
              </h3>
              <p className="text-white/90 text-xs font-medium mt-0.5">{festival.tagline}</p>
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors cursor-pointer select-none shrink-0"
              aria-label="Close dialog"
            >
              <span className="material-symbols-outlined text-[16px] leading-none">close</span>
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto">
          {/* Notification Form Card */}
          <div className="p-4 rounded-xl bg-orange-50/70 dark:bg-orange-950/20 border border-orange-100/90 dark:border-orange-900/40">
            <div className="flex items-center gap-2.5 mb-2">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0 shadow-2xs"
                style={{ backgroundColor: accentColor }}
              >
                <span className="material-symbols-outlined text-[16px] leading-none">notifications_active</span>
              </div>
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-gray-900 dark:text-white leading-tight">
                  Get Instant Deal Notifications
                </h4>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                  Receive an early reminder and exclusive codes when {festival.name} offers launch.
                </p>
              </div>
            </div>

            {notified ? (
              <div className="py-2.5 px-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center gap-2 animate-fade-in">
                <span className="material-symbols-outlined text-[15px] leading-none text-emerald-600">check_circle</span>
                <span>Subscribed! We will notify you when deals start.</span>
              </div>
            ) : (
              <form onSubmit={handleNotify} className="flex flex-col sm:flex-row gap-2 mt-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="flex-1 px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-card-dark text-xs sm:text-sm text-gray-900 dark:text-white outline-none focus:border-[#FF5500] transition-all"
                />
                <button
                  type="submit"
                  style={{ backgroundColor: accentColor }}
                  className="px-4 py-2 hover:opacity-90 text-white font-bold text-xs rounded-xl transition-opacity shrink-0 shadow-2xs cursor-pointer select-none"
                >
                  Notify Me
                </button>
              </form>
            )}
          </div>

          {/* Featured Categories */}
          {festival.topCategories && festival.topCategories.length > 0 && (
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 block mb-2.5">
                Top Featured Categories
              </span>
              <div className="flex flex-wrap gap-2">
                {festival.topCategories.map((cat) => (
                  <span
                    key={cat}
                    className="text-xs font-semibold text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800/80 hover:bg-gray-100 dark:hover:bg-gray-700 px-3 py-1.5 rounded-xl border border-gray-200/60 dark:border-gray-700/60 transition-colors select-none"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Total Offers summary banner */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/50">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#FF5500] text-[16px] leading-none">local_mall</span>
              <span className="text-xs font-bold text-gray-800 dark:text-gray-200">
                {festival.offersCount.toLocaleString()}+ Verified Offers
              </span>
            </div>
            <span className="text-[11px] font-semibold text-gray-400">Target: {festival.targetDate}</span>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-gray-50/80 dark:bg-gray-800/40 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between gap-3 shrink-0">
          <span className="text-[11px] font-medium text-gray-400">Exclusive festive discounts</span>
          <Link
            href={localeHref(country, '/categories')}
            onClick={onClose}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#FF5500] hover:text-orange-600 group cursor-pointer"
          >
            <span>Explore Deals</span>
            <span className="material-symbols-outlined text-[14px] leading-none transition-transform group-hover:translate-x-0.5">
              arrow_forward
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
