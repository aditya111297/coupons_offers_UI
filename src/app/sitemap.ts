import { MetadataRoute } from 'next';
import { SUPPORTED_COUNTRY_CODES } from '@/shared/data/countries';

const SECTIONS = ['', '/categories', '/stores', '/banks', '/cities', '/festivals', '/privacy', '/terms'];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://dealquest.com';
  const currentDate = new Date();

  return SUPPORTED_COUNTRY_CODES.flatMap((country) =>
    SECTIONS.map((section) => ({
      url: `${baseUrl}/${country}${section}`,
      lastModified: currentDate,
      changeFrequency: (section === '' ? 'always' : 'daily') as 'always' | 'daily',
      priority: section === '' ? 1.0 : 0.8,
    }))
  );
}
