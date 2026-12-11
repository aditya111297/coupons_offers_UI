'use client';

import React, { useState } from 'react';

interface SubmitCouponModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SubmitCouponModal({ isOpen, onClose }: SubmitCouponModalProps) {
  const [storeName, setStoreName] = useState('');
  const [storeUrl, setStoreUrl] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [discountType, setDiscountType] = useState('percentage');
  const [discountValue, setDiscountValue] = useState('');
  const [category, setCategory] = useState('Fashion & Apparel');
  const [expiryDate, setExpiryDate] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storeName.trim()) {
      setError('Please provide the store or brand name.');
      return;
    }
    if (!couponCode.trim()) {
      setError('Please provide a coupon or promo code.');
      return;
    }
    setError('');
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setStoreName('');
    setStoreUrl('');
    setCouponCode('');
    setDiscountValue('');
    setDescription('');
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-white dark:bg-card-dark rounded-xl shadow-2xl border border-gray-100 dark:border-white/25 overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-primary px-6 py-5 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-amber-300 text-[20px] leading-none">add_circle</span>
            </div>
            <div>
              <h3 className="font-display font-extrabold text-lg text-white">Submit a Coupon</h3>
              <p className="text-blue-100 text-xs font-medium">Help thousands of shoppers save money daily</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px] leading-none">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {isSubmitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-950/60 border border-green-500 rounded-full flex items-center justify-center mx-auto text-green-600 dark:text-green-400 animate-bounce">
                <span className="material-symbols-outlined text-[28px] leading-none">check</span>
              </div>
              <h4 className="font-display font-extrabold text-2xl text-gray-900 dark:text-white">
                Thank You for Sharing!
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-300 max-w-sm mx-auto font-medium">
                Your coupon for <span className="font-bold text-primary">{storeName}</span> ({couponCode.toUpperCase()}) has been submitted. Our team verifies submissions within 1 hour!
              </p>
              <div className="pt-2">
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 bg-primary text-white font-bold text-sm rounded-xl hover:bg-blue-700 transition-all shadow-md"
                >
                  Done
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Store / Brand Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Store or brand name"
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary focus:bg-white dark:focus:bg-gray-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Store URL (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. https://nike.com"
                    value={storeUrl}
                    onChange={(e) => setStoreUrl(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary focus:bg-white dark:focus:bg-gray-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Coupon / Promo Code *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-mono font-bold text-gray-900 dark:text-white outline-none focus:border-primary focus:bg-white dark:focus:bg-gray-800 uppercase tracking-wider"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Discount Offer
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Flat 50% Off, ₹200 Cashback"
                    value={discountValue}
                    onChange={(e) => setDiscountValue(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary focus:bg-white dark:focus:bg-gray-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary cursor-pointer"
                  >
                    <option className="bg-white dark:bg-card-dark text-gray-900 dark:text-white">Fashion & Apparel</option>
                    <option className="bg-white dark:bg-card-dark text-gray-900 dark:text-white">Electronics & Mobiles</option>
                    <option className="bg-white dark:bg-card-dark text-gray-900 dark:text-white">Food & Dining</option>
                    <option className="bg-white dark:bg-card-dark text-gray-900 dark:text-white">Travel & Hotels</option>
                    <option className="bg-white dark:bg-card-dark text-gray-900 dark:text-white">Beauty & Health</option>
                    <option className="bg-white dark:bg-card-dark text-gray-900 dark:text-white">Home & Kitchen</option>
                    <option className="bg-white dark:bg-card-dark text-gray-900 dark:text-white">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Expiry Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Offer Description / Terms
                </label>
                <textarea
                  rows={2}
                  placeholder="Describe the offer and any terms"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary focus:bg-white dark:focus:bg-gray-800 resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 text-sm font-bold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 bg-primary hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border border-white border-t-transparent rounded-full animate-spin"></span>
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-[16px] leading-none">send</span>
                      <span>Submit Coupon</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
