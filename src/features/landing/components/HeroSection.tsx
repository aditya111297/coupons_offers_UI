'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { getCountryId } from '@/shared/lib/countryId';
import { getLandingAll } from '@/features/landing/lib/landingApi';
import { fetchWithRetry } from '@/shared/lib/api';

export interface BrandTheme {
  title: string;
  desc: string;
  image: string;
  discount: string;
  color: string;
  cta: string;
  secondary: string;
}

export interface BlueCardTheme {
  tag: string;
  title: string;
  image: string;
  bg: string;
}

export const HeroSection: React.FC<{ country?: string }> = ({ country = 'in' }) => {
  const [brandThemes, setBrandThemes] = useState<Record<string, BrandTheme>>({});
  const [brands, setBrands] = useState<string[]>([]);
  const [selectedBrand, setSelectedBrand] = useState('');

  const REPEAT_SETS = 5;
  const [virtualIndex, setVirtualIndex] = useState<number>(0);

  const [blueCards, setBlueCards] = useState<Record<string, BlueCardTheme>>({});
  const [blueKeys, setBlueKeys] = useState<string[]>([]);
  const [selectedBlue, setSelectedBlue] = useState('');
  const [loading, setLoading] = useState(true);

  const [isPaused, setIsPaused] = useState(false);
  const [isBluePaused, setIsBluePaused] = useState(false);

  // Fetch dynamic hero slides from backend
  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    async function loadDynamicHero() {
      try {
        const cid = getCountryId(country);
        const allData = await getLandingAll(cid);
        let heroItems = Array.isArray(allData?.hero) ? allData.hero : null;
        let sideCards = Array.isArray(allData?.hero_side_cards) ? allData.hero_side_cards : null;

        if (!heroItems) {
          const res = await fetchWithRetry(
            `/landing-manager/hero?country_id=${cid}&include_inactive=false`,
            { cache: 'no-store' }
          );
          if (res.ok) {
            const json = await res.json();
            heroItems = Array.isArray(json.data) ? json.data : [];
            if (!sideCards || sideCards.length === 0) {
              sideCards = Array.isArray(json.side_cards) ? json.side_cards : [];
            }
          }
        }

        if (!sideCards || sideCards.length === 0) {
          const heroRes = await fetchWithRetry(`/hero?country_id=${cid}`, { cache: 'no-store' });
          if (heroRes.ok) {
            const heroJson = await heroRes.json();
            if (Array.isArray(heroJson.side_cards) && heroJson.side_cards.length > 0) {
              sideCards = heroJson.side_cards;
            }
          }
        }

        if ((!sideCards || sideCards.length === 0) && allData) {
          const sideColors = ['#1e3a8a', '#065f46', '#7c2d12'];
          const dodItems = Array.isArray(allData.deals_of_day) ? allData.deals_of_day : [];
          const insightItems = Array.isArray(allData.trending_insights) ? allData.trending_insights : [];
          const derived = [
            ...dodItems.slice(0, 3).map((d: any, idx: number) => ({
              id: d.id ?? idx + 1,
              brand: d.brand || d.title || `Deal #${idx + 1}`,
              tag: d.discount || (d.discountPercent ? `${d.discountPercent}% OFF` : 'HOT DEAL'),
              title: d.title || `${d.brand || 'Featured'} Deal`,
              image: d.image || d.image_url || '',
              bg: sideColors[idx % sideColors.length],
            })),
            ...insightItems.slice(0, 3).map((ins: any, idx: number) => ({
              id: ins.id ?? idx + 10,
              brand: ins.tab || 'Featured',
              tag: ins.badge || 'HOT NEWS',
              title: ins.title || 'Featured Saving Guide',
              image: ins.image || ins.image_url || '',
              bg: sideColors[(idx + 1) % sideColors.length],
            })),
          ].filter((card) => Boolean(card.image));
          sideCards = derived.slice(0, 3);
        }
        if (!isMounted) return;

        // Populate Main Brand Slides if available
        if (Array.isArray(heroItems) && heroItems.length > 0) {
          const dynamicThemes: Record<string, BrandTheme> = {};
          for (const item of heroItems) {
            const bName = item.brand || item.title || `Brand #${item.id}`;
            dynamicThemes[bName] = {
              title: item.title || `${bName} Sale`,
              desc: item.desc || item.description || 'Score exclusive verified discounts.',
              image: item.image || item.image_url || 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
              discount: item.discount || item.badge || '50% OFF',
              color: item.color || item.badge_color || '#16A34A',
              cta: item.cta || 'START SAVING',
              secondary: item.secondary || 'Watch Demo'
            };
          }

          const dynamicBrandList = Object.keys(dynamicThemes);
          setBrandThemes(dynamicThemes);
          setBrands(dynamicBrandList);
          if (dynamicBrandList.length > 0) {
            const initialBrand = dynamicBrandList[0];
            setSelectedBrand(initialBrand);
            setVirtualIndex(2 * dynamicBrandList.length);
          }
        } else {
          setBrandThemes({});
          setBrands([]);
          setSelectedBrand('');
        }

        // Populate Side Blue Cards if available
        if (Array.isArray(sideCards) && sideCards.length > 0) {
          const dynamicBlue: Record<string, BlueCardTheme> = {};
          const sideColors = ['#1e3a8a', '#065f46', '#7c2d12'];
          sideCards.forEach((sc: any, idx: number) => {
            const bKey = sc.brand || sc.brand_label || sc.title || `Card #${sc.id ?? idx}`;
            dynamicBlue[bKey] = {
              tag: sc.tag || 'HOT DEAL',
              title: sc.title || `${bKey} Deals`,
              image: sc.image || sc.image_url || '',
              bg: sc.bg || sideColors[idx % sideColors.length]
            };
          });

          const dynamicBlueList = Object.keys(dynamicBlue);
          setBlueCards(dynamicBlue);
          setBlueKeys(dynamicBlueList);
          if (dynamicBlueList.length > 0) {
            setSelectedBlue(dynamicBlueList[0]);
          }
        } else {
          setBlueCards({});
          setBlueKeys([]);
          setSelectedBlue('');
        }
      } catch {
        // Keep empty on network failure
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadDynamicHero();
    return () => { isMounted = false; };
  }, [country]);

  const currentTheme = brandThemes[selectedBrand] || brandThemes[brands[0]];
  const currentBlue = blueCards[selectedBlue] || blueCards[blueKeys[0]];

  const handlePrevBrand = useCallback(() => {
    if (brands.length === 0) return;
    setVirtualIndex((prev) => prev - 1);
  }, [brands.length]);

  const handleNextBrand = useCallback(() => {
    if (brands.length === 0) return;
    setVirtualIndex((prev) => prev + 1);
  }, [brands.length]);

  const handlePrevBlue = () => {
    if (blueKeys.length === 0) return;
    setSelectedBlue((prev) => {
      const idx = blueKeys.indexOf(prev);
      return blueKeys[(idx - 1 + blueKeys.length) % blueKeys.length];
    });
  };

  const handleNextBlue = () => {
    if (blueKeys.length === 0) return;
    setSelectedBlue((prev) => {
      const idx = blueKeys.indexOf(prev);
      return blueKeys[(idx + 1) % blueKeys.length];
    });
  };

  // Synchronize selectedBrand with the current virtual index
  useEffect(() => {
    if (brands.length === 0) return;
    const normalized = ((virtualIndex % brands.length) + brands.length) % brands.length;
    const brand = brands[normalized];
    if (brand && brand !== selectedBrand) {
      setSelectedBrand(brand);
    }
  }, [virtualIndex, brands, selectedBrand]);

  // Synchronized auto-advancement with the hero slider
  useEffect(() => {
    if (isPaused || brands.length === 0) return;
    const timer = setInterval(() => {
      handleNextBrand();
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, brands.length, handleNextBrand]);

  useEffect(() => {
    if (isBluePaused || blueKeys.length === 0) return;
    const timer = setInterval(() => {
      setSelectedBlue((prev) => {
        const idx = blueKeys.indexOf(prev);
        return blueKeys[(idx + 1) % blueKeys.length];
      });
    }, 4500);
    return () => clearInterval(timer);
  }, [isBluePaused, blueKeys]);

  const brandStripContainerRef = useRef<HTMLDivElement>(null);
  const brandItemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Centering function with precise bounding-rect calculation
  const centerButton = useCallback((index: number, smooth: boolean = true) => {
    const container = brandStripContainerRef.current;
    const btn = brandItemRefs.current[index];
    if (!container || !btn) return;

    const containerRect = container.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const currentScroll = container.scrollLeft;

    const targetLeft = currentScroll + (btnRect.left - containerRect.left) + (btnRect.width / 2) - (containerRect.width / 2);

    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: smooth ? 'smooth' : 'auto',
    });
  }, []);

  // Smoothly center the active virtual button
  useEffect(() => {
    if (brands.length === 0) return;
    centerButton(virtualIndex, true);
  }, [virtualIndex, brands.length, centerButton]);

  // Silent infinite loop normalization (runs after smooth transition completes)
  useEffect(() => {
    const N = brands.length;
    if (N === 0) return;

    if (virtualIndex >= 3 * N || virtualIndex < 1 * N) {
      const timer = setTimeout(() => {
        const normalized = ((virtualIndex % N) + N) % N;
        const rebalancedIndex = 2 * N + normalized;
        centerButton(rebalancedIndex, false);
        setVirtualIndex(rebalancedIndex);
      }, 450);

      return () => clearTimeout(timer);
    }
  }, [virtualIndex, brands.length, centerButton]);

  // Initial center on mount / resize
  useEffect(() => {
    const handleResize = () => {
      centerButton(virtualIndex, false);
    };
    window.addEventListener('resize', handleResize);
    const timer = setTimeout(() => {
      centerButton(virtualIndex, false);
    }, 150);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, [virtualIndex, centerButton]);

  // Precompute 5 duplicate sets for seamless infinite loop
  const repeatedBrands = useMemo(() => {
    if (!brands || brands.length === 0) return [];
    const items: { brand: string; vIdx: number }[] = [];
    for (let s = 0; s < REPEAT_SETS; s++) {
      brands.forEach((brand, bIdx) => {
        items.push({
          brand,
          vIdx: s * brands.length + bIdx,
        });
      });
    }
    return items;
  }, [brands]);

  if (loading && !currentTheme && !currentBlue) {
    return (
      <section className="landing-section relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 relative z-10 items-stretch">
          <div className="md:col-span-8 lg:col-span-9 h-[360px] md:h-[410px] rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 animate-pulse" />
          <div className="md:col-span-4 lg:col-span-3 h-[360px] md:h-[410px] rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 animate-pulse" />
        </div>
      </section>
    );
  }

  if (!currentTheme && !currentBlue) {
    return (
      <section className="landing-section relative">
        <div className="h-[240px] rounded-xl bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 flex items-center justify-center text-sm text-gray-500 dark:text-gray-400">
          No featured hero deals available right now.
        </div>
      </section>
    );
  }

  return (
    <section className="landing-section relative">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 relative z-10 items-stretch" id="heroMainGrid">
        {/* ═══ LEFT HERO CARD (Col 8/9) ═══ */}
        {currentTheme && (
        <div
          className="md:col-span-8 lg:col-span-9 flex flex-col overflow-hidden rounded-xl shadow-none bg-white dark:bg-card-dark border dark:border-2 border-gray-100 dark:border-white/10 relative group h-auto md:h-[410px] lg:h-[410px] w-full min-w-0 max-w-full"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Carousel Navigation Arrows */}
          <button
            type="button"
            onClick={handlePrevBrand}
            className="absolute left-2.5 top-[90px] sm:top-[100px] lg:top-1/2 -translate-y-1/2 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 dark:bg-card-dark/90 backdrop-blur-xs border border-gray-200 dark:border-white/10 text-gray-800 dark:text-white flex items-center justify-center shadow-none hover:bg-white dark:hover:bg-card-dark active:scale-95 transition-all cursor-pointer opacity-90 hover:opacity-100"
            aria-label="Previous Deal"
          >
            <span className="material-symbols-outlined icon-18 sm:icon-20 leading-none">chevron_left</span>
          </button>
          <button
            type="button"
            onClick={handleNextBrand}
            className="absolute right-2.5 top-[90px] sm:top-[100px] lg:top-1/2 -translate-y-1/2 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 dark:bg-card-dark/90 backdrop-blur-xs border border-gray-200 dark:border-white/10 text-gray-800 dark:text-white flex items-center justify-center shadow-none hover:bg-white dark:hover:bg-card-dark active:scale-95 transition-all cursor-pointer opacity-90 hover:opacity-100"
            aria-label="Next Deal"
          >
            <span className="material-symbols-outlined icon-18 sm:icon-20 leading-none">chevron_right</span>
          </button>

          <div className="relative w-full overflow-hidden flex-1 min-h-0 bg-blue-50 dark:bg-card-dark">
            <div className="hero-row">
              <div className="hero-text-col">
                <div className="flex items-center gap-1.5 flex-wrap mb-2">
                  <span className="bg-secondary text-navy font-bold text-[10px] md:text-[11px] px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                    Mega Deal
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-bold text-[10px] md:text-[11px] bg-blue-100 dark:bg-blue-900/40 px-2.5 py-0.5 rounded-md border border-blue-200 dark:border-blue-800 uppercase tracking-wider">
                    Exclusive
                  </span>
                </div>

                <h2 id="heroTitle" className="font-display font-black leading-tight mb-2 text-gray-900 dark:text-white">
                  {currentTheme.title}
                </h2>

                <p id="heroDescription" className="font-medium mb-3 line-clamp-2 text-gray-700 dark:text-gray-300">
                  {currentTheme.desc}
                </p>

                <div className="flex flex-row gap-2 flex-wrap">
                  <button
                    id="ctaButton"
                    style={{ backgroundColor: currentTheme.color }}
                    className="bg-primary text-white rounded-lg font-semibold flex items-center justify-center gap-1 transition hover:-translate-y-0.5 whitespace-nowrap w-fit shadow-none"
                  >
                    <span>{currentTheme.cta}</span>
                    <span className="material-symbols-outlined text-[15px] leading-none">arrow_forward</span>
                  </button>

                  <button
                    id="secondaryButton"
                    className="bg-white dark:bg-card-dark text-black dark:text-white rounded-lg font-semibold flex items-center justify-center gap-1 transition hover:-translate-y-0.5 whitespace-nowrap w-fit border border-gray-200 dark:border-white/10 shadow-none"
                  >
                    <span className="material-symbols-outlined text-[16px] leading-none">play_circle</span>
                    <span id="secondaryText">{currentTheme.secondary}</span>
                  </button>
                </div>
              </div>

              <div className="hero-img-col">
                <img
                  id="brandHeroImage"
                  src={currentTheme.image}
                  alt={currentTheme.title}
                  className="transition-opacity duration-500"
                />
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary/10 dark:bg-primary/20 rounded-full pointer-events-none animate-pulse" />
                <div className="absolute top-2 right-2 z-30 bg-white dark:bg-card-dark px-2 py-1 rounded-lg border border-gray-200 dark:border-white/20 shadow-none">
                  <span
                    id="discountPercent"
                    className="font-black text-orange-500 text-[clamp(13px,2vw,24px)]"
                    style={{ color: currentTheme.color }}
                  >
                    {currentTheme.discount}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Brand Synchronized Strip (Infinite Seamless Loop) */}
          <div
            ref={brandStripContainerRef}
            className="brand-strip dark:bg-card-dark shadow-none border border-gray-100 dark:border-white/5 relative select-none w-full max-w-full min-w-0 h-[48px] shrink-0 overflow-x-auto overflow-y-hidden"
            aria-label="Partner Brands"
          >
            <div className="brand-strip-track">
              {repeatedBrands.map(({ brand, vIdx }) => {
                const isActive = vIdx === virtualIndex;
                return (
                  <button
                    key={`${brand}-${vIdx}`}
                    ref={(el) => {
                      brandItemRefs.current[vIdx] = el;
                    }}
                    type="button"
                    onClick={() => setVirtualIndex(vIdx)}
                    className={`brand-btn transition-all duration-300 active:scale-95 cursor-pointer shrink-0 ${
                      isActive
                        ? '!bg-secondary !text-navy !border-navy font-bold shadow-none scale-105 opacity-100 z-10'
                        : 'hover:!bg-secondary/40 hover:!text-navy hover:!border-navy text-gray-500 dark:text-gray-400 opacity-70 hover:opacity-100'
                    }`}
                  >
                    {brand}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        )}

        {/* ═══ RIGHT BLUE CARD (Col 4/3) ═══ */}
        {currentBlue && (
        <div
          className="md:col-span-4 lg:col-span-3 flex flex-col overflow-hidden rounded-xl shadow-none relative group h-[360px] sm:h-[380px] md:h-[410px] lg:h-[410px] w-full min-w-0 max-w-full"
          onMouseEnter={() => setIsBluePaused(true)}
          onMouseLeave={() => setIsBluePaused(false)}
        >
          {/* Carousel Navigation Arrows */}
          <button
            type="button"
            onClick={handlePrevBlue}
            className="absolute left-2.5 top-[75px] sm:top-[90px] lg:top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-white/90 dark:bg-card-dark/90 backdrop-blur-xs border border-gray-200 dark:border-white/10 text-gray-800 dark:text-white flex items-center justify-center shadow-none hover:bg-white dark:hover:bg-card-dark active:scale-95 transition-all cursor-pointer opacity-90 hover:opacity-100"
            aria-label="Previous Deal"
          >
            <span className="material-symbols-outlined text-[18px] leading-none">chevron_left</span>
          </button>
          <button
            type="button"
            onClick={handleNextBlue}
            className="absolute right-2.5 top-[75px] sm:top-[90px] lg:top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-white/90 dark:bg-card-dark/90 backdrop-blur-xs border border-gray-200 dark:border-white/10 text-gray-800 dark:text-white flex items-center justify-center shadow-none hover:bg-white dark:hover:bg-card-dark active:scale-95 transition-all cursor-pointer opacity-90 hover:opacity-100"
            aria-label="Next Deal"
          >
            <span className="material-symbols-outlined text-[18px] leading-none">chevron_right</span>
          </button>

          <div
            className="relative w-full overflow-hidden flex-1 min-h-0 flex flex-col"
            style={{ backgroundColor: currentBlue.bg }}
          >
            <div
              id="blueCardImage"
              className="absolute inset-0 bg-cover bg-center opacity-40 transition-all duration-500"
              style={{ backgroundImage: `url(${currentBlue.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-blue-900/40 to-blue-900/90 pointer-events-none" />

            {/* Top Store Badge Section */}
            <div className="relative z-10 flex-1 min-h-0 flex flex-col items-center justify-center p-3 pt-4 shrink-0">
              <div className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 bg-white dark:bg-card-dark rounded-full p-2 shadow-none flex items-center justify-center border border-gray-200 dark:border-white/10 -rotate-6 transition-transform">
                <span className="font-black text-xs sm:text-sm text-blue-900 dark:text-blue-400 leading-tight text-center uppercase">
                  {selectedBlue}
                </span>
              </div>
            </div>

            {/* Bottom White/Dark Tilted Card */}
            <div className="relative z-10 p-3 sm:p-4 mt-auto shrink-0">
              <div className="bg-white dark:bg-card-dark rounded-xl p-3.5 sm:p-4 shadow-none hover:shadow-none border dark:border-2 border-primary/20 transform rotate-0 sm:rotate-1.5 group-hover:rotate-0 transition-transform">
                <span
                  id="blueCardTag"
                  className="inline-block text-blue-600 dark:text-blue-400 font-extrabold text-[10px] sm:text-[11px] bg-blue-50 dark:bg-blue-950/60 px-2.5 py-0.5 rounded-md border border-blue-100 dark:border-blue-900/40 mb-1.5 tracking-wider uppercase"
                >
                  {currentBlue.tag}
                </span>
                <h3
                  id="blueCardTitle"
                  className="font-display font-bold text-gray-900 dark:text-white text-base sm:text-lg leading-snug line-clamp-2 md:line-clamp-3 min-h-[44px] md:min-h-[56px] flex items-center"
                >
                  {currentBlue.title}
                </h3>
              </div>
            </div>
          </div>

          <div className="blue-strip dark:bg-card-dark shadow-none border border-gray-100 dark:border-white/5 h-[48px] shrink-0">
            {blueKeys.map((key) => {
              const isActive = selectedBlue === key;
              return (
                <button
                  key={key}
                  onClick={() => setSelectedBlue(key)}
                  className={`blue-btn transition-colors duration-150 active:scale-95 ${
                    isActive
                      ? '!bg-secondary !text-navy font-bold'
                      : 'hover:!bg-secondary hover:!text-navy text-gray-500 dark:text-gray-400'
                  }`}
                >
                  {key}
                </button>
              );
            })}
          </div>
        </div>
        )}
      </div>
    </section>
  );
};
