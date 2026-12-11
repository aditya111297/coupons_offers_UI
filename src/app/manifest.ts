import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'DealQuest — Best Coupons, Exclusive Deals & Promo Codes',
    short_name: 'DealQuest',
    description: 'Discover verified discount coupons, promo codes, and daily offers across 2,500+ top online stores.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#2563eb',
    categories: ['shopping', 'lifestyle', 'finance'],
    icons: [
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
