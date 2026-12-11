'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { Sun, Moon, Globe, ChevronDown, Check, Menu, User } from 'lucide-react';
import MegaMenu from './MegaMenu';
import MobileMenu from './MobileMenu';
import StoresDropdown from './StoresDropdown';
import SubmitCouponModal from '@/shared/components/modals/SubmitCouponModal';
import LoginModal from '@/shared/components/modals/LoginModal';
import { useAuth } from '@/shared/context/AuthContext';
import { SUPPORTED_COUNTRIES, mapApiCountry, registerDynamicCountries } from '@/shared/data/countries';
import { Country } from '@/shared/types';
import { localeHref } from '@/shared/lib/locale';
import { getCountryId } from '@/shared/lib/countryId';

interface HeaderProps {
  country: string;
  countries?: Country[];
}

export default function Header({ country, countries: initialCountries }: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [countries, setCountries] = useState<Country[]>(
    initialCountries && initialCountries.length > 0 ? initialCountries : SUPPORTED_COUNTRIES
  );

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [storesDropdownOpen, setStoresDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [submitCouponOpen, setSubmitCouponOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const { user, stats, logout } = useAuth();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDark, setIsDark] = useState(false);
  const searchContainerRef = useRef<HTMLFormElement>(null);

  // Dropdown states & refs
  const [locationOpen, setLocationOpen] = useState(false);
  const locationDropdownRef = useRef<HTMLDivElement>(null);
  const locationTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [mobileLocationOpen, setMobileLocationOpen] = useState(false);
  const mobileLocationDropdownRef = useRef<HTMLDivElement>(null);

  const notifDropdownRef = useRef<HTMLDivElement>(null);
  const notifTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const storesTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const megaMenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Synchronize search query with URL if on the search page or upon custom search update
  useEffect(() => {
    if (typeof window !== 'undefined' && pathname.includes('/search')) {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('q') || '';
      setSearchQuery(q);
    }
    const handleCustomUpdate = (e: any) => {
      if (typeof e.detail === 'string') {
        setSearchQuery(e.detail);
      }
    };
    window.addEventListener('dq-search-update', handleCustomUpdate);
    return () => window.removeEventListener('dq-search-update', handleCustomUpdate);
  }, [pathname]);

  // Close menus on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Stores hover handlers (250ms grace period)
  const handleStoresEnter = () => {
    if (storesTimeoutRef.current) {
      clearTimeout(storesTimeoutRef.current);
      storesTimeoutRef.current = null;
    }
    setStoresDropdownOpen(true);
  };
  const handleStoresLeave = () => {
    if (storesTimeoutRef.current) clearTimeout(storesTimeoutRef.current);
    storesTimeoutRef.current = setTimeout(() => {
      setStoresDropdownOpen(false);
    }, 250);
  };

  // MegaMenu hover handlers (250ms grace period)
  const handleMegaMenuEnter = () => {
    if (megaMenuTimeoutRef.current) {
      clearTimeout(megaMenuTimeoutRef.current);
      megaMenuTimeoutRef.current = null;
    }
    setMegaMenuOpen(true);
  };
  const handleMegaMenuLeave = () => {
    if (megaMenuTimeoutRef.current) clearTimeout(megaMenuTimeoutRef.current);
    megaMenuTimeoutRef.current = setTimeout(() => {
      setMegaMenuOpen(false);
    }, 250);
  };

  // Notifications hover handlers (250ms grace period)
  const handleNotifEnter = () => {
    if (notifTimeoutRef.current) {
      clearTimeout(notifTimeoutRef.current);
      notifTimeoutRef.current = null;
    }
    setNotifOpen(true);
  };
  const handleNotifLeave = () => {
    if (notifTimeoutRef.current) clearTimeout(notifTimeoutRef.current);
    notifTimeoutRef.current = setTimeout(() => {
      setNotifOpen(false);
    }, 250);
  };

  // Location hover handlers (250ms grace period)
  const handleLocationEnter = () => {
    if (locationTimeoutRef.current) {
      clearTimeout(locationTimeoutRef.current);
      locationTimeoutRef.current = null;
    }
    setLocationOpen(true);
  };
  const handleLocationLeave = () => {
    if (locationTimeoutRef.current) clearTimeout(locationTimeoutRef.current);
    locationTimeoutRef.current = setTimeout(() => {
      setLocationOpen(false);
    }, 250);
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      setIsDark(document.documentElement.classList.contains('dark'));
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (locationDropdownRef.current && !locationDropdownRef.current.contains(event.target as Node)) {
        setLocationOpen(false);
      }
      if (mobileLocationDropdownRef.current && !mobileLocationDropdownRef.current.contains(event.target as Node)) {
        setMobileLocationOpen(false);
      }
      if (notifDropdownRef.current && !notifDropdownRef.current.contains(event.target as Node)) {
        setNotifOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setLocationOpen(false);
    setMobileLocationOpen(false);
    setStoresDropdownOpen(false);
    setMegaMenuOpen(false);
    setNotifOpen(false);
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (storesTimeoutRef.current) clearTimeout(storesTimeoutRef.current);
      if (megaMenuTimeoutRef.current) clearTimeout(megaMenuTimeoutRef.current);
      if (notifTimeoutRef.current) clearTimeout(notifTimeoutRef.current);
      if (locationTimeoutRef.current) clearTimeout(locationTimeoutRef.current);
    };
  }, []);

  const toggleTheme = () => {
    if (typeof document !== 'undefined') {
      const nextDark = document.documentElement.classList.toggle('dark');
      setIsDark(nextDark);
      window.localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    }
  };

  useEffect(() => {
    if (initialCountries && initialCountries.length > 0) {
      registerDynamicCountries(initialCountries);
      setCountries(initialCountries);
    }
  }, [initialCountries]);

  // Fetch dynamic countries list from backend /countries endpoint if not provided by SSR layout
  useEffect(() => {
    if (initialCountries && initialCountries.length > 0) return;
    let isMounted = true;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
    fetch(`${apiBase}/countries`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!isMounted || !data) return;
        const rawList = Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : [];
        const active = rawList.filter((c: any) => !c?.status || c.status === 'active');
        if (active.length > 0) {
          const mapped: Country[] = active.map(mapApiCountry);
          registerDynamicCountries(mapped);
          setCountries(mapped);
        }
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, [initialCountries]);

  const homeHref = localeHref(country, '/');
  const currentCountry = countries.find((c) => c.code.toLowerCase() === (country || '').toLowerCase()) || countries[0] || SUPPORTED_COUNTRIES[0];

  const scrollToSection = (sectionId: string) => {
    if (pathname !== homeHref) {
      router.push(`${homeHref}${sectionId}`);
      return;
    }
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      element.classList.add('ring-4', 'ring-amber-400', 'transition-all', 'duration-500');
      setTimeout(() => {
        element.classList.remove('ring-4', 'ring-amber-400');
      }, 1500);
    }
  };

  const handleHomeClick = (e: React.MouseEvent) => {
    if (pathname === homeHref) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = searchQuery.trim();
    const targetUrl = clean
      ? localeHref(country, `/search?q=${encodeURIComponent(clean)}`)
      : localeHref(country, '/search');
    router.push(targetUrl);
    setMobileSearchOpen(false);
  };

  const handleCountryChange = (nextCountry: string) => {
    if (nextCountry === country) return;
    const rest = pathname.replace(new RegExp(`^/${country}`), '') || '/';
    router.push(`/${nextCountry}${rest === '/' ? '' : rest}`);
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-primary shadow-lg">
        {/* ═══ MOBILE HEADER ═══ */}
        <div className="page-container flex lg:hidden items-center justify-between py-2 sm:py-2.5 border-b border-white/20 gap-2">
          <Link href={homeHref} onClick={handleHomeClick} className="flex items-center shrink-0">
            <span className="font-display font-black text-xl tracking-tight text-white">
              DealQuest!
            </span>
          </Link>

          {/* Mobile Actions Cluster */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Mobile Location Dropdown with Currency */}
            <div className="relative shrink-0" ref={mobileLocationDropdownRef}>
              <button
                type="button"
                onClick={() => setMobileLocationOpen(!mobileLocationOpen)}
                className="h-9 px-2.5 sm:px-3 rounded-xl bg-white/15 border border-white/25 text-white flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs font-bold shadow-xs hover:bg-white/25 active:scale-95 transition-all cursor-pointer shrink-0"
                title={`Country: ${currentCountry.name}, ${currentCountry.currencySymbol}`}
                aria-label={`Select country (Current: ${currentCountry.name})`}
                aria-expanded={mobileLocationOpen}
              >
                <Globe className="w-3.5 h-3.5 shrink-0" />
                <span>{currentCountry.name}</span>
                <span className="text-white/40">|</span>
                <span>{currentCountry.currencySymbol}</span>
                <ChevronDown
                  className={`w-3 h-3 text-white/80 transition-transform duration-200 shrink-0 ${
                    mobileLocationOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobileLocationOpen && (
                <div className="absolute top-full right-0 mt-2 w-52 max-h-80 overflow-y-auto bg-white dark:bg-card-dark rounded-xl border border-gray-100 dark:border-gray-700/80 shadow-2xl p-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                  {countries.map((c) => {
                    const isSelected = c.code.toLowerCase() === (country || '').toLowerCase();
                    return (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => {
                          handleCountryChange(c.code);
                          setMobileLocationOpen(false);
                        }}
                        className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-colors cursor-pointer text-left hover:bg-gray-50 dark:hover:bg-gray-800/80"
                      >
                        <span
                          className={`font-medium ${
                            isSelected
                              ? 'text-gray-900 dark:text-white font-semibold'
                              : 'text-gray-700 dark:text-gray-300'
                          }`}
                        >
                          {c.name}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 w-4 text-center">
                            {c.currencySymbol}
                          </span>
                          {isSelected ? (
                            <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 stroke-[2.5]" />
                          ) : (
                            <span className="w-4 h-4 shrink-0" aria-hidden="true" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Mobile Search Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              className="w-9 h-9 rounded-xl bg-white/15 border border-white/25 text-white flex items-center justify-center cursor-pointer shadow-xs hover:bg-white/25 active:scale-95 transition-all shrink-0"
              aria-label="Search"
            >
              <span className="material-symbols-outlined text-[17px] leading-none">search</span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="w-9 h-9 rounded-xl bg-white/20 hover:bg-white/30 border border-white/30 text-white flex items-center justify-center cursor-pointer shadow-xs active:scale-95 transition-all shrink-0"
              aria-label="Open Navigation Menu"
              title="Menu"
            >
              <Menu className="w-5 h-5 text-white stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {mobileSearchOpen && (
          <form onSubmit={handleSearch} className="p-2 bg-white dark:bg-card-dark border-b border-gray-200 dark:border-gray-800">
            <div className="relative h-10">
              <input
                type="text"
                placeholder="Search categories, stores, offers..."
                value={searchQuery}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchQuery(val);
                  const targetPath = val.trim()
                    ? localeHref(country, `/search?q=${encodeURIComponent(val.trim())}`)
                    : localeHref(country, '/search');
                  if (!pathname.includes('/search')) {
                    router.push(targetPath);
                  } else {
                    router.replace(targetPath);
                  }
                }}
                className="w-full h-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl pl-4 pr-16 font-body font-bold text-sm text-gray-900 dark:text-white outline-none shadow-xs focus:border-primary"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 px-4 bg-primary text-white font-display font-extrabold text-sm rounded-lg flex items-center justify-center cursor-pointer hover:bg-blue-700 transition-colors"
              >
                GO
              </button>
            </div>
          </form>
        )}

        {/* ═══ DESKTOP HEADER ROW ═══ */}
        <div className="page-container hidden lg:flex items-center justify-between py-2.5 bg-white dark:bg-card-dark border-b border-gray-100/80 dark:border-gray-800 gap-3">
          <Link href={homeHref} onClick={handleHomeClick} className="flex items-center group shrink-0">
            <span className="text-primary font-display font-black text-2xl tracking-tight hover:opacity-90 transition-opacity">
              DealQuest!
            </span>
          </Link>

          <form
            ref={searchContainerRef}
            onSubmit={handleSearch}
            className="flex items-center flex-grow max-w-xl mx-4 xl:mx-8 relative min-w-0"
          >
            <input
              className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-semibold bg-gray-50 dark:bg-gray-800 transition-all outline-none focus:border-primary focus:bg-white dark:focus:bg-gray-800 focus:ring-2 focus:ring-primary/10 placeholder:text-gray-400 placeholder:font-medium text-gray-800 dark:text-white"
              placeholder="Search stores, deals, coupons..."
              type="text"
              value={searchQuery}
              onChange={(e) => {
                const val = e.target.value;
                setSearchQuery(val);
                const targetPath = val.trim()
                  ? localeHref(country, `/search?q=${encodeURIComponent(val.trim())}`)
                  : localeHref(country, '/search');
                if (!pathname.includes('/search')) {
                  router.push(targetPath);
                } else {
                  router.replace(targetPath);
                }
              }}
            />
            <button
              type="submit"
              className="absolute right-3.5 text-gray-400 hover:text-primary transition-colors cursor-pointer flex items-center justify-center"
              aria-label="Submit search"
            >
              <span className="material-symbols-outlined text-[18px] leading-none">search</span>
            </button>
          </form>

          <div className="flex items-center gap-2 xl:gap-3 shrink-0">
            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              className="w-10 h-10 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:bg-white dark:hover:bg-gray-700 hover:border-primary/50 transition-all flex items-center justify-center shadow-xs cursor-pointer text-gray-600 dark:text-gray-300"
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle Light/Dark Theme"
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-amber-400" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              )}
            </button>

            {/* Expanded Location Dropdown with Currency */}
            <div
              className="relative shrink-0"
              ref={locationDropdownRef}
              onMouseEnter={handleLocationEnter}
              onMouseLeave={handleLocationLeave}
            >
              <button
                type="button"
                onClick={() => setLocationOpen(!locationOpen)}
                className={`h-10 px-3.5 rounded-xl border bg-gray-50/80 dark:bg-gray-800 transition-all flex items-center gap-2 cursor-pointer shadow-xs select-none ${
                  locationOpen
                    ? 'bg-white dark:bg-gray-700 border-primary/50 ring-2 ring-primary/20'
                    : 'border-gray-200 dark:border-gray-700 hover:bg-white dark:hover:bg-gray-700/80 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
                aria-expanded={locationOpen}
                aria-label={`Select country and currency (Current: ${currentCountry.name}, ${currentCountry.currencySymbol})`}
              >
                <Globe className="w-4 h-4 text-gray-500 dark:text-gray-400 stroke-[1.8] shrink-0" />
                <span className="text-sm font-semibold text-gray-800 dark:text-gray-200 leading-none">
                  {currentCountry.name}
                </span>
                <span className="w-px h-3.5 bg-gray-200 dark:bg-gray-700 mx-0.5 shrink-0" aria-hidden="true" />
                <span className="text-sm font-semibold text-gray-800 dark:text-gray-200 leading-none">
                  {currentCountry.currencySymbol}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-gray-500 dark:text-gray-400 transition-transform duration-200 shrink-0 ${
                    locationOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {locationOpen && (
                <div
                  onMouseEnter={handleLocationEnter}
                  onMouseLeave={handleLocationLeave}
                  className="absolute top-full right-0 mt-2 w-52 max-h-80 overflow-y-auto bg-white dark:bg-card-dark rounded-xl border border-gray-100 dark:border-gray-700/80 shadow-xl shadow-gray-200/50 dark:shadow-black/60 p-1.5 z-50 animate-in fade-in zoom-in-95 duration-150 before:absolute before:-top-3 before:inset-x-0 before:h-3 before:content-['']"
                >
                  {countries.map((c) => {
                    const isSelected = c.code.toLowerCase() === (country || '').toLowerCase();
                    return (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => {
                          handleCountryChange(c.code);
                          setLocationOpen(false);
                        }}
                        className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-colors cursor-pointer text-left hover:bg-gray-50 dark:hover:bg-gray-800/80"
                      >
                        <span
                          className={`font-medium ${
                            isSelected
                              ? 'text-gray-900 dark:text-white font-semibold'
                              : 'text-gray-700 dark:text-gray-300'
                          }`}
                        >
                          {c.name}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 w-4 text-center">
                            {c.currencySymbol}
                          </span>
                          {isSelected ? (
                            <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 stroke-[2.5]" />
                          ) : (
                            <span className="w-4 h-4 shrink-0" aria-hidden="true" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Notifications */}
            <div
              ref={notifDropdownRef}
              className="dropdown relative hidden lg:block shrink-0"
              onMouseEnter={handleNotifEnter}
              onMouseLeave={handleNotifLeave}
            >
              <button
                type="button"
                onClick={() => setNotifOpen(!notifOpen)}
                className={`relative w-10 h-10 border rounded-xl flex items-center justify-center transition-all cursor-pointer shadow-xs ${
                  notifOpen
                    ? 'bg-white dark:bg-gray-700 border-primary/50 ring-2 ring-primary/20'
                    : 'bg-gray-50 dark:bg-gray-800 hover:bg-white dark:hover:bg-gray-700 border-gray-200 dark:border-gray-700 hover:border-primary/50'
                }`}
                aria-label="Notifications"
                title="Notifications"
                aria-expanded={notifOpen}
              >
                <span className="material-symbols-outlined text-gray-600 dark:text-gray-300 text-[18px] leading-none">
                  notifications
                </span>
              </button>

              <div
                onMouseEnter={handleNotifEnter}
                onMouseLeave={handleNotifLeave}
                className={`dropdown-menu absolute top-full right-0 mt-3 w-[min(24rem,calc(100vw-2rem))] bg-white dark:bg-card-dark rounded-xl border border-gray-100 dark:border-gray-700 mega-menu-panel z-50 shadow-2xl transition-all duration-200 before:absolute before:-top-4 before:inset-x-0 before:h-4 before:content-[''] ${
                  notifOpen
                    ? 'opacity-100 visible pointer-events-auto translate-y-0'
                    : 'opacity-0 invisible pointer-events-none -translate-y-1'
                }`}
              >
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-display font-bold text-gray-900 dark:text-white text-base">Notifications</h3>
                    <span className="bg-primary/10 text-primary text-[11px] font-bold px-2 py-0.5 rounded-md">
                      Recent
                    </span>
                  </div>
                  <div className="space-y-1.5 max-h-80 overflow-y-auto">
                    <div
                      onClick={() => {
                        scrollToSection('#todays-deals');
                        setNotifOpen(false);
                      }}
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border border-transparent hover:border-gray-100 dark:hover:border-gray-700 cursor-pointer"
                    >
                      <div className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-primary text-[17px] leading-none">bolt</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-gray-800 dark:text-white leading-tight">
                          ⚡ Flash Sale: 50% off Boat Earbuds!
                        </p>
                        <p className="text-xs text-gray-400 font-semibold mt-0.5">
                          Electronics · Use code <span className="text-primary font-bold">TECH1</span> · 2m ago
                        </p>
                      </div>
                      <span className="w-2 h-2 bg-red-500 rounded-full mt-1.5 shrink-0"></span>
                    </div>

                    <div
                      onClick={() => {
                        scrollToSection('#sales');
                        setNotifOpen(false);
                      }}
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border border-transparent hover:border-gray-100 dark:hover:border-gray-700 cursor-pointer"
                    >
                      <div className="w-9 h-9 bg-amber-100 rounded-xl flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-amber-600 text-[17px] leading-none">checkroom</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-gray-800 dark:text-white leading-tight">
                          Myntra End of Reason Sale is LIVE
                        </p>
                        <p className="text-xs text-gray-400 font-semibold mt-0.5">
                          Fashion · Up to 80% off · 15m ago
                        </p>
                      </div>
                      <span className="w-2 h-2 bg-red-500 rounded-full mt-1.5 shrink-0"></span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      scrollToSection('#todays-deals');
                      setNotifOpen(false);
                    }}
                    className="w-full mt-3 py-2.5 bg-primary text-white font-bold text-sm rounded-xl hover:bg-blue-700 transition-colors cursor-pointer"
                  >
                    View All Notifications
                  </button>
                </div>
              </div>
            </div>

            {/* User Profile / Login CTA */}
            {user ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  className="flex items-center gap-2.5 bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/60 border border-blue-200 dark:border-blue-800/80 text-primary dark:text-blue-400 font-bold text-sm px-3 py-1.5 rounded-xl transition-all cursor-pointer shadow-xs"
                >
                  <div className="w-7 h-7 rounded-lg bg-primary text-white flex items-center justify-center font-black text-xs shrink-0 overflow-hidden">
                    {user.avatar_url ? (
                      <img src={user.avatar_url} alt={user.first_name} className="w-full h-full object-cover" />
                    ) : (
                      user.first_name ? user.first_name[0].toUpperCase() : 'U'
                    )}
                  </div>
                  <div className="hidden sm:block text-left">
                    <span className="block text-xs font-black text-gray-900 dark:text-white leading-tight">
                      {user.first_name || user.username}
                    </span>
                    <span className="block text-[10px] font-bold text-blue-600 dark:text-blue-400 leading-none">
                      {stats.total_clicks} Clicks
                    </span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-card-dark rounded-xl shadow-xl border border-gray-100 dark:border-white/10 p-3 z-50 animate-in fade-in zoom-in-95 duration-150">
                    <div className="pb-3 border-b border-gray-100 dark:border-gray-800 px-2">
                      <p className="font-display font-black text-sm text-gray-900 dark:text-white">
                        {user.first_name} {user.last_name}
                      </p>
                      <p className="text-[11px] text-gray-500 font-medium truncate">{user.email}</p>
                    </div>

                    {/* Real-time Usage Badges */}
                    <div className="grid grid-cols-3 gap-1.5 py-2.5 my-1 bg-gray-50 dark:bg-gray-800/50 rounded-xl px-2 text-center">
                      <div>
                        <span className="block font-black text-primary text-sm leading-tight">{stats.total_coupons_used}</span>
                        <span className="text-[9px] font-bold text-gray-500 uppercase">Coupons</span>
                      </div>
                      <div>
                        <span className="block font-black text-emerald-600 text-sm leading-tight">{stats.total_offers_used}</span>
                        <span className="text-[9px] font-bold text-gray-500 uppercase">Offers</span>
                      </div>
                      <div>
                        <span className="block font-black text-purple-600 text-sm leading-tight">{stats.total_clicks}</span>
                        <span className="text-[9px] font-bold text-gray-500 uppercase">Clicks</span>
                      </div>
                    </div>

                    <div className="space-y-1 pt-1">
                      <Link
                        href={localeHref(country, '/account')}
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors"
                      >
                        <span className="material-symbols-outlined text-base text-primary">dashboard</span>
                        <span>My Account Overview</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          logout();
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition-colors cursor-pointer text-left"
                      >
                        <span className="material-symbols-outlined text-base">logout</span>
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setLoginOpen(true)}
                className="group flex items-center gap-2 bg-white dark:bg-card-dark text-gray-800 dark:text-white border border-gray-200 dark:border-white/20 hover:border-primary font-bold text-xs sm:text-sm px-3.5 xl:px-4 py-2 rounded-xl shadow-xs hover:shadow-md transition-all cursor-pointer"
                title="Login"
              >
                <User className="w-4 h-4 text-primary fill-primary shrink-0 transition-transform group-hover:scale-110" />
                <span>Login</span>
              </button>
            )}
          </div>
        </div>

        {/* ═══ DESKTOP NAV BAR (BLUE) ═══ */}
        <div className="hidden lg:block">
          <nav className="page-container w-full bg-primary py-1.5 flex items-center justify-between border-t border-white/10">
            <div className="flex items-center gap-0.5">
              <Link
                href={homeHref}
                onClick={handleHomeClick}
                className="nav-animated-link text-white/90 font-bold text-sm flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-[17px] leading-none">home</span>
                Home
              </Link>

              <div className="w-px h-5 bg-white/20 mx-1 shrink-0"></div>

              {/* Stores Dropdown */}
              <div
                className="dropdown relative shrink-0"
                onMouseEnter={handleStoresEnter}
                onMouseLeave={handleStoresLeave}
              >
                <Link
                  href={localeHref(country, '/stores')}
                  className={`nav-animated-link text-white/90 font-bold text-sm flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer ${
                    storesDropdownOpen ? 'bg-white/15' : ''
                  }`}
                >
                  <span className="material-symbols-outlined text-[17px] leading-none">storefront</span>
                  Stores
                  <span className={`material-symbols-outlined text-sm leading-none transition-transform duration-200 ${storesDropdownOpen ? 'rotate-180' : ''}`}>
                    expand_more
                  </span>
                </Link>
                {storesDropdownOpen && (
                  <StoresDropdown
                    country={country}
                    onClose={() => setStoresDropdownOpen(false)}
                    onMouseEnter={handleStoresEnter}
                    onMouseLeave={handleStoresLeave}
                  />
                )}
              </div>

              <div className="w-px h-5 bg-white/20 mx-1 shrink-0"></div>

              {/* Categories with MegaMenu */}
              <div
                className="dropdown relative shrink-0"
                onMouseEnter={handleMegaMenuEnter}
                onMouseLeave={handleMegaMenuLeave}
              >
                <Link
                  href={localeHref(country, '/categories')}
                  className="nav-dropdown-btn nav-animated-link text-white font-bold text-sm flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[17px] leading-none">category</span>
                  Categories
                  <span className={`material-symbols-outlined text-sm leading-none transition-transform duration-200 ${megaMenuOpen ? 'rotate-180' : ''}`}>
                    expand_more
                  </span>
                </Link>
                {megaMenuOpen && (
                  <MegaMenu
                    country={country}
                    onMouseEnter={handleMegaMenuEnter}
                    onMouseLeave={handleMegaMenuLeave}
                  />
                )}
              </div>

              <div className="w-px h-5 bg-white/20 mx-1 shrink-0"></div>

              <Link
                href={localeHref(country, '/banks')}
                className="nav-animated-link text-white/90 font-bold text-sm flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-[17px] leading-none">account_balance</span>
                Banks
              </Link>

              <div className="w-px h-5 bg-white/20 mx-1 shrink-0"></div>

              <Link
                href={localeHref(country, '/cities')}
                className="nav-animated-link text-white/90 font-bold text-sm flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-[17px] leading-none">location_city</span>
                Cities
              </Link>

              <div className="w-px h-5 bg-white/20 mx-1 shrink-0"></div>

              <Link
                href={localeHref(country, '/festivals')}
                className="nav-animated-link text-white/90 font-bold text-sm flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-[17px] leading-none">celebration</span>
                Festivals
                <span className="inline-flex items-center bg-[#fef3c7] text-[#92400e] text-[10px] font-black px-1.5 py-0.5 leading-none rounded-md border border-[#fde68a] uppercase tracking-wider">
                  NEW
                </span>
              </Link>
            </div>

            {/* Right CTA Buttons */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSubmitCouponOpen(true)}
                className="hidden xl:flex items-center gap-1.5 px-4 py-2 rounded-xl text-white/90 text-sm font-bold hover:bg-white/15 hover:text-white transition-all nav-animated-link cursor-pointer hover:scale-105 active:scale-95"
              >
                <span className="material-symbols-outlined text-amber-300 text-[15px] leading-none">add_circle</span>
                Submit Coupon
              </button>
              <div className="hidden xl:block w-px h-5 bg-white/20"></div>
              <button
                type="button"
                onClick={() => scrollToSection('#todays-deals')}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold bg-amber-400 text-gray-900 hover:bg-amber-300 transition-all shadow-md hover:shadow-amber-400/40 cursor-pointer hover:scale-105 active:scale-95"
              >
                <span className="material-symbols-outlined text-[15px] leading-none">bolt</span>
                Today&apos;s Deals
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileMenu
        country={country}
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenSubmitCoupon={() => setSubmitCouponOpen(true)}
        onOpenLogin={() => setLoginOpen(true)}
        onScrollToSection={scrollToSection}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      {/* Modals */}
      <SubmitCouponModal isOpen={submitCouponOpen} onClose={() => setSubmitCouponOpen(false)} />
      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} country={country} />
    </>
  );
}
