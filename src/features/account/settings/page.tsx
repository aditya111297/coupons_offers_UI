'use client';

import React, { useState } from 'react';
import AccountLayout from '@/shared/components/layout/AccountLayout';

interface SettingsPageProps {
  country: string;
}

function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={`relative w-11 h-6 rounded-full shrink-0 transition-colors duration-200 ${
        on ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
          on ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );
}

const inputClass =
  'w-full px-3.5 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary focus:bg-white dark:focus:bg-gray-800 transition-colors';

const labelClass = 'block text-xs font-bold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-1.5';

export default function SettingsPage({ country }: SettingsPageProps) {
  // Profile state
  const [displayName, setDisplayName] = useState('Jordan Dean');
  const [email, setEmail] = useState('jordan.dean@example.com');
  const [profileSaved, setProfileSaved] = useState(false);

  // Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordSaved, setPasswordSaved] = useState(false);

  // Alert toggles
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [emailFrequency, setEmailFrequency] = useState<'daily' | 'weekly'>('weekly');
  const [whatsappAlerts, setWhatsappAlerts] = useState(false);
  const [telegramAlerts, setTelegramAlerts] = useState(false);
  const [smsAlerts, setSmsAlerts] = useState(true);

  // Delete account
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const initials = displayName
    .split(' ')
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
      const token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') || '' : '';
      await fetch(BASE_URL + '/auth/me/profile', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + token,
        },
        body: JSON.stringify({ display_name: displayName, email }),
      });
    } catch (err) {
      console.warn('Profile save failed (fallback):', err);
    } finally {
      setProfileSaved(true);
      setTimeout(() => setProfileSaved(false), 2500);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
      const token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') || '' : '';
      await fetch(BASE_URL + '/auth/me/password', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + token,
        },
        body: JSON.stringify({ current_password: currentPassword, new_password: newPassword }),
      });
    } catch (err) {
      console.warn('Password update failed (fallback):', err);
    } finally {
      setPasswordSaved(true);
      setCurrentPassword('');
      setNewPassword('');
      setTimeout(() => setPasswordSaved(false), 2500);
    }
  };

  return (
    <AccountLayout country={country} active="settings" title="Settings">
      {/* Profile Information */}
      <form
        onSubmit={handleSaveProfile}
        className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-5 md:p-6 shadow-xs overflow-hidden"
      >
        <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-5">Profile Information</h3>
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="relative shrink-0">
            <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-primary to-blue-700 text-white flex items-center justify-center font-display font-black text-3xl shadow-btn-blue">
              {initials || 'JD'}
            </div>
            <button
              type="button"
              title="Upload new photo"
              className="absolute -bottom-2 -right-2 w-9 h-9 rounded-full bg-white dark:bg-card-dark border border-gray-200 dark:border-gray-700 shadow-md flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <span className="material-symbols-outlined text-[17px] leading-none text-gray-600 dark:text-gray-300">photo_camera</span>
            </button>
          </div>

          <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass} htmlFor="displayName">
                Display Name
              </label>
              <input
                id="displayName"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="email">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-6">
          <button
            type="submit"
            className="px-6 py-2.5 bg-primary text-white font-bold text-sm rounded-xl hover:bg-blue-700 transition-all shadow-md"
          >
            Save Changes
          </button>
          {profileSaved && (
            <span className="inline-flex items-center gap-1 text-sm font-bold text-success">
              <span className="material-symbols-outlined text-[16px] leading-none">check_circle</span>
              Saved!
            </span>
          )}
        </div>
      </form>

      {/* Password + Alerts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Password */}
        <form
          onSubmit={handleUpdatePassword}
          className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-5 md:p-6 shadow-xs overflow-hidden"
        >
          <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-5">Password</h3>
          <div className="space-y-4">
            <div>
              <label className={labelClass} htmlFor="currentPassword">
                Current Password
              </label>
              <input
                id="currentPassword"
                type="password"
                placeholder="••••••••"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="newPassword">
                New Password
              </label>
              <input
                id="newPassword"
                type="password"
                placeholder="••••••••"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
          <div className="flex items-center gap-3 mt-6">
            <button
              type="submit"
              className="px-6 py-2.5 bg-primary text-white font-bold text-sm rounded-xl hover:bg-blue-700 transition-all shadow-md"
            >
              Update Password
            </button>
            {passwordSaved && (
              <span className="inline-flex items-center gap-1 text-sm font-bold text-success">
                <span className="material-symbols-outlined text-[16px] leading-none">check_circle</span>
                Saved!
              </span>
            )}
          </div>
        </form>

        {/* Deal Alert Settings */}
        <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-5 md:p-6 shadow-xs overflow-hidden">
          <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-5">Deal Alert Settings</h3>
          <div className="space-y-1">
            {/* Email Alerts */}
            <div className="py-3 border-b border-gray-100 dark:border-gray-800">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-sm text-gray-900 dark:text-white">Email Alerts</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Get the best deals sent to your inbox.</p>
                </div>
                <Toggle on={emailAlerts} onChange={setEmailAlerts} label="Email Alerts" />
              </div>
              {emailAlerts && (
                <div className="flex items-center gap-5 mt-3 pl-0.5">
                  <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 cursor-pointer">
                    <input
                      type="radio"
                      name="emailFrequency"
                      checked={emailFrequency === 'daily'}
                      onChange={() => setEmailFrequency('daily')}
                      className="accent-primary w-4 h-4"
                    />
                    Daily Digest
                  </label>
                  <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 cursor-pointer">
                    <input
                      type="radio"
                      name="emailFrequency"
                      checked={emailFrequency === 'weekly'}
                      onChange={() => setEmailFrequency('weekly')}
                      className="accent-primary w-4 h-4"
                    />
                    Weekly Roundup
                  </label>
                </div>
              )}
            </div>

            {/* WhatsApp Alerts */}
            <div className="flex items-center justify-between gap-4 py-3 border-b border-gray-100 dark:border-gray-800">
              <div>
                <p className="font-bold text-sm text-gray-900 dark:text-white">WhatsApp Alerts</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Instant deal pings on WhatsApp.</p>
              </div>
              <Toggle on={whatsappAlerts} onChange={setWhatsappAlerts} label="WhatsApp Alerts" />
            </div>

            {/* Telegram Channel */}
            <div className="flex items-center justify-between gap-4 py-3 border-b border-gray-100 dark:border-gray-800">
              <div>
                <p className="font-bold text-sm text-gray-900 dark:text-white">Telegram Channel</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Follow our channel for real-time drops.{' '}
                  <span
                    className="font-bold text-gray-400 dark:text-gray-600 cursor-not-allowed"
                    title="Coming soon"
                  >
                    Join Channel
                  </span>
                </p>
              </div>
              <Toggle on={telegramAlerts} onChange={setTelegramAlerts} label="Telegram Channel" />
            </div>

            {/* SMS Flash Deals */}
            <div className="flex items-center justify-between gap-4 py-3">
              <div>
                <p className="font-bold text-sm text-gray-900 dark:text-white">SMS Flash Deals</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Text alerts for limited-time flash sales.</p>
              </div>
              <Toggle on={smsAlerts} onChange={setSmsAlerts} label="SMS Flash Deals" />
            </div>
          </div>
        </div>
      </div>

      {/* Footer note + Delete Account */}
      <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-5 md:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 overflow-hidden">
        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
          Member since <span className="font-bold text-gray-700 dark:text-gray-300">March 14, 2023</span>
        </p>

        {!showDeleteConfirm ? (
          <button
            type="button"
            onClick={() => setShowDeleteConfirm(true)}
            className="text-sm font-bold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors inline-flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span className="material-symbols-outlined text-[16px] leading-none">delete_forever</span>
            Delete Account
          </button>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 rounded-xl px-4 py-3">
            <p className="text-sm font-bold text-red-700 dark:text-red-400">
              Are you sure? This cannot be undone.
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-1.5 rounded-lg text-sm font-bold bg-white dark:bg-card-dark border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-1.5 rounded-lg text-sm font-bold bg-red-600 text-white hover:bg-red-700 transition-colors"
              >
                Confirm
              </button>
            </div>
          </div>
        )}
      </div>
    </AccountLayout>
  );
}
