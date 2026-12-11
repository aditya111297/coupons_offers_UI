'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import PageShell from '@/shared/components/layout/PageShell';
import { localeHref } from '@/shared/lib/locale';
import { getCountryId } from '@/shared/lib/countryId';

interface SiteMapPageProps {
  country: string;
}

interface SiteMapLink {
  label: string;
  href: string;
}

interface SiteMapCard {
  title: string;
  icon: string;
  links?: SiteMapLink[];
  tags?: { label: string; href?: string }[];
  tagsLabel?: string;
}

function TagList({
  label,
  tags,
  country,
}: {
  label: string;
  tags: { label: string; href?: string }[];
  country: string;
}) {
  return (
    <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
      <span className="block text-xs font-black uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2">
        {label}
      </span>
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) =>
          tag.href ? (
            <Link
              key={tag.label}
              href={localeHref(country, tag.href)}
              className="px-2.5 py-0.5 rounded-full bg-gray-100 hover:bg-primary/10 hover:text-primary dark:bg-gray-800 dark:hover:bg-primary/20 border border-gray-200/60 dark:border-gray-700/60 text-[11px] font-semibold text-gray-600 dark:text-gray-300 transition-colors"
            >
              {tag.label}
            </Link>
          ) : (
            <span
              key={tag.label}
              className="px-2.5 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60 text-[11px] font-semibold text-gray-600 dark:text-gray-300"
            >
              {tag.label}
            </span>
          )
        )}
      </div>
    </div>
  );
}

function SiteMapCardBlock({
  card,
  country,
}: {
  card: SiteMapCard;
  country: string;
}) {
  return (
    <div className="relative break-inside-avoid mb-6 bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-5 shadow-xs overflow-hidden">
      <div className="flex items-center gap-2.5 mb-3">
        <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-primary shrink-0">
          <span className="material-symbols-outlined text-[17px] leading-none">
            {card.icon}
          </span>
        </div>
        <h2 className="font-display font-black text-sm md:text-base text-gray-900 dark:text-white">
          {card.title}
        </h2>
      </div>

      {card.links && card.links.length > 0 && (
        <ul className="space-y-1.5">
          {card.links.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="group flex items-center gap-1.5 text-xs md:text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-[13px] leading-none text-gray-300 dark:text-gray-600 group-hover:text-primary transition-colors">
                  chevron_right
                </span>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}

      {card.tags && card.tags.length > 0 && (
        <TagList
          label={card.tagsLabel ?? 'Examples'}
          tags={card.tags}
          country={country}
        />
      )}
    </div>
  );
}

export default function SiteMapPage({ country }: SiteMapPageProps) {
  const [storeTags, setStoreTags] = useState<{ label: string; href?: string }[]>([]);
  const [bankTags, setBankTags] = useState<{ label: string; href?: string }[]>([]);
  const [categoryTags, setCategoryTags] = useState<{ label: string; href?: string }[]>([]);

  useEffect(() => {
    let isMounted = true;
    const cid = getCountryId(country);
    const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

    // Fetch dynamic stores
    fetch(`${BASE_URL}/stores/directory?country_id=${cid}&limit=12`)
      .then((r) => r.json())
      .then((data) => {
        if (!isMounted) return;
        const list = Array.isArray(data) ? data : data.stores || [];
        if (list.length > 0) {
          setStoreTags(
            list.slice(0, 10).map((s: any) => ({
              label: s.name,
              href: `/stores/${s.slug || s.id}`,
            }))
          );
        }
      })
      .catch(() => {});

    // Fetch dynamic banks
    fetch(`${BASE_URL}/banks?country_id=${cid}&limit=10`)
      .then((r) => r.json())
      .then((data) => {
        if (!isMounted) return;
        const list = data.banks || (Array.isArray(data) ? data : []);
        if (list.length > 0) {
          setBankTags(
            list.slice(0, 8).map((b: any) => ({
              label: b.name,
              href: `/banks/${b.slug || b.id}`,
            }))
          );
        }
      })
      .catch(() => {});

    // Fetch dynamic categories
    fetch(`${BASE_URL}/categories/directory?country_id=${cid}&limit=12`)
      .then((r) => r.json())
      .then((data) => {
        if (!isMounted) return;
        const list = Array.isArray(data) ? data : data.categories || [];
        if (list.length > 0) {
          setCategoryTags(
            list.slice(0, 10).map((c: any) => ({
              label: c.name,
              href: `/categories/${c.slug || c.id}`,
            }))
          );
        }
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, [country]);

  const cards: SiteMapCard[] = [
    {
      title: 'Home & Navigation',
      icon: 'home',
      links: [
        { label: 'Home Page', href: localeHref(country, '/') },
        { label: 'All Categories', href: localeHref(country, '/categories') },
        { label: 'All Stores', href: localeHref(country, '/stores') },
        { label: 'All Banks', href: localeHref(country, '/banks') },
        { label: 'All Cities', href: localeHref(country, '/cities') },
        { label: 'Festivals & Holidays', href: localeHref(country, '/festivals') },
        { label: 'Deals of the Day', href: localeHref(country, '/deals-of-the-day') },
        { label: 'About Us', href: localeHref(country, '/about') },
        { label: 'Contact Us', href: localeHref(country, '/contact') },
      ],
    },
    {
      title: 'Categories',
      icon: 'category',
      links: [{ label: 'Browse All Categories', href: localeHref(country, '/categories') }],
      tagsLabel: 'Live Categories',
      tags: categoryTags,
    },
    {
      title: 'Merchants & Stores',
      icon: 'storefront',
      links: [{ label: 'Browse All Stores', href: localeHref(country, '/stores') }],
      tagsLabel: 'Verified Merchants',
      tags: storeTags,
    },
    {
      title: 'Banks & Cards',
      icon: 'account_balance',
      links: [{ label: 'Browse All Banks', href: localeHref(country, '/banks') }],
      tagsLabel: 'Featured Banks',
      tags: bankTags,
    },
    {
      title: 'Special Pages',
      icon: 'auto_awesome',
      links: [
        { label: 'Coming Soon', href: localeHref(country, '/coming-soon') },
        { label: 'Submit a Deal', href: localeHref(country, '/submit-deal') },
        { label: 'Share Feedback', href: localeHref(country, '/feedback') },
        { label: 'System Maintenance', href: localeHref(country, '/maintenance') },
        { label: 'Download Mobile App', href: localeHref(country, '/app-download') },
      ],
      tagsLabel: 'Features',
      tags: [
        { label: 'Verified Coupons' },
        { label: 'Daily Deals' },
        { label: 'Instant Discounts' },
        { label: 'Student Savings' },
      ],
    },
    {
      title: 'Legal & Support',
      icon: 'gavel',
      links: [
        { label: 'Privacy Policy', href: localeHref(country, '/privacy') },
        { label: 'Terms of Service', href: localeHref(country, '/terms') },
        { label: 'Cookie Policy', href: localeHref(country, '/cookie-policy') },
        { label: 'GDPR Data Deletion Request', href: localeHref(country, '/gdpr-data-deletion') },
        { label: 'Affiliate Disclosure', href: localeHref(country, '/affiliate-disclosure') },
        { label: 'Frequently Asked Questions (FAQ)', href: localeHref(country, '/faq') },
      ],
    },
  ];

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'Sitemap' },
      ]}
    >
      {/* Hero Header */}
      <div className="relative overflow-hidden bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-5 md:px-7 md:py-6 shadow-xs mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="font-display font-black text-2xl md:text-3xl text-gray-900 dark:text-white tracking-tight">
              Site <span className="text-primary">Directory</span>
            </h1>
            <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-1 max-w-xl">
              Complete index of stores, coupons, categories, and shopping guides across DealQuest.
            </p>
          </div>
        </div>
      </div>

      {/* Masonry / Multi-column Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
        {cards.map((card) => (
          <SiteMapCardBlock key={card.title} card={card} country={country} />
        ))}
      </div>
    </PageShell>
  );
}
