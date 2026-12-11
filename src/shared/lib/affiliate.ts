/**
 * Affiliate & Coupon Tracking URL Builder
 * Appends official affiliate tags, coupon codes, and campaign UTM parameters
 * to merchant destination URLs.
 */
export function buildAffiliateUrl(
  rawUrl: string,
  couponCode?: string,
  storeSlug?: string,
  country: string = 'in'
): string {
  if (!rawUrl || rawUrl === '#') return '#';

  try {
    const url = new URL(rawUrl);
    const slug = (storeSlug || '').toLowerCase();
    const c = (country || 'in').toLowerCase();

    // 1. Merchant-specific Associate / Affiliate Tracking Tags
    if (slug.includes('amazon') || url.hostname.includes('amazon')) {
      const amazonTag =
        c === 'uk' ? 'dealquest-uk-21' : c === 'us' ? 'dealquest-us-20' : 'dealquest-in-21';
      url.searchParams.set('tag', amazonTag);
      url.searchParams.set('ascsubtag', 'dealquest');
    } else if (slug.includes('flipkart') || url.hostname.includes('flipkart')) {
      url.searchParams.set('affid', 'dealquest');
      if (couponCode) url.searchParams.set('affExtParam1', couponCode.trim());
    } else if (slug.includes('myntra') || url.hostname.includes('myntra')) {
      url.searchParams.set('affId', 'dealquest');
    } else {
      url.searchParams.set('ref', 'dealquest');
      url.searchParams.set('affid', 'dealquest');
    }

    // 2. Standard UTM attribution
    url.searchParams.set('utm_source', 'dealquest');
    url.searchParams.set('utm_medium', 'affiliate');
    url.searchParams.set('utm_campaign', 'dealquest_coupons');

    // 3. Coupon Promo Code Parameters carried in URL
    if (couponCode && couponCode.trim()) {
      const cleanCode = couponCode.trim();
      url.searchParams.set('coupon', cleanCode);
      url.searchParams.set('coupon_code', cleanCode);
      url.searchParams.set('promo', cleanCode);
      url.searchParams.set('code', cleanCode);
    }

    return url.toString();
  } catch {
    const sep = rawUrl.includes('?') ? '&' : '?';
    const params = new URLSearchParams();
    params.set('ref', 'dealquest');
    params.set('utm_source', 'dealquest');
    params.set('utm_medium', 'affiliate');
    if (couponCode && couponCode.trim()) {
      const clean = couponCode.trim();
      params.set('coupon', clean);
      params.set('coupon_code', clean);
      params.set('promo', clean);
    }
    return `${rawUrl}${sep}${params.toString()}`;
  }
}

