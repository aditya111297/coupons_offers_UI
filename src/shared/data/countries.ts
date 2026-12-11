import { Country } from '@/shared/types';
import { setDynamicCountryIds } from '@/shared/lib/countryId';

export const DEFAULT_COUNTRY = 'in';

export const SUPPORTED_COUNTRIES: Country[] = [
  { id: 2, code: 'in', name: 'India', flag: '🇮🇳', currency: 'INR', currencySymbol: '₹' },
  { id: 3, code: 'us', name: 'United States', flag: '🇺🇸', currency: 'USD', currencySymbol: '$' },
  { id: 4, code: 'uk', name: 'United Kingdom', flag: '🇬🇧', currency: 'GBP', currencySymbol: '£' },
  { id: 5, code: 'ca', name: 'Canada', flag: '🇨🇦', currency: 'CAD', currencySymbol: 'C$' },
  { id: 6, code: 'au', name: 'Australia', flag: '🇦🇺', currency: 'AUD', currencySymbol: 'A$' },
  { id: 7, code: 'de', name: 'Germany', flag: '🇩🇪', currency: 'EUR', currencySymbol: '€' },
  { id: 8, code: 'ae', name: 'UAE', flag: '🇦🇪', currency: 'AED', currencySymbol: 'AED' },
  { id: 9, code: 'sg', name: 'Singapore', flag: '🇸🇬', currency: 'SGD', currencySymbol: 'S$' },
];

export const SUPPORTED_COUNTRY_CODES = SUPPORTED_COUNTRIES.map((c) => c.code);

const CURRENCY_BY_SLUG: Record<string, { currency: string; currencySymbol: string }> = {
  in: { currency: 'INR', currencySymbol: '₹' },
  us: { currency: 'USD', currencySymbol: '$' },
  uk: { currency: 'GBP', currencySymbol: '£' },
  gb: { currency: 'GBP', currencySymbol: '£' },
  ca: { currency: 'CAD', currencySymbol: 'C$' },
  au: { currency: 'AUD', currencySymbol: 'A$' },
  de: { currency: 'EUR', currencySymbol: '€' },
  ae: { currency: 'AED', currencySymbol: 'AED' },
  sg: { currency: 'SGD', currencySymbol: 'S$' },
};

const CURRENCY_BY_ID: Record<number, { currency: string; currencySymbol: string }> = {
  1: { currency: 'USD', currencySymbol: '$' },
  2: { currency: 'INR', currencySymbol: '₹' },
  3: { currency: 'GBP', currencySymbol: '£' },
  4: { currency: 'CAD', currencySymbol: 'C$' },
  5: { currency: 'AUD', currencySymbol: 'A$' },
  6: { currency: 'EUR', currencySymbol: '€' },
  7: { currency: 'AED', currencySymbol: 'AED' },
  8: { currency: 'SGD', currencySymbol: 'S$' },
};

const dynamicCountriesRegistry = new Map<string, Country>(
  SUPPORTED_COUNTRIES.map((c) => [c.code.toLowerCase(), c])
);

export function mapApiCountry(raw: any): Country {
  const slug = String(raw?.url_slug || raw?.code || 'in').toLowerCase().trim();
  const curr =
    CURRENCY_BY_SLUG[slug] ||
    (typeof raw?.default_currency_id === 'number' ? CURRENCY_BY_ID[raw.default_currency_id] : undefined) ||
    { currency: 'USD', currencySymbol: '$' };

  return {
    id: typeof raw?.id === 'number' ? raw.id : undefined,
    code: slug,
    name: raw?.name || slug.toUpperCase(),
    flag: raw?.flag_emoji || '🌐',
    flagUrl: raw?.flag_url || undefined,
    currency: raw?.currency || curr.currency,
    currencySymbol: raw?.currency_symbol || raw?.currencySymbol || curr.currencySymbol,
  };
}

export function registerDynamicCountries(countries: Country[]): void {
  if (!Array.isArray(countries) || countries.length === 0) return;
  for (const c of countries) {
    const key = c.code.toLowerCase();
    dynamicCountriesRegistry.set(key, c);
  }
  setDynamicCountryIds(countries.map((c) => ({ id: c.id, url_slug: c.code, code: c.code })));
}

let cachedCountries: Country[] | null = null;
let cachedAt = 0;
const CACHE_TTL_MS = 60_000;

export async function fetchCountries(): Promise<Country[]> {
  const now = Date.now();
  if (cachedCountries && now - cachedAt < CACHE_TTL_MS) {
    return cachedCountries;
  }

  try {
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
    const res = await fetch(`${apiBase}/countries`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('Failed to fetch countries');
    const json = await res.json();
    const rawList = Array.isArray(json) ? json : Array.isArray(json?.data) ? json.data : [];
    const active = rawList.filter((c: any) => !c?.status || c.status === 'active');
    if (active.length > 0) {
      const mapped = active.map(mapApiCountry);
      cachedCountries = mapped;
      cachedAt = now;
      registerDynamicCountries(mapped);
      return mapped;
    }
  } catch {
    // Fall back to known registry on transient error
  }

  return Array.from(dynamicCountriesRegistry.values());
}

export function isSupportedCountry(code: string): boolean {
  if (!code) return false;
  return dynamicCountriesRegistry.has(code.toLowerCase());
}

export function getCountry(code?: string, list?: Country[]): Country {
  const normalizedCode = code?.toLowerCase?.() ?? '';
  const source = list && list.length > 0 ? list : Array.from(dynamicCountriesRegistry.values());
  return source.find((c) => c.code.toLowerCase() === normalizedCode) ?? source[0] ?? SUPPORTED_COUNTRIES[0];
}
