import { DEFAULT_COUNTRY, isSupportedCountry, SUPPORTED_COUNTRY_CODES } from '@/shared/data/countries';

/**
 * Constructs a localized path prefixed with the country code (e.g. '/in/stores/amazon').
 * Defensively cleans and normalizes invalid or undefined country codes, rogue
 * '/undefined' path segments, and duplicate locale prefixes.
 */
export function localeHref(country?: string | null, path?: string | null): string {
  // 1. Normalize country code
  let safeCountry = (country || '').trim().toLowerCase();
  if (!safeCountry || safeCountry === 'undefined' || safeCountry === 'null') {
    safeCountry = DEFAULT_COUNTRY;
  }
  if (!isSupportedCountry(safeCountry) && !/^[a-z]{2}$/.test(safeCountry)) {
    safeCountry = DEFAULT_COUNTRY;
  }

  // 2. Normalize path
  if (!path) {
    return `/${safeCountry}`;
  }

  let cleanPath = path.trim();
  if (!cleanPath.startsWith('/')) {
    cleanPath = `/${cleanPath}`;
  }

  // 3. Remove any rogue leading /undefined segments (e.g. "/undefined/stores/amazon")
  while (cleanPath.startsWith('/undefined/') || cleanPath === '/undefined') {
    cleanPath = cleanPath.slice('/undefined'.length);
    if (!cleanPath.startsWith('/')) {
      cleanPath = `/${cleanPath}`;
    }
  }

  // 4. Strip duplicate or preexisting country prefixes (e.g. "/in/stores/amazon" or "/in")
  const firstSeg = cleanPath.split('/')[1]?.toLowerCase() ?? '';
  if (firstSeg && (SUPPORTED_COUNTRY_CODES.includes(firstSeg) || isSupportedCountry(firstSeg))) {
    if (cleanPath === `/${firstSeg}`) {
      return `/${safeCountry}`;
    }
    if (cleanPath.startsWith(`/${firstSeg}/`)) {
      cleanPath = cleanPath.slice(firstSeg.length + 1); // retains leading '/'
    }
  }

  // Check again in case a nested rogue /undefined was following the country prefix (e.g. "/in/undefined/stores")
  while (cleanPath.startsWith('/undefined/') || cleanPath === '/undefined') {
    cleanPath = cleanPath.slice('/undefined'.length);
    if (!cleanPath.startsWith('/')) {
      cleanPath = `/${cleanPath}`;
    }
  }

  if (cleanPath === '/' || cleanPath === '') {
    return `/${safeCountry}`;
  }

  // Handle hash anchor targets like "/#todays-deals" -> "/in#todays-deals"
  if (cleanPath.startsWith('/#')) {
    return `/${safeCountry}${cleanPath.slice(1)}`;
  }

  return `/${safeCountry}${cleanPath}`;
}
