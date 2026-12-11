import { fetchWithRetry } from '@/shared/lib/api';

export interface LandingAllPayload {
  hero?: any[];
  hero_side_cards?: any[];
  popular_offers?: any[];
  stores?: any[];
  featured_store?: any;
  todays_top_offers?: any[];
  deals_of_day?: any[];
  trending_categories?: any[];
  trending_insights?: any[];
  deal_collections?: any[];
  testimonials?: any[];
}

const inflightByCountry = new Map<number, Promise<LandingAllPayload | null>>();
const cacheByCountry = new Map<number, { data: LandingAllPayload; ts: number }>();
const CLIENT_TTL_MS = 15_000;

/**
 * Deduplicates concurrent landing-section fetches across all 9 landing components
 * into a single /landing-manager/all request per country, avoiding Lambda/DB contention.
 */
export async function getLandingAll(countryId: number): Promise<LandingAllPayload | null> {
  const cached = cacheByCountry.get(countryId);
  if (cached && Date.now() - cached.ts < CLIENT_TTL_MS) {
    return cached.data;
  }

  const existing = inflightByCountry.get(countryId);
  if (existing) {
    return existing;
  }

  const req = (async (): Promise<LandingAllPayload | null> => {
    try {
      const res = await fetchWithRetry(
        `/landing-manager/all?country_id=${countryId}&include_inactive=false`,
        { cache: 'no-store' },
        2,
        15000
      );
      if (!res.ok) return null;
      const json = (await res.json()) as LandingAllPayload;
      if (json && typeof json === 'object') {
        cacheByCountry.set(countryId, { data: json, ts: Date.now() });
        return json;
      }
      return null;
    } catch {
      return null;
    } finally {
      inflightByCountry.delete(countryId);
    }
  })();

  inflightByCountry.set(countryId, req);
  return req;
}
