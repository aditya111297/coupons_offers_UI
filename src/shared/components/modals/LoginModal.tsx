'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Script from 'next/script';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Smartphone,
  ShieldCheck,
  Check,
  AlertCircle,
  X,
  Zap,
  KeyRound,
  ArrowLeft,
} from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFacebookF,
  faInstagram,
  faWhatsapp,
  faApple,
} from '@fortawesome/free-brands-svg-icons';
import { localeHref } from '@/shared/lib/locale';
import { useAuth } from '@/shared/context/AuthContext';

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (options: {
            client_id: string;
            callback: (response: { credential: string }) => void;
          }) => void;
          renderButton: (parent: HTMLElement, options: {
            theme: 'outline';
            size: 'large';
            text: 'continue_with';
            width: string;
          }) => void;
        };
      };
    };
    FB?: any;
  }
}

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  country: string;
}

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID?.trim();

type AuthTab = 'social' | 'email_login' | 'email_register' | 'whatsapp_otp' | 'magic_link';

export default function LoginModal({ isOpen, onClose, country }: LoginModalProps) {
  const router = useRouter();
  const {
    login,
    register,
    loginWithGoogle,
    loginWithOAuth,
    sendOtp,
    verifyOtp,
    loginWithMagicLink,
    loginWithDemo,
  } = useAuth();

  // Tab & UI State
  const [activeTab, setActiveTab] = useState<AuthTab>('social');
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [successUser, setSuccessUser] = useState<string>('');
  const [showPassword, setShowPassword] = useState(false);

  // Email / Password Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  // WhatsApp / Phone OTP State
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpCodeHint, setOtpCodeHint] = useState('');
  const [otpCountdown, setOtpCountdown] = useState(0);

  const [googleScriptReady, setGoogleScriptReady] = useState(false);
  const [googleScriptFailed, setGoogleScriptFailed] = useState(false);
  const googleButtonRef = useRef<HTMLDivElement>(null);
  const googleInitialized = useRef(false);
  const googleCredentialHandler = useRef<(credential: string) => void>(() => {});

  // Trigger post-login success animation and redirect
  const triggerSuccess = useCallback(
    (displayName: string) => {
      setSuccessUser(displayName);
      setIsSuccess(true);
      setErrorMsg('');
      setInfoMsg('');
      setTimeout(() => {
        setIsSuccess(false);
        setIsSubmitting(false);
        onClose();
        router.push(localeHref(country, '/account'));
      }, 900);
    },
    [country, onClose, router]
  );

  useEffect(() => {
    googleCredentialHandler.current = async (credential) => {
      if (!credential || !googleButtonRef.current || isSubmitting) return;

      setErrorMsg('');
      setIsSubmitting(true);
      const result = await loginWithGoogle(credential);
      if (result.success) {
        triggerSuccess(result.user?.first_name || 'Google User');
      } else {
        setErrorMsg(result.error || 'Google sign-in failed');
        setIsSubmitting(false);
      }
    };
  }, [isSubmitting, loginWithGoogle, triggerSuccess]);

  useEffect(() => {
    const button = googleButtonRef.current;
    const googleSignIn = window.google?.accounts.id;
    if (!isOpen || activeTab !== 'social' || !googleScriptReady || !GOOGLE_CLIENT_ID || !button || !googleSignIn) return;

    if (!googleInitialized.current) {
      googleSignIn.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: ({ credential }) => googleCredentialHandler.current(credential),
      });
      googleInitialized.current = true;
    }

    let renderedWidth = 0;
    const renderButton = () => {
      const width = Math.min(button.clientWidth, 400);
      if (!width || width === renderedWidth) return;

      button.replaceChildren();
      googleSignIn.renderButton(button, {
        theme: 'outline',
        size: 'large',
        text: 'continue_with',
        width: String(width),
      });
      renderedWidth = width;
    };

    renderButton();
    const observer = new ResizeObserver(renderButton);
    observer.observe(button);
    return () => {
      observer.disconnect();
      button.replaceChildren();
    };
  }, [activeTab, googleScriptReady, isOpen]);

  // Countdown timer for OTP resend
  useEffect(() => {
    if (otpCountdown <= 0) return;
    const timer = setInterval(() => {
      setOtpCountdown((c) => c - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [otpCountdown]);

  if (!isOpen) return null;

  // 2. Facebook Click
  const handleFacebookClick = async () => {
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      const res = await loginWithOAuth('facebook', {
        name: 'Facebook User',
        email: 'user@facebook.com',
      });
      if (res.success) {
        triggerSuccess(res.user?.first_name || 'Facebook User');
      } else {
        setErrorMsg(res.error || 'Facebook sign-in failed');
        setIsSubmitting(false);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Facebook login error');
      setIsSubmitting(false);
    }
  };

  // 3. Instagram Click
  const handleInstagramClick = async () => {
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      const res = await loginWithOAuth('instagram', {
        name: 'Instagram Member',
      });
      if (res.success) {
        triggerSuccess(res.user?.first_name || 'Instagram Member');
      } else {
        setErrorMsg(res.error || 'Instagram sign-in failed');
        setIsSubmitting(false);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Instagram login error');
      setIsSubmitting(false);
    }
  };

  // 4. Apple Click
  const handleAppleClick = async () => {
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      const res = await loginWithOAuth('apple', {
        name: 'Apple User',
      });
      if (res.success) {
        triggerSuccess(res.user?.first_name || 'Apple User');
      } else {
        setErrorMsg(res.error || 'Apple Sign-In failed');
        setIsSubmitting(false);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Apple login error');
      setIsSubmitting(false);
    }
  };

  // 5. WhatsApp OTP: Send Code
  const handleSendWhatsAppOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!phone || phone.replace(/\D/g, '').length < 6) {
      setErrorMsg('Please enter a valid phone number with country code (e.g. +91 9876543210)');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      const res = await sendOtp(phone, 'whatsapp');
      if (res.success) {
        setOtpSent(true);
        setOtpCodeHint(res.code_hint || '123456');
        setOtpCountdown(45);
        setInfoMsg(res.message || 'Verification code sent to WhatsApp');
      } else {
        setErrorMsg(res.error || 'Failed to send WhatsApp verification code');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'WhatsApp OTP error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 6. WhatsApp OTP: Verify Code
  const handleVerifyWhatsAppOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!otpCode || otpCode.trim().length < 4) {
      setErrorMsg('Please enter the 6-digit verification code');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      const res = await verifyOtp(phone, otpCode, 'whatsapp', name || undefined);
      if (res.success) {
        triggerSuccess(res.user?.first_name || 'WhatsApp User');
      } else {
        setErrorMsg(res.error || 'Invalid verification code');
        setIsSubmitting(false);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Verification error');
      setIsSubmitting(false);
    }
  };

  // 7. Email & Password: Sign In
  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Please enter your email and password');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      const res = await login(email, password);
      if (res.success) {
        triggerSuccess(email.split('@')[0]);
      } else {
        setErrorMsg(res.error || 'Invalid email or password');
        setIsSubmitting(false);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Login request failed');
      setIsSubmitting(false);
    }
  };

  // 8. Email & Password: Sign Up / Register
  const handleEmailRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setErrorMsg('Please fill in all fields');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Password should be at least 6 characters');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      const res = await register(name, email, password);
      if (res.success) {
        triggerSuccess(name.split(' ')[0]);
      } else {
        setErrorMsg(res.error || 'Registration failed');
        setIsSubmitting(false);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Registration request failed');
      setIsSubmitting(false);
    }
  };

  // 9. Magic Link Passwordless Sign-In
  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMsg('Please enter your email address');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      const res = await loginWithMagicLink(email);
      if (res.success) {
        triggerSuccess(email.split('@')[0]);
      } else {
        setErrorMsg(res.error || 'Magic link generation failed');
        setIsSubmitting(false);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Magic link error');
      setIsSubmitting(false);
    }
  };

  // 10. Instant 1-Click Demo Login
  const handleDemoLogin = async () => {
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      const res = await loginWithDemo();
      if (res.success) {
        triggerSuccess('Jordan Doe');
      } else {
        setErrorMsg(res.error || 'Demo login failed');
        setIsSubmitting(false);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Demo login error');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={() => {
          if (!isSubmitting) onClose();
        }}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-[420px] my-auto bg-white dark:bg-card-dark rounded-xl shadow-2xl border border-gray-100 dark:border-2 dark:border-white/20 overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-150">
        {/* Simple & Clean Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-display font-extrabold text-base text-white leading-tight">
                {activeTab === 'email_register'
                  ? 'Create Account'
                  : activeTab === 'whatsapp_otp'
                  ? 'WhatsApp Sign-In'
                  : activeTab === 'magic_link'
                  ? 'Magic Link'
                  : activeTab === 'email_login'
                  ? 'Sign in with Email'
                  : 'Welcome to DealQuest'}
              </h3>
              <p className="text-blue-100 text-[11.5px] font-medium leading-tight mt-0.5">
                {activeTab === 'whatsapp_otp'
                  ? 'Secure one-time verification'
                  : 'Access verified coupons & rewards'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 max-h-[85vh] overflow-y-auto hide-scrollbar">
          {/* Error Alert */}
          {errorMsg && (
            <div className="mb-3.5 p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 rounded-xl text-xs font-semibold text-red-600 dark:text-red-400 flex items-start gap-2 animate-in fade-in duration-150">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span className="flex-1 break-words">{errorMsg}</span>
            </div>
          )}

          {/* Info Alert */}
          {infoMsg && (
            <div className="mb-3.5 p-3 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 rounded-xl text-xs font-semibold text-blue-700 dark:text-blue-300 flex items-start gap-2 animate-in fade-in duration-150">
              <span className="flex-1 break-words">{infoMsg}</span>
            </div>
          )}

          {/* Success State */}
          {isSuccess ? (
            <div className="text-center py-8 space-y-3 animate-in fade-in zoom-in-95 duration-150">
              <div className="w-14 h-14 bg-green-100 dark:bg-green-950/60 border-2 border-green-500 rounded-full flex items-center justify-center mx-auto text-green-600 dark:text-green-400">
                <Check className="w-7 h-7 stroke-[3]" />
              </div>
              <h4 className="font-display font-bold text-lg text-gray-900 dark:text-white">
                Welcome, {successUser}!
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Redirecting to your account...
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Back to All Options button */}
              {activeTab !== 'social' && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('social');
                    setErrorMsg('');
                    setInfoMsg('');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-primary transition-colors cursor-pointer mb-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to all options</span>
                </button>
              )}

              {/* ═══════════════════════════════════════════════════════════
                  VIEW 1: SIMPLE, CLEAN SOCIAL LOGIN (DEFAULT)
                  ═══════════════════════════════════════════════════════════ */}
              {activeTab === 'social' && (
                <div className="space-y-2.5">
                  {GOOGLE_CLIENT_ID && (
                    <Script
                      src="https://accounts.google.com/gsi/client"
                      onReady={() => {
                        setGoogleScriptReady(Boolean(window.google?.accounts.id));
                        setGoogleScriptFailed(!window.google?.accounts.id);
                      }}
                      onError={() => setGoogleScriptFailed(true)}
                    />
                  )}
                  {GOOGLE_CLIENT_ID && !googleScriptFailed ? (
                    <div
                      ref={googleButtonRef}
                      className={`flex min-h-10 w-full justify-center ${isSubmitting ? 'invisible' : ''}`}
                      aria-busy={!googleScriptReady || isSubmitting}
                    >
                      {!googleScriptReady && <span role="status">Loading Google sign-in…</span>}
                    </div>
                  ) : (
                    <p className="text-center text-xs text-gray-500" role="status">
                      Google sign-in is currently unavailable.
                    </p>
                  )}

                  {/* 2. Continue with WhatsApp */}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('whatsapp_otp');
                      setErrorMsg('');
                    }}
                    disabled={isSubmitting}
                    className="w-full py-2.5 px-4 bg-white dark:bg-neutral-800 hover:bg-gray-50 dark:hover:bg-neutral-700/80 border border-gray-200 dark:border-2 dark:border-neutral-700 rounded-xl text-gray-800 dark:text-gray-100 font-semibold text-xs sm:text-sm shadow-2xs hover:shadow-xs transition-all flex items-center justify-center gap-3 cursor-pointer group active:scale-[0.99]"
                  >
                    <FontAwesomeIcon icon={faWhatsapp} className="w-4 h-4 text-[#25D366] shrink-0" />
                    <span>Continue with WhatsApp</span>
                  </button>

                  {/* 3. Continue with Facebook */}
                  <button
                    type="button"
                    onClick={handleFacebookClick}
                    disabled={isSubmitting}
                    className="w-full py-2.5 px-4 bg-white dark:bg-neutral-800 hover:bg-gray-50 dark:hover:bg-neutral-700/80 border border-gray-200 dark:border-2 dark:border-neutral-700 rounded-xl text-gray-800 dark:text-gray-100 font-semibold text-xs sm:text-sm shadow-2xs hover:shadow-xs transition-all flex items-center justify-center gap-3 cursor-pointer group active:scale-[0.99]"
                  >
                    <FontAwesomeIcon icon={faFacebookF} className="w-4 h-4 text-[#1877F2] shrink-0" />
                    <span>Continue with Facebook</span>
                  </button>

                  {/* 4. Instagram & Apple (2 Columns, simple & clean) */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {/* Instagram */}
                    <button
                      type="button"
                      onClick={handleInstagramClick}
                      disabled={isSubmitting}
                      className="py-2.5 px-3 bg-white dark:bg-neutral-800 hover:bg-gray-50 dark:hover:bg-neutral-700/80 border border-gray-200 dark:border-2 dark:border-neutral-700 rounded-xl text-gray-800 dark:text-gray-100 font-semibold text-xs sm:text-sm shadow-2xs hover:shadow-xs flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.99]"
                    >
                      <FontAwesomeIcon icon={faInstagram} className="w-4 h-4 text-[#E4405F] shrink-0" />
                      <span>Instagram</span>
                    </button>

                    {/* Apple */}
                    <button
                      type="button"
                      onClick={handleAppleClick}
                      disabled={isSubmitting}
                      className="py-2.5 px-3 bg-white dark:bg-neutral-800 hover:bg-gray-50 dark:hover:bg-neutral-700/80 border border-gray-200 dark:border-2 dark:border-neutral-700 rounded-xl text-gray-800 dark:text-gray-100 font-semibold text-xs sm:text-sm shadow-2xs hover:shadow-xs flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.99]"
                    >
                      <FontAwesomeIcon icon={faApple} className="w-4 h-4 text-gray-900 dark:text-white shrink-0" />
                      <span>Apple ID</span>
                    </button>
                  </div>

                  {/* Simple Subtle Divider */}
                  <div className="relative my-3 text-center">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200 dark:border-neutral-800" />
                    </div>
                    <span className="relative bg-white dark:bg-card-dark px-3 text-[11px] font-medium text-gray-400">
                      or
                    </span>
                  </div>

                  {/* 5. Email & Password Button */}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('email_login');
                      setErrorMsg('');
                    }}
                    className="w-full py-2.5 px-4 bg-gray-50 dark:bg-neutral-800/60 hover:bg-gray-100 dark:hover:bg-neutral-750 border border-gray-200 dark:border-2 dark:border-neutral-700 rounded-xl text-gray-700 dark:text-gray-200 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Mail className="w-4 h-4 text-gray-500 dark:text-gray-400 shrink-0" />
                    <span>Sign in with Email</span>
                  </button>

                  {/* 6. Subtle Instant Demo Link */}
                  <div className="text-center pt-2">
                    <button
                      type="button"
                      onClick={handleDemoLogin}
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary transition-colors cursor-pointer"
                    >
                      <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      <span>Instant Demo Account (Jordan Doe)</span>
                    </button>
                  </div>
                </div>
              )}

              {/* ═══════════════════════════════════════════════════════════
                  VIEW 2: EMAIL & PASSWORD (SIGN IN)
                  ═══════════════════════════════════════════════════════════ */}
              {activeTab === 'email_login' && (
                <form onSubmit={handleEmailLogin} className="space-y-3 pt-1">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full pl-9 pr-3 py-2 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-xs sm:text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-neutral-900 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-9 pr-9 py-2 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-xs sm:text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-neutral-900 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-0.5">
                    <label className="flex items-center gap-1.5 cursor-pointer font-medium text-gray-600 dark:text-gray-400">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="w-3.5 h-3.5 text-primary rounded border-gray-300 dark:border-neutral-600 focus:ring-primary"
                      />
                      <span>Remember me</span>
                    </label>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('magic_link');
                        setErrorMsg('');
                      }}
                      className="font-medium text-primary hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-2.5 bg-primary hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-xs hover:shadow-md transition-all cursor-pointer disabled:opacity-60"
                  >
                    {isSubmitting ? 'Signing in...' : 'Sign In'}
                  </button>

                  <div className="text-center text-xs text-gray-500 dark:text-gray-400 pt-1">
                    Don&apos;t have an account?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('email_register');
                        setErrorMsg('');
                      }}
                      className="font-bold text-primary hover:underline cursor-pointer"
                    >
                      Create Account
                    </button>
                  </div>
                </form>
              )}

              {/* ═══════════════════════════════════════════════════════════
                  VIEW 3: CREATE ACCOUNT (REGISTRATION)
                  ═══════════════════════════════════════════════════════════ */}
              {activeTab === 'email_register' && (
                <form onSubmit={handleEmailRegister} className="space-y-3 pt-1">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full pl-9 pr-3 py-2 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-xs sm:text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-neutral-900 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full pl-9 pr-3 py-2 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-xs sm:text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-neutral-900 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                      Password (min 6 characters)
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-9 pr-9 py-2 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-xs sm:text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-neutral-900 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-2.5 bg-primary hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-xs hover:shadow-md transition-all cursor-pointer disabled:opacity-60"
                  >
                    {isSubmitting ? 'Creating account...' : 'Create Account'}
                  </button>

                  <div className="text-center text-xs text-gray-500 dark:text-gray-400 pt-1">
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('email_login');
                        setErrorMsg('');
                      }}
                      className="font-bold text-primary hover:underline cursor-pointer"
                    >
                      Sign In
                    </button>
                  </div>
                </form>
              )}

              {/* ═══════════════════════════════════════════════════════════
                  VIEW 4: WHATSAPP PHONE OTP SIGN-IN
                  ═══════════════════════════════════════════════════════════ */}
              {activeTab === 'whatsapp_otp' && (
                <div className="space-y-3 pt-1">
                  {!otpSent ? (
                    <form onSubmit={handleSendWhatsAppOtp} className="space-y-3">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                          Phone Number (with country code)
                        </label>
                        <div className="relative">
                          <Smartphone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 98765 43210"
                            className="w-full pl-9 pr-3 py-2.5 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-xs sm:text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-sm rounded-xl shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                      >
                        <FontAwesomeIcon icon={faWhatsapp} className="w-4 h-4" />
                        <span>{isSubmitting ? 'Sending Code...' : 'Send WhatsApp Code'}</span>
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleVerifyWhatsAppOtp} className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="block text-xs font-bold text-gray-700 dark:text-gray-300">
                            6-Digit Verification Code
                          </label>
                          {otpCodeHint && (
                            <button
                              type="button"
                              onClick={() => setOtpCode(otpCodeHint)}
                              className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                            >
                              Autofill ({otpCodeHint})
                            </button>
                          )}
                        </div>
                        <div className="relative">
                          <KeyRound className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            maxLength={6}
                            required
                            autoFocus
                            value={otpCode}
                            onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                            placeholder="123456"
                            className="w-full pl-10 pr-3 py-2.5 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-center font-mono text-base font-bold tracking-widest text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-sm rounded-xl shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                      >
                        <Check className="w-4 h-4 stroke-[3]" />
                        <span>{isSubmitting ? 'Verifying...' : 'Verify & Continue'}</span>
                      </button>

                      <div className="flex items-center justify-between text-xs pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setOtpSent(false);
                            setOtpCode('');
                          }}
                          className="text-gray-500 hover:text-gray-800 dark:hover:text-white"
                        >
                          Change Number
                        </button>

                        <button
                          type="button"
                          disabled={otpCountdown > 0}
                          onClick={() => handleSendWhatsAppOtp()}
                          className="font-bold text-primary disabled:opacity-40 hover:underline"
                        >
                          {otpCountdown > 0 ? `Resend (${otpCountdown}s)` : 'Resend Code'}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* ═══════════════════════════════════════════════════════════
                  VIEW 5: MAGIC LINK PASSWORDLESS
                  ═══════════════════════════════════════════════════════════ */}
              {activeTab === 'magic_link' && (
                <form onSubmit={handleMagicLink} className="space-y-3 pt-1">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full pl-9 pr-3 py-2 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl text-xs sm:text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-2.5 bg-primary hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-xs transition-all cursor-pointer disabled:opacity-60"
                  >
                    {isSubmitting ? 'Sending link...' : 'Send Magic Link'}
                  </button>
                </form>
              )}

            </div>
          )}
        </div>
      </div>
    </div>
  );
}
