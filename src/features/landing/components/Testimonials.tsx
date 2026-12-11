'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Star, Quote } from 'lucide-react';
import { getCountryId } from '@/shared/lib/countryId';
import { getLandingAll } from '@/features/landing/lib/landingApi';
import { fetchWithRetry } from '@/shared/lib/api';

interface Testimonial {
  id: number;
  review: string;
  avatar: string;
  name: string;
  role: string;
  rating?: number;
}

interface TestimonialsProps {
  country?: string;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ country = 'in' }) => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [failedAvatars, setFailedAvatars] = useState<Record<number, boolean>>({});

  const cid = getCountryId(country);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setTestimonials([]);
    setFailedAvatars({});
    setIsReady(false);
    setIsTransitioning(false);

    const fetchTestimonials = async () => {
      try {
        const allData = await getLandingAll(cid);
        let rawItems = Array.isArray(allData?.testimonials) ? allData.testimonials : null;
        if (!rawItems) {
          const res = await fetchWithRetry(
            `/landing-manager/testimonials?country_id=${cid}&include_inactive=false`,
            { cache: 'no-store' }
          );
          if (!res.ok) return;
          const json = await res.json();
          rawItems = Array.isArray(json.data)
            ? json.data
            : Array.isArray(json.testimonials)
            ? json.testimonials
            : [];
        }

        if (isMounted) {
          const mapped: Testimonial[] = rawItems.map((it: any, idx: number) => ({
            id: Number(it.id) || idx + 1,
            name: it.name || it.title || it.author || 'Happy Customer',
            role: it.role || it.designation || 'Verified Buyer',
            review: it.review || it.description || it.quote || 'Great savings and verified deals!',
            avatar: it.avatar || it.image || it.image_url || '',
            rating: Math.max(1, Math.min(5, Math.round(Number(it.rating) || 5))),
          }));
          setTestimonials(mapped);
        }
      } catch {
        // Keep empty when backend request fails
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchTestimonials();

    return () => {
      isMounted = false;
    };
  }, [cid]);

  const totalItems = testimonials.length || 1;
  const middleStart = totalItems * 2;
  const middleEnd = totalItems * 3;

  const extendedItems = useMemo(() => {
    if (testimonials.length === 0) return [];
    return [
      ...testimonials,
      ...testimonials,
      ...testimonials,
      ...testimonials,
      ...testimonials,
    ];
  }, [testimonials]);

  const [currentIndex, setCurrentIndex] = useState(middleStart);

  useEffect(() => {
    setCurrentIndex(testimonials.length * 2);
  }, [testimonials.length]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [containerWidth, setContainerWidth] = useState(0);
  const [isReady, setIsReady] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const isAnimatingRef = useRef(false);
  const touchStartXRef = useRef<number | null>(null);

  // Measure pixel width of carousel viewport via ResizeObserver
  useEffect(() => {
    if (!containerRef.current) return;
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth);
        setIsReady(true);
      }
    };
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [loading, testimonials.length]);

  const isDesktop = containerWidth >= 960;
  const itemsPerView = isDesktop ? 3 : 1;
  const gapPx = isDesktop ? 24 : 16;
  const cardWidth =
    containerWidth > 0
      ? (containerWidth - (itemsPerView - 1) * gapPx) / itemsPerView
      : 0;
  const stepPx = cardWidth + gapPx;
  const offsetPx = currentIndex * stepPx;

  const handleNext = useCallback(() => {
    if (testimonials.length === 0 || isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  }, [testimonials.length]);

  const handlePrev = useCallback(() => {
    if (testimonials.length === 0 || isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  }, [testimonials.length]);

  // Silent infinite loop normalization on transitionEnd of the sliding track
  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    // Prevent bubbling events from child elements
    if (e.target !== e.currentTarget) return;
    if (e.propertyName !== 'transform') return;

    isAnimatingRef.current = false;

    if (currentIndex >= middleEnd) {
      setIsTransitioning(false);
      setCurrentIndex((prev) => prev - totalItems);
    } else if (currentIndex < middleStart) {
      setIsTransitioning(false);
      setCurrentIndex((prev) => prev + totalItems);
    }
  };

  // Re-enable smooth transition after silent normalization using double RAF
  useEffect(() => {
    if (!isTransitioning && isReady) {
      let cancelled = false;
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        if (cancelled) return;
        raf2 = requestAnimationFrame(() => {
          if (!cancelled) setIsTransitioning(true);
        });
      });
      return () => {
        cancelled = true;
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }
  }, [isTransitioning, isReady]);

  // Safety boundary & animation lock fallback (prevents off-screen/hidden-tab carousel drift)
  useEffect(() => {
    const timer = setTimeout(() => {
      isAnimatingRef.current = false;
      if (testimonials.length > 0 && (currentIndex >= middleEnd || currentIndex < middleStart)) {
        const offset = ((currentIndex - middleStart) % totalItems + totalItems) % totalItems;
        setIsTransitioning(false);
        setCurrentIndex(middleStart + offset);
      }
    }, 550);
    return () => clearTimeout(timer);
  }, [currentIndex, middleStart, middleEnd, totalItems, testimonials.length]);

  // Continuous auto-play cycle every 3.8s when page is visible
  useEffect(() => {
    if (isPaused || !isReady || testimonials.length <= 1) return;
    const timer = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return;
      handleNext();
    }, 3800);
    return () => clearInterval(timer);
  }, [isPaused, isReady, testimonials.length, handleNext]);

  const goToSlide = (dotIndex: number) => {
    if (isAnimatingRef.current) return;
    const currentMod = ((currentIndex % totalItems) + totalItems) % totalItems;
    if (dotIndex === currentMod) return;

    let diff = dotIndex - currentMod;
    if (diff > totalItems / 2) diff -= totalItems;
    if (diff < -totalItems / 2) diff += totalItems;

    isAnimatingRef.current = true;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + diff);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current !== null) {
      const touchEndX = e.changedTouches[0].clientX;
      const diff = touchEndX - touchStartXRef.current;
      if (diff > 40) {
        handlePrev();
      } else if (diff < -40) {
        handleNext();
      }
    }
    touchStartXRef.current = null;
    setIsPaused(false);
  };

  const activeDotIndex = ((currentIndex % totalItems) + totalItems) % totalItems;

  return (
    <section className="landing-section">
      <div className="w-full bg-[#EEF4FC] dark:bg-card-dark rounded-xl p-5 sm:p-8 md:p-10 lg:p-12 border border-[#D9E6F7] dark:border-white/10 relative overflow-hidden">
        {/* Section Header with Left Heading and Right Navigation Arrows */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8 md:mb-10 relative z-10">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              Happy <span className="text-[#0066FF] dark:text-[#3B82F6]">Customers</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm md:text-[14.5px] mt-2 leading-relaxed">
              Don&apos;t just take our word for it. Join thousands of happy shoppers who love using DealQuest every day!
            </p>
          </div>

          {/* Right Navigation Arrow Buttons in Website Primary Blue */}
          <div className="flex items-center gap-2.5 self-end sm:self-auto shrink-0">
            <button
              onClick={handlePrev}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0066FF] hover:bg-blue-600 active:scale-95 text-white flex items-center justify-center transition-all cursor-pointer shadow-xs"
              aria-label="Previous Testimonial"
            >
              <span className="material-symbols-outlined text-[17px] sm:text-[18px] leading-none select-none">
                arrow_back
              </span>
            </button>
            <button
              onClick={handleNext}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-[#0066FF] dark:border-[#0066FF] text-[#0066FF] dark:text-[#0066FF] hover:bg-blue-50 dark:hover:bg-blue-950/40 active:scale-95 flex items-center justify-center transition-all cursor-pointer"
              aria-label="Next Testimonial"
            >
              <span className="material-symbols-outlined text-[17px] sm:text-[18px] leading-none select-none">
                arrow_forward
              </span>
            </button>
          </div>
        </div>

        {/* Carousel Viewport (cards align 100% flush with the header left edge) */}
        {loading && testimonials.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-60 rounded-xl bg-white/70 dark:bg-white/5 border border-gray-200/80 dark:border-white/10 animate-pulse"
              />
            ))}
          </div>
        ) : testimonials.length === 0 ? (
          <div className="py-10 text-center text-sm text-gray-500 dark:text-gray-400">
            No customer testimonials available right now.
          </div>
        ) : (
        <div
          ref={containerRef}
          className="overflow-hidden w-full select-none"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex"
            style={{
              gap: `${gapPx}px`,
              transform:
                cardWidth > 0 ? `translateX(-${offsetPx}px)` : undefined,
              transition:
                isTransitioning && isReady
                  ? 'transform 500ms cubic-bezier(0.25, 1, 0.5, 1)'
                  : 'none',
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {extendedItems.map((test, idx) => (
              <div
                key={idx}
                style={{
                  width: cardWidth > 0 ? `${cardWidth}px` : `${100 / itemsPerView}%`,
                }}
                className="shrink-0 flex"
              >
                {/* Testimonial Card */}
                <div className="w-full bg-white dark:bg-[#212121] border border-gray-200/90 dark:border-white/10 rounded-xl p-6 sm:p-7 flex flex-col justify-between shadow-[0_2px_8px_rgba(0,102,255,0.03)] hover:border-blue-200 dark:hover:border-blue-900/40 transition-all duration-300 min-h-[240px] sm:min-h-[250px]">
                  <div>
                    {/* Top Row: Quote Icon on Left (Soft Blue), 5 Stars on Right */}
                    <div className="flex items-center justify-between mb-5">
                      <Quote className="w-6.5 h-6.5 text-[#93C5FD] dark:text-blue-400/60 fill-current shrink-0" />
                      <div className="flex items-center gap-1">
                        {[...Array(test.rating || 5)].map((_, si) => (
                          <Star
                            key={si}
                            className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#F7B952] text-[#F7B952] stroke-none"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Middle Row: Author Avatar, Name & Role (Primary Blue) */}
                    <div className="flex items-center gap-3.5 mb-4">
                      {test.avatar && !failedAvatars[test.id] ? (
                        <img
                          src={test.avatar}
                          alt={test.name}
                          onError={() =>
                            setFailedAvatars((prev) => ({ ...prev, [test.id]: true }))
                          }
                          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover shrink-0 bg-blue-50 dark:bg-blue-950/40"
                        />
                      ) : (
                        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#0066FF]/15 dark:bg-blue-500/20 text-[#0066FF] dark:text-blue-400 font-bold text-sm flex items-center justify-center shrink-0">
                          {test.name
                            .split(/\s+/)
                            .slice(0, 2)
                            .map((w) => w[0]?.toUpperCase() || '')
                            .join('') || 'DQ'}
                        </div>
                      )}
                      <div className="flex flex-col min-w-0">
                        <h4 className="font-bold text-[15px] sm:text-[16px] text-gray-900 dark:text-white leading-tight truncate">
                          {test.name}
                        </h4>
                        <span className="text-xs sm:text-[13px] font-semibold text-[#0066FF] dark:text-[#60A5FA] mt-1 leading-tight truncate">
                          {test.role}
                        </span>
                      </div>
                    </div>

                    {/* Bottom Row: Testimonial Text */}
                    <p className="text-[13.5px] sm:text-[14px] text-gray-600 dark:text-gray-300 leading-relaxed font-normal">
                      {test.review.replace(/^["']|["']$/g, '')}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        )}

        {/* Mobile Pagination Dots (Primary Blue) */}
        <div className="flex sm:hidden items-center justify-center gap-1.5 mt-5">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`rounded-full transition-all duration-300 cursor-pointer ${
                i === activeDotIndex
                  ? 'w-2.5 h-2.5 bg-[#0066FF] dark:bg-blue-500 scale-110 shadow-xs'
                  : 'w-2 h-2 bg-blue-200 dark:bg-gray-700'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
