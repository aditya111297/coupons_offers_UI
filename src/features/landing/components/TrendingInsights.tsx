'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { localeHref } from '@/shared/lib/locale';
import { getCountryId } from '@/shared/lib/countryId';
import { getLandingAll } from '@/features/landing/lib/landingApi';
import { fetchWithRetry } from '@/shared/lib/api';
import { Calendar, Clock, Heart, Share2, ArrowRight, Check, Sparkles, Flame, BookOpen, TrendingUp, Star, ChevronLeft, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react';

interface InsightItem {
  id: number;
  tab: string;
  badge: string;
  badgeColor?: string;
  title: string;
  image: string;
  date: string;
  readTime: string;
  likes?: number;
  shares?: number;
  url: string;
  isWide?: boolean;
}

const INSIGHT_TABS = [
  'All',
  'Latest News',
  'Saving Guides',
  'Retail Insights',
  'Store Reviews',
];

const INSIGHT_TAB_ICONS: Record<string, React.ReactNode> = {
  All: <Sparkles className="w-3.5 h-3.5" />,
  'Latest News': <Flame className="w-3.5 h-3.5" />,
  'Saving Guides': <BookOpen className="w-3.5 h-3.5" />,
  'Retail Insights': <TrendingUp className="w-3.5 h-3.5" />,
  'Store Reviews': <Star className="w-3.5 h-3.5" />,
};

export const TrendingInsights: React.FC<{ country?: string }> = ({ country = 'in' }) => {
  const INITIAL_VISIBLE_COUNT = 7; // Row 1 (2+1+1 = 3 cards) + Row 2 (1+1+1+1 = 4 cards)
  const [activeTab, setActiveTab] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const [items, setItems] = useState<InsightItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [likedIds, setLikedIds] = useState<Set<number>>(new Set());
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const tabsScrollRef = useRef<HTMLDivElement>(null);

  const cid = getCountryId(country);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setItems([]);
    setShowAll(false);

    const fetchInsights = async () => {
      try {
        const allData = await getLandingAll(cid);
        let rawItems = Array.isArray(allData?.trending_insights) ? allData.trending_insights : null;
        if (!rawItems) {
          const res = await fetchWithRetry(
            `/landing-manager/trending_insights?country_id=${cid}&include_inactive=false`,
            { cache: 'no-store' }
          );
          if (!res.ok) return;
          const json = await res.json();
          rawItems = Array.isArray(json.data) ? json.data : [];
        }

        if (isMounted) {
          const mapped: InsightItem[] = rawItems.map((it: any, idx: number) => {
            const rawBadge = it.badge || 'HOT NEWS';
            let badgeColor = it.badgeColor || it.badge_color;
            if (!badgeColor) {
              if (rawBadge === 'HOT NEWS') badgeColor = 'bg-red-500 text-white';
              else if (rawBadge === 'REVIEW') badgeColor = 'bg-amber-500 text-white';
              else badgeColor = 'bg-primary text-white';
            }

            return {
              id: Number(it.id) || idx + 1,
              tab: it.tab || it.category || 'Latest News',
              badge: rawBadge,
              badgeColor,
              title: it.title || it.name || 'Insight Article',
              image: it.image || it.image_url || 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80',
              date: it.date || 'Oct 2026',
              readTime: it.readTime || it.read_time || '4 min read',
              likes: typeof it.likes === 'number' ? it.likes : 120,
              shares: typeof it.shares === 'number' ? it.shares : 30,
              url: it.url || it.link || 'https://www.dealquest.com/blog',
              isWide: Boolean(it.isWide || it.is_wide),
            };
          });
          setItems(mapped);
        }
      } catch {
        // Keep empty when backend request fails
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchInsights();

    return () => {
      isMounted = false;
    };
  }, [cid]);

  const scrollTabs = (direction: 'left' | 'right') => {
    if (!tabsScrollRef.current) return;
    const scrollAmount = 160;
    tabsScrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  const toggleLike = (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    e.stopPropagation();
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleShare = async (e: React.MouseEvent, item: InsightItem) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof window !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(item.url);
        setCopiedId(item.id);
        setTimeout(() => setCopiedId(null), 2000);
      } catch {
        // fallback
      }
    }
  };

  const dynamicTabs = React.useMemo(() => {
    const list = [...INSIGHT_TABS];
    items.forEach((item) => {
      if (item.tab && !list.some((t) => t.toLowerCase() === item.tab.toLowerCase())) {
        list.push(item.tab);
      }
    });
    return list;
  }, [items]);

  const filteredItems =
    activeTab === 'All'
      ? items
      : items.filter((item) => item.tab.toLowerCase() === activeTab.toLowerCase());

  const hasMore = filteredItems.length > INITIAL_VISIBLE_COUNT;
  const visibleItems = showAll ? filteredItems : filteredItems.slice(0, INITIAL_VISIBLE_COUNT);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setShowAll(false);
  };

  return (
    <section id="blog" className="landing-section scroll-mt-24">
      <div className="w-full bg-white dark:bg-card-dark rounded-xl p-5 sm:p-6 md:p-8 shadow-none border border-gray-100 dark:border-white/10 relative overflow-hidden">
        {/* Header: Title & Desktop View All Button */}
        <div className="flex justify-between items-center mb-6 relative z-10">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            Trending{' '}
            <span className="relative text-primary inline-block pb-1">
              Insights
              <span className="absolute bottom-0 left-0 w-full h-[4px] bg-primary rounded-full" />
            </span>
          </h2>

          <div className="hidden sm:flex items-center gap-2">
            <Link
              href={localeHref(country, '/coming-soon')}
              className="bg-primary hover:bg-blue-700 text-white font-bold text-xs sm:text-sm px-5 md:px-7 py-2.5 rounded-xl transition-all duration-200 flex items-center gap-2 shadow-none shrink-0 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
            >
              <span>View All Posts</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Filter Pills Navigation: Horizontally scrollable slider with arrow controls on mobile, centered on desktop */}
        <div className="w-full mb-6">
          <div className="flex items-center gap-1.5 sm:justify-center max-w-4xl mx-auto px-0.5">
            {/* Left Scroll Arrow (Mobile) */}
            <button
              type="button"
              onClick={() => scrollTabs('left')}
              className="sm:hidden w-8 h-8 rounded-xl bg-white dark:bg-card-dark border border-gray-200 dark:border-white/15 text-gray-700 dark:text-gray-200 flex items-center justify-center shadow-none hover:bg-gray-50 dark:hover:bg-neutral-800 active:scale-95 transition-all cursor-pointer shrink-0"
              aria-label="Previous Insights Categories"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Scrollable Tabs Track */}
            <div
              ref={tabsScrollRef}
              className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto sm:overflow-visible hide-scrollbar scroll-smooth py-1 px-0.5 flex-1 sm:flex-initial sm:justify-center"
            >
              {dynamicTabs.map((tab) => {
                const isActive = activeTab.toLowerCase() === tab.toLowerCase();
                const count =
                  tab === 'All'
                    ? items.length
                    : items.filter((item) => item.tab.toLowerCase() === tab.toLowerCase()).length;
                const icon = INSIGHT_TAB_ICONS[tab] || <Sparkles className="w-3.5 h-3.5" />;

                return (
                  <button
                    key={tab}
                    onClick={() => handleTabChange(tab)}
                    className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer border shadow-none active:scale-95 group shrink-0 whitespace-nowrap ${
                      isActive
                        ? 'bg-primary text-white shadow-none border-primary'
                        : 'bg-white dark:bg-card-dark text-gray-800 dark:text-gray-200 border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20 hover:bg-gray-50 dark:hover:bg-white/5'
                    }`}
                  >
                    {icon && (
                      <span
                        className={`transition-colors shrink-0 ${
                          isActive
                            ? 'text-white'
                            : 'text-primary dark:text-blue-400 group-hover:scale-110'
                        }`}
                      >
                        {icon}
                      </span>
                    )}
                    <span>{tab}</span>
                    <span
                      className={`ml-0.5 px-2 py-0.5 rounded-lg text-[11px] font-extrabold transition-colors leading-tight shrink-0 ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 group-hover:bg-blue-50 dark:group-hover:bg-blue-950/40 group-hover:text-primary'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Scroll Arrow (Mobile) */}
            <button
              type="button"
              onClick={() => scrollTabs('right')}
              className="sm:hidden w-8 h-8 rounded-xl bg-white dark:bg-card-dark border border-gray-200 dark:border-white/15 text-gray-700 dark:text-gray-200 flex items-center justify-center shadow-none hover:bg-gray-50 dark:hover:bg-neutral-800 active:scale-95 transition-all cursor-pointer shrink-0"
              aria-label="Next Insights Categories"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Grid of Insight Cards: Responsive grid layout on mobile & desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-2">
          {loading && filteredItems.length === 0
            ? [1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="h-72 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 animate-pulse"
                />
              ))
            : filteredItems.length === 0
            ? (
              <div className="col-span-full py-10 text-center text-sm text-gray-500 dark:text-gray-400">
                No insights available right now.
              </div>
              )
            : visibleItems.map((item, idx) => {
            const isLiked = likedIds.has(item.id);
            const isCopied = copiedId === item.id;
            const isWide = idx === 0 && visibleItems.length >= 3;

            return (
              <div
                key={item.id}
                className={`w-full relative rounded-xl overflow-hidden min-h-[320px] md:min-h-[360px] flex flex-col justify-between p-4 sm:p-5 group bg-slate-950 border dark:border-2 border-gray-200/40 dark:border-white/10 shadow-none hover:shadow-none hover:-translate-y-1 transition-all duration-300 ${
                  isWide ? 'col-span-1 sm:col-span-2 md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Background Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 pointer-events-none"
                  loading="lazy"
                />

                {/* Top Subtle Dark Vignette for badge & action clarity */}
                <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/60 via-black/20 to-transparent pointer-events-none" />

                {/* Bottom Fade / Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/85 via-50% to-transparent pointer-events-none" />

                {/* Main Card Clickable Link Area */}
                {item.url && item.url.startsWith('http') ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 z-10 cursor-pointer"
                    aria-label={item.title}
                  />
                ) : (
                  <Link
                    href={localeHref(country, item.url || '/coming-soon')}
                    className="absolute inset-0 z-10 cursor-pointer"
                    aria-label={item.title}
                  />
                )}

                {/* Top Bar: Badge & Action Buttons */}
                <div className="relative z-20 flex items-center justify-between">
                  <span
                    className={`text-[10px] md:text-[11px] font-extrabold px-2.5 py-0.5 rounded-md uppercase tracking-wider shadow-none ${
                      item.badgeColor || 'bg-primary text-white'
                    }`}
                  >
                    {item.badge}
                  </span>

                  {/* Favorite & Share Action Buttons */}
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => toggleLike(e, item.id)}
                      title={isLiked ? 'Remove from favorites' : 'Add to favorites'}
                      className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md flex items-center justify-center text-white transition-all cursor-pointer border border-white/15 hover:border-white/30 active:scale-95"
                      aria-label="Favorite"
                    >
                      <Heart
                        className={`w-4 h-4 transition-colors ${
                          isLiked
                            ? 'fill-red-500 text-red-500 stroke-red-500'
                            : 'text-white/90 hover:text-white'
                        }`}
                      />
                    </button>

                    <div className="relative">
                      <button
                        type="button"
                        onClick={(e) => handleShare(e, item)}
                        title="Share insight"
                        className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md flex items-center justify-center text-white transition-all cursor-pointer border border-white/15 hover:border-white/30 active:scale-95"
                        aria-label="Share"
                      >
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[2.5]" />
                        ) : (
                          <Share2 className="w-3.5 h-3.5 text-white/90 hover:text-white" />
                        )}
                      </button>
                      {isCopied && (
                        <span className="absolute right-0 top-full mt-1.5 px-2 py-0.5 rounded bg-emerald-600 text-[10px] font-bold text-white whitespace-nowrap shadow-md z-30">
                          Copied!
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Bottom Overlay Content: Text positioned over the faded gradient */}
                <div className="relative z-20 mt-auto pt-4 flex flex-col pointer-events-none">
                  {/* Post Date & Reading Time */}
                  <div className="flex items-center gap-2 text-xs font-semibold text-gray-300/90 mb-1.5">
                    <span className="flex items-center gap-1.5 text-gray-300">
                      <Calendar className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      {item.date}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-gray-400/80" />
                    <span className="flex items-center gap-1.5 text-gray-400">
                      <Clock className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      {item.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className={`font-display text-white font-bold leading-snug group-hover:text-blue-300 transition-colors line-clamp-2 ${
                      isWide ? 'text-base sm:text-lg md:text-xl' : 'text-sm sm:text-base'
                    }`}
                  >
                    {item.title}
                  </h3>

                  {/* Bottom Footer Row */}
                  <div className="flex items-center justify-between text-xs font-medium text-gray-400 mt-3 pt-2.5 border-t border-white/10">
                    <span className="inline-flex items-center gap-1.5 text-blue-400 group-hover:text-blue-300 group-hover:translate-x-0.5 font-bold transition-all">
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>

                    {(item.likes || item.shares) && (
                      <div className="flex items-center gap-3 text-[11px] text-gray-400 font-semibold">
                        {item.likes && (
                          <span className="flex items-center gap-1">
                            <Heart className="w-3 h-3 text-red-400/80" />
                            {item.likes + (isLiked ? 1 : 0)}
                          </span>
                        )}
                        {item.shares && (
                          <span className="flex items-center gap-1">
                            <Share2 className="w-3 h-3 text-blue-400/80" />
                            {item.shares}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Show More / Show Less Toggle (2 rows visible by default) */}
        {hasMore && (
          <div className="mt-6 flex justify-center relative z-10">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="group flex items-center gap-2 px-7 py-2.5 bg-white dark:bg-card-dark border border-gray-200 dark:border-gray-700 rounded-xl font-bold text-xs sm:text-sm text-gray-800 dark:text-white tracking-wide hover:border-primary hover:text-primary transition-all duration-300 cursor-pointer shadow-none active:scale-95"
            >
              <span>
                {showAll
                  ? 'Show Less'
                  : `Show More (${filteredItems.length - INITIAL_VISIBLE_COUNT})`}
              </span>
              {showAll ? (
                <ChevronUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
              ) : (
                <ChevronDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              )}
            </button>
          </div>
        )}

        {/* Mobile View All Posts Button at the bottom */}
        <div className="flex sm:hidden justify-center mt-5 relative z-10">
          <Link
            href={localeHref(country, '/coming-soon')}
            className="w-full justify-center bg-primary hover:bg-blue-700 text-white font-bold text-xs py-2.5 px-6 rounded-xl transition-all duration-200 flex items-center gap-2 shadow-none text-center active:scale-95 cursor-pointer"
          >
            <span>View All Posts</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
