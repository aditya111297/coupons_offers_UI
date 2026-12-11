/**
 * Country ID mapping utility.
 * Synchronizes mapping of country URL slugs ('in', 'us', 'uk', 'ca', ...) to backend integer IDs.
 */
export const COUNTRY_ID_MAP: Record<string, number> = {
  in: 2,
  us: 3,
  uk: 4,
  gb: 4,
  ca: 5,
  au: 6,
  de: 7,
  ae: 8,
  sg: 9,
};

export function setDynamicCountryIds(
  countries: Array<{ id?: number; code?: string; url_slug?: string }>
): void {
  for (const c of countries) {
    if (typeof c.id !== 'number') continue;
    if (c.url_slug) COUNTRY_ID_MAP[c.url_slug.toLowerCase()] = c.id;
    if (c.code) COUNTRY_ID_MAP[c.code.toLowerCase()] = c.id;
  }
}

export function getCountryId(country: string): number {
  const key = (country || '').toLowerCase().trim();
  return COUNTRY_ID_MAP[key] ?? 2;
}

