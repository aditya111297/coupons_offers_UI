import { Coupon, Store } from '@/shared/types';
import { getStores } from '@/features/stores/data/stores';
import { generateCouponsForStore } from '@/shared/data/coupons';
import { slugify } from '@/shared/lib/slugify';

// Specialized festival / flagship offer definition matching the reference screenshot
const FLAGSHIP_AMAZON_COUPON: Coupon = {
  id: 'amazon-great-indian-festival',
  storeName: 'Amazon',
  storeLogo: '/images/common/stores/amazon_in_circle.svg',
  storeSlug: 'amazon',
  categoryName: 'Electronics & Shopping',
  categorySlug: 'electronics',
  discountPercent: 80,
  tier: 'EXCLUSIVE',
  trust: 'VERIFIED',
  title: 'Amazon Great Indian Festival (Diwali Edition) - Up To 80% OFF + 10% (HDFC Bank Discounts)',
  description: 'Your Offer Has Been Activated On The Website Already. Enjoy massive festive price drops across tech, fashion, home essentials, and bank bonuses.',
  tags: ['Diwali Edition', 'HDFC Bank', 'Everything'],
  isCoupon: false,
  postedHoursAgo: 2,
  likes: 2480,
  daysLeft: 26,
  badgeTag: 'GREAT INDIAN FESTIVAL',
  userEligibility: 'New User',
  expiryDate: 'Nov 30, 2026 (MON)',
  storeUrl: 'https://www.amazon.in/',
  usesToday: 103,
  terms: [
    'Avail up to 40% OFF on Mobiles and Accessories. Choose from top brands like OnePlus, iPhone, Mi, Samsung, Redmi, and 20 other big players. Enjoy Amazon Exclusives and new launches!',
    'Enjoy up to 80% OFF on Electronics from 350+ brands like HP, Dell, Samsung, Canon, Asus, Sennheiser, Bose, Boat, JBL, and many others at no-cost EMI and exchange offers.',
    'Get up to 80% OFF on Home, Kitchen & Outdoor from 200+ brands like French Connection, Sleepwell, Spaces, Milton, Prestige, and more.',
    'Save up to 70% on Everyday Needs with additional subscribe and save perks.',
    'Grab Fashion and Beauty @80% OFF from top brands like U.S. Polo Assn, Olay, Caprese, Redtape, L\'oreal, Dove, United Colors of Benetton, Puma, and more.',
    'Get up to 55% OFF on TVs and large appliances with a brand warranty, scheduled delivery, and installation. Avail up to Rs 4040 on exchange and enjoy your purchase at no cost EMI. Brands like IFB, TCL, Whirlpool, Sony, Haier, and so on.',
    'Get up to 65% Off on Smart TVs and Appliances. Choose from brands like Samsung, Redmi, Sony, Acer, LG, Hisense, and more.',
    'Get up to 80% Off on Headphones, Smartwatches & more accessories.',
    'Avail of up to 70% OFF on Books, Toys, Grooming, and personal care essentials.',
    'Get an instant 10% discount on payment through HDFC bank credit card and credit card EMI.',
    '35% cashback up to Rs 150 on your first order via Amazon Pay UPI.',
  ],
  colorTheme: 'blue',
  discountType: 'instant',
  isHotDeal: true,
  isSale: true,
};

/**
 * Generate rich, realistic terms and conditions for any store coupon
 */
function buildDetailedTerms(coupon: Coupon, store: Store): string[] {
  if (coupon.terms && coupon.terms.length >= 6) {
    return coupon.terms;
  }

  const baseTerms = coupon.terms || [];
  const pct = coupon.discountPercent || 25;
  const storeName = store.name;

  const generated = [
    `Avail up to ${pct}% OFF on select categories storewide at ${storeName}. Choose from trending collections and verified catalog items.`,
    `Enjoy instant checkout deduction on eligible orders with verified validity throughout this promotional window.`,
    `Get up to ${Math.min(pct + 15, 85)}% OFF on clearance inventory and seasonal special deals while stocks last.`,
    `Valid for ${coupon.userEligibility || 'all registered users'} completing transactions online on ${storeName}.`,
    `Cannot be clubbed with unverified third-party gift vouchers or unauthorized referral promotions.`,
    `Refunds and cancellations are subject to standard ${storeName} return policies and terms of service.`,
    `In case of payment through partnered credit or debit cards, additional instant bank discount may apply.`,
    `DealQuest hand-tests and verifies this voucher daily to ensure 100% active operational status.`,
  ];

  // Merge existing terms first, then append generated ones up to 10
  const combined = [...baseTerms];
  for (const t of generated) {
    if (!combined.includes(t)) {
      combined.push(t);
    }
    if (combined.length >= 10) break;
  }

  return combined;
}

/**
 * Formats a valid till date deterministically
 */
export function formatValidTillDate(daysLeft: number): string {
  // Return formatted date string e.g. "Nov 30, 2026 (MON)"
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  const baseDate = new Date(2026, 10, 4); // Nov 4, 2026
  baseDate.setDate(baseDate.getDate() + Math.max(daysLeft, 7));

  const monthName = months[baseDate.getMonth()];
  const day = baseDate.getDate();
  const year = baseDate.getFullYear();
  const dayOfWeek = daysOfWeek[baseDate.getDay()];

  return `${monthName} ${day}, ${year} (${dayOfWeek})`;
}

/**
 * Derives user eligibility label based on title / description
 */
export function deriveUserEligibility(title: string, desc: string): string {
  const text = `${title} ${desc}`.toLowerCase();
  if (text.includes('first order') || text.includes('new to') || text.includes('welcome')) {
    return 'New User';
  }
  if (text.includes('student')) {
    return 'Students Special';
  }
  if (text.includes('app-only') || text.includes('app order')) {
    return 'App Users';
  }
  if (text.includes('bank') || text.includes('card')) {
    return 'Card Holders';
  }
  return 'All Users';
}

/**
 * Derives badge / tag label
 */
export function deriveBadgeTag(coupon: Coupon, store: Store): string {
  if (coupon.badgeTag) return coupon.badgeTag;
  if (coupon.title.toLowerCase().includes('great indian') || coupon.title.toLowerCase().includes('diwali')) {
    return 'GREAT INDIAN FESTIVAL';
  }
  if (coupon.tier === 'EXCLUSIVE') {
    return 'EXCLUSIVE OFFER';
  }
  if (coupon.tier === 'FEATURED') {
    return 'FEATURED PROMO';
  }
  if (coupon.isHotDeal) {
    return 'HOT SEASONAL DEAL';
  }
  return `${store.name.toUpperCase()} SPECIAL`;
}

/**
 * Find or build a coupon by slug or ID
 */
export function getCouponBySlug(slug: string, country: string): { coupon: Coupon; store: Store } {
  const allStores = getStores(country);
  const normalizedSlug = (slug || '').toLowerCase().trim();

  // 1. Direct match for Flagship Amazon Great Indian Festival
  if (
    normalizedSlug === 'amazon-great-indian-festival' ||
    normalizedSlug === 'amazon-diwali' ||
    normalizedSlug === 'great-indian-festival' ||
    normalizedSlug === 'diwali-edition'
  ) {
    const amazonStore = allStores.find((s) => s.id === 'in-amazon' || slugify(s.name) === 'amazon') || allStores[0];
    return {
      coupon: {
        ...FLAGSHIP_AMAZON_COUPON,
        storeLogo: amazonStore.logo,
        storeUrl: amazonStore.url || 'https://www.amazon.in/',
      },
      store: amazonStore,
    };
  }

  // 2. Scan all store coupons to find exact id or title match
  for (const store of allStores) {
    const storeCoupons = generateCouponsForStore(store);
    const matched = storeCoupons.find(
      (c) => c.id === normalizedSlug || slugify(c.title) === normalizedSlug || slugify(c.id) === normalizedSlug
    );

    if (matched) {
      const eligibility = deriveUserEligibility(matched.title, matched.description);
      const expiry = formatValidTillDate(matched.daysLeft);
      const tag = deriveBadgeTag(matched, store);
      const uses = (matched.likes % 120) + 30;

      const enriched: Coupon = {
        ...matched,
        badgeTag: tag,
        userEligibility: eligibility,
        expiryDate: expiry,
        storeUrl: store.url || `https://www.${slugify(store.name)}.com`,
        usesToday: uses,
        terms: buildDetailedTerms(matched, store),
      };

      return { coupon: enriched, store };
    }
  }

  // 3. Check if slug matches a store name (e.g. "amazon", "flipkart-sale", "myntra-0")
  const storeMatch = allStores.find((s) => {
    const sSlug = slugify(s.name);
    return normalizedSlug === sSlug || normalizedSlug.startsWith(`${sSlug}-`) || normalizedSlug.includes(sSlug);
  }) || allStores[0];

  // Try to parse index from slug (e.g. "amazon-2" -> 2)
  const indexMatch = normalizedSlug.match(/-(\d+)$/);
  const couponIndex = indexMatch ? parseInt(indexMatch[1], 10) : 0;

  const generated = generateCouponsForStore(storeMatch, storeMatch.category, 12);
  const selectedCoupon = generated[couponIndex % generated.length] || generated[0];

  const eligibility = deriveUserEligibility(selectedCoupon.title, selectedCoupon.description);
  const expiry = formatValidTillDate(selectedCoupon.daysLeft);
  const tag = deriveBadgeTag(selectedCoupon, storeMatch);
  const uses = (selectedCoupon.likes % 120) + 30;

  const enrichedCoupon: Coupon = {
    ...selectedCoupon,
    badgeTag: tag,
    userEligibility: eligibility,
    expiryDate: expiry,
    storeUrl: storeMatch.url || `https://www.${slugify(storeMatch.name)}.com`,
    usesToday: uses,
    terms: buildDetailedTerms(selectedCoupon, storeMatch),
  };

  return { coupon: enrichedCoupon, store: storeMatch };
}

/**
 * Get related coupons for the right sidebar matching the screenshot:
 * - Croma (FLAT 35% OFF)
 * - Students Special (STUDENTS SPECIAL)
 * - Samsung (SITEWIDE OFF)
 */
export function getRelatedCoupons(currentCoupon: Coupon, country: string, count = 3): Coupon[] {
  const allStores = getStores(country);
  const related: Coupon[] = [];

  // Preset realistic related items aligned with the reference design
  const cromaStore = allStores.find((s) => slugify(s.name) === 'croma') || {
    id: 'croma',
    name: 'Croma',
    logo: '/images/common/stores/croma.svg',
    category: 'Electronics',
    offersCount: 45,
    maxCashback: '35% OFF',
    url: 'https://www.croma.com/',
  };

  const samsungStore = allStores.find((s) => slugify(s.name) === 'samsung') || {
    id: 'samsung',
    name: 'Samsung',
    logo: '/images/common/stores/samsung.svg',
    category: 'Electronics',
    offersCount: 50,
    maxCashback: '50% OFF',
    url: 'https://www.samsung.com/in/',
  };

  // Card 1: FLAT 35% OFF
  related.push({
    id: `${slugify(cromaStore.name)}-festival-dreams`,
    storeName: cromaStore.name,
    storeLogo: cromaStore.logo,
    storeSlug: slugify(cromaStore.name),
    categoryName: 'Electronics',
    categorySlug: 'electronics',
    discountPercent: 35,
    tier: 'FEATURED',
    trust: 'VERIFIED',
    title: 'Festival Of Dreams: Flat 35% OFF On Selected Electronics & Appliances',
    description: 'Save 35% on smart home gear, audio, and large kitchen appliances with free doorstep delivery.',
    tags: ['Electronics', 'Festival Sale'],
    isCoupon: false,
    postedHoursAgo: 3,
    likes: 103,
    daysLeft: 18,
    badgeTag: 'FLAT 35% OFF',
    userEligibility: 'All Users',
    expiryDate: 'Nov 30, 2026 (MON)',
    storeUrl: cromaStore.url || 'https://www.croma.com/',
    usesToday: 103,
    terms: ['Valid on selected electronics & appliances.', 'Available online and in-store.'],
    colorTheme: 'blue',
  });

  // Card 2: STUDENTS SPECIAL
  related.push({
    id: `${slugify(samsungStore.name)}-student-special`,
    storeName: samsungStore.name,
    storeLogo: samsungStore.logo,
    storeSlug: slugify(samsungStore.name),
    categoryName: 'Electronics',
    categorySlug: 'electronics',
    discountPercent: 40,
    tier: 'EXCLUSIVE',
    trust: 'VERIFIED',
    title: 'Student Special - Up To 40% OFF + Flat 5% OFF | Extra 10% OFF',
    description: 'Verified student discounts on Galaxy laptops, tablets, and smartphone accessories.',
    tags: ['Education', 'Galaxy Tech'],
    isCoupon: true,
    code: 'STUDENT40',
    postedHoursAgo: 5,
    likes: 55,
    daysLeft: 22,
    badgeTag: 'STUDENTS SPECIAL',
    userEligibility: 'Students Special',
    expiryDate: 'Nov 30, 2026 (MON)',
    storeUrl: samsungStore.url || 'https://www.samsung.com/in/',
    usesToday: 55,
    terms: ['Valid with active student ID verification.', 'Extra 10% off on credit cards.'],
    colorTheme: 'purple',
  });

  // Card 3: SITEWIDE OFF
  related.push({
    id: `${slugify(samsungStore.name)}-sitewide-exchange`,
    storeName: samsungStore.name,
    storeLogo: samsungStore.logo,
    storeSlug: slugify(samsungStore.name),
    categoryName: 'Electronics',
    categorySlug: 'electronics',
    discountPercent: 50,
    tier: 'FEATURED',
    trust: 'VERIFIED',
    title: 'Mega Sitewide Deal - Save Up to 50% + Rs 7500 Exchange Bonus On Your Orders',
    description: 'Upgrade your tech with guaranteed exchange valuation and up to 50% checkout discount.',
    tags: ['Sitewide', 'Exchange Offer'],
    isCoupon: false,
    postedHoursAgo: 6,
    likes: 32,
    daysLeft: 14,
    badgeTag: 'SITEWIDE OFF',
    userEligibility: 'All Users',
    expiryDate: 'Nov 30, 2026 (MON)',
    storeUrl: samsungStore.url || 'https://www.samsung.com/in/',
    usesToday: 32,
    terms: ['Exchange bonus calculated during checkout.', 'Instant credit available on select cards.'],
    colorTheme: 'emerald',
  });

  // If the current coupon happens to match one of the presets, add another store coupon so all items are distinct
  const filtered = related.filter((c) => c.id !== currentCoupon.id);

  if (filtered.length < count) {
    const storeCoupons = generateCouponsForStore(allStores[1] || allStores[0], undefined, 4);
    for (const sc of storeCoupons) {
      if (sc.id !== currentCoupon.id && !filtered.some((f) => f.id === sc.id)) {
        filtered.push({
          ...sc,
          badgeTag: `FLAT ${sc.discountPercent}% OFF`,
          usesToday: (sc.likes % 80) + 20,
        });
      }
      if (filtered.length >= count) break;
    }
  }

  return filtered.slice(0, count);
}
