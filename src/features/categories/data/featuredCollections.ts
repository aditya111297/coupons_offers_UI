import { FeaturedCollection } from "@/shared/types";

export const FEATURED_COLLECTIONS: FeaturedCollection[] = [
  {
    id: 'smart-home',
    title: 'Smart Home Deals',
    subtitle: 'Automate your home. Smart plugs, lights, and security cameras.',
    discount: 'Up to 60% OFF',
    tag: 'Featured',
    tagColor: 'bg-white/20 text-white',
    gradient: 'from-indigo-600 to-purple-700',
    icon: 'ac_unit',
    couponsCount: '45+ Coupons',
    href: '#'
  },
  {
    id: 'beauty-edit',
    title: 'Beauty Edit',
    subtitle: 'Luxury skincare, trending lip shades & top fragrance deals.',
    discount: 'Flat 40% OFF',
    tag: 'Love is in the air',
    tagColor: 'bg-white/20 text-white',
    gradient: 'from-pink-500 to-rose-600',
    icon: 'favorite',
    couponsCount: '60+ Coupons',
    href: '#'
  },
  {
    id: 'fitness-outdoors',
    title: 'Fitness & Outdoors',
    subtitle: 'Activewear, gym gear, and trail essentials from top brands.',
    discount: 'Up to 50% OFF',
    tag: 'Prepare Early',
    tagColor: 'bg-white/20 text-white',
    gradient: 'from-amber-500 to-orange-600',
    icon: 'wb_sunny',
    couponsCount: '35+ Coupons',
    href: '#'
  }
];
