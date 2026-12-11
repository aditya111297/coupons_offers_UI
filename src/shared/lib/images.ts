/**
 * Central resolver for the public/images layout:
 *   public/images/common/{stores,badges,avatars,logos}/...   -> same for every country
 *   public/images/countries/{country}/{categories,banks,cities,festivals}/... -> locale-specific
 */

export type CountrySection = 'categories' | 'banks' | 'cities' | 'festivals' | 'stores';

export function commonImage(section: 'stores' | 'badges' | 'avatars' | 'logos', file: string): string {
  return `/images/common/${section}/${file}`;
}

export function countryImage(country: string, section: CountrySection, file: string): string {
  return `/images/countries/${country}/${section}/${file}`;
}
