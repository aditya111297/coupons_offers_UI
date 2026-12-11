import { Coupon, Store } from '@/shared/types';
import { slugify } from '@/shared/lib/slugify';

interface CouponTemplate {
  titleTpl: string;
  descTpl: string;
  isCoupon: boolean;
  codePrefix: string;
  terms: string[];
  discountPercent?: number;
  colorTheme: 'rose' | 'blue' | 'amber' | 'purple' | 'emerald' | 'coral';
  discountType: 'instant' | 'cashback' | 'free_shipping' | 'general';
  tier?: 'EXCLUSIVE' | 'FEATURED';
  isHotDeal?: boolean;
  isSale?: boolean;
  likes?: number;
}

const TEMPLATES: CouponTemplate[] = [
  {
    titleTpl: 'Flat {pct}% OFF at {store}',
    descTpl: 'Save big storewide at {store}. Valid on a wide range of products, no minimum order value.',
    isCoupon: true,
    codePrefix: 'SAVE',
    discountPercent: 28,
    colorTheme: 'rose',
    discountType: 'general',
    tier: 'EXCLUSIVE',
    likes: 728,
    terms: ['Valid for online orders only.', 'Cannot be combined with other offers.', 'Excludes gift cards.'],
  },
  {
    titleTpl: 'Extra {pct}% OFF On Your First Order',
    descTpl: 'New to {store}? Get an exclusive welcome discount on your very first purchase.',
    isCoupon: true,
    codePrefix: 'NEW',
    discountPercent: 41,
    colorTheme: 'blue',
    discountType: 'general',
    likes: 1813,
    terms: ['Valid for first-time customers only.', 'One use per account.', 'Minimum order value may apply.'],
  },
  {
    titleTpl: 'Up To {pct}% OFF Clearance Sale',
    descTpl: '{store} clearance sale is live — grab the best deals before they sell out.',
    isCoupon: false,
    codePrefix: 'CLR',
    discountPercent: 54,
    colorTheme: 'amber',
    discountType: 'general',
    likes: 1554,
    terms: ['No coupon code required — discount applied automatically at checkout.', 'While stocks last.'],
  },
  {
    titleTpl: 'Bank Offers: {pct}% Instant Discount',
    descTpl: 'Get instant savings on {store} when you pay with an eligible bank card.',
    isCoupon: true,
    codePrefix: 'BANK',
    discountPercent: 67,
    colorTheme: 'purple',
    discountType: 'instant',
    tier: 'FEATURED',
    isHotDeal: true,
    isSale: true,
    likes: 1956,
    terms: ['Valid on eligible bank cards only.', 'Maximum discount cap may apply.', 'Not valid on EMI transactions.'],
  },
  {
    titleTpl: 'Free Shipping + {pct}% Cashback',
    descTpl: 'Enjoy free delivery plus cashback on select orders. 7 days on {store} orders.',
    isCoupon: false,
    codePrefix: 'SHIP',
    discountPercent: 19,
    colorTheme: 'emerald',
    discountType: 'free_shipping',
    likes: 2748,
    terms: ['Cashback credited within 7 business days.', 'Valid across all locations.', 'No minimum order required.'],
  },
  {
    titleTpl: 'Buy More, Save {pct}% More',
    descTpl: 'The more you shop at {store}, the more you save with this tiered discount.',
    isCoupon: true,
    codePrefix: 'MORE',
    discountPercent: 32,
    colorTheme: 'coral',
    discountType: 'general',
    likes: 2737,
    terms: ['Discount tier depends on cart value.', 'Valid on select categories only.'],
  },
  {
    titleTpl: 'Festive Special: {pct}% Instant Discount',
    descTpl: 'Limited-time festive pricing across best-selling items at {store}.',
    isCoupon: true,
    codePrefix: 'FEST',
    discountPercent: 45,
    colorTheme: 'rose',
    discountType: 'instant',
    tier: 'FEATURED',
    likes: 1420,
    terms: ['Valid until stocks last.', 'Applicable on select SKUs.'],
  },
  {
    titleTpl: 'Flat {pct}% Cashback on UPI & Wallets',
    descTpl: 'Pay with digital wallets or UPI to earn guaranteed cashback on {store}.',
    isCoupon: false,
    codePrefix: 'CASH',
    discountPercent: 20,
    colorTheme: 'blue',
    discountType: 'cashback',
    likes: 980,
    terms: ['Cashback directly credited to wallet.', 'Valid once per user per week.'],
  },
  {
    titleTpl: 'Free Express Shipping On All Orders',
    descTpl: 'Get zero shipping fee and free expedited delivery on your next {store} cart.',
    isCoupon: false,
    codePrefix: 'FREE',
    discountPercent: 15,
    colorTheme: 'emerald',
    discountType: 'free_shipping',
    likes: 3120,
    terms: ['Applies automatically at checkout.', 'Valid on all domestic orders.'],
  },
  {
    titleTpl: 'Card Exclusive: Extra {pct}% Instant Discount',
    descTpl: 'Use leading credit and debit cards for instant checkout savings at {store}.',
    isCoupon: true,
    codePrefix: 'CARD',
    discountPercent: 35,
    colorTheme: 'purple',
    discountType: 'instant',
    likes: 2150,
    terms: ['Valid on credit/debit cards.', 'Terms and bank conditions apply.'],
  },
  {
    titleTpl: 'Flat {pct}% OFF App-Only Order',
    descTpl: 'Download the {store} app and unlock an app-exclusive discount.',
    isCoupon: true,
    codePrefix: 'APP',
    discountPercent: 50,
    colorTheme: 'amber',
    discountType: 'general',
    likes: 1650,
    terms: ['Valid only on the mobile app.', 'Not valid on the website.'],
  },
  {
    titleTpl: 'Mega Season Sale: Up to {pct}% Cashback',
    descTpl: 'Huge price drops across popular {store} collections with additional cashback.',
    isCoupon: false,
    codePrefix: 'MEGA',
    discountPercent: 60,
    colorTheme: 'coral',
    discountType: 'cashback',
    tier: 'EXCLUSIVE',
    likes: 2840,
    terms: ['Valid for all customers.', 'Cashback credited within 48 hours.'],
  },
];

const TRUST_LEVELS: Coupon['trust'][] = ['VERIFIED', 'TRUSTED', 'POPULAR'];
const BANKS = ['HDFC Bank', 'SBI', 'Axis Bank', undefined];

function buildCoupon(
  store: Store,
  categoryName: string,
  index: number
): Coupon {
  const template = TEMPLATES[index % TEMPLATES.length];
  const discountPercent = template.discountPercent ?? (10 + ((index * 13 + store.name.length * 3) % 61));
  const trust = TRUST_LEVELS[index % TRUST_LEVELS.length];
  const tier: Coupon['tier'] = template.tier ?? (index % 7 === 0 ? 'EXCLUSIVE' : index % 3 === 0 ? 'FEATURED' : undefined);
  const bank = template.codePrefix === 'BANK' ? BANKS[index % 3] : undefined;
  const postedHoursAgo = 1 + index;
  const likes = template.likes ?? (30 + ((index * 41 + store.name.length * 7) % 470));
  const daysLeft = 1 + ((index * 3 + store.name.length) % 13);

  // Deterministic code generation with friendly last digit
  const codeSuffix = template.isCoupon ? (index === 0 ? '3' : index === 1 ? '1' : index === 3 ? '7' : index === 5 ? '2' : String(discountPercent)) : undefined;
  const code = template.isCoupon ? `${template.codePrefix}${codeSuffix}` : undefined;

  return {
    id: `${slugify(store.name)}-${index}`,
    storeName: store.name,
    storeLogo: store.logo,
    storeSlug: slugify(store.name),
    storeUrl: store.url || (slugify(store.name) === 'amazon' ? 'https://www.amazon.in/' : `https://www.${slugify(store.name)}.com`),
    categoryName,
    categorySlug: slugify(categoryName),
    bank,
    discountPercent,
    tier,
    trust,
    title: template.titleTpl.replace(/\{store\}/g, store.name).replace(/\{pct\}/g, String(discountPercent)),
    description: template.descTpl.replace(/\{store\}/g, store.name).replace(/\{pct\}/g, String(discountPercent)),
    tags: [store.category, bank ? bank : 'No Minimum Order'].filter(Boolean) as string[],
    isCoupon: template.isCoupon,
    code,
    postedHoursAgo,
    likes,
    daysLeft,
    terms: template.terms,
    colorTheme: template.colorTheme,
    discountType: template.discountType,
    isHotDeal: template.isHotDeal,
    isSale: template.isSale,
  };
}

export function generateCouponsForStore(store: Store, categoryName?: string, count = 12): Coupon[] {
  return Array.from({ length: count }, (_, i) => buildCoupon(store, categoryName ?? store.category, i));
}

export function generateCouponsForCategory(categoryName: string, stores: Store[], perStore = 2): Coupon[] {
  const coupons: Coupon[] = [];
  stores.forEach((store, storeIdx) => {
    for (let i = 0; i < perStore; i++) {
      coupons.push(buildCoupon(store, categoryName, storeIdx * perStore + i));
    }
  });
  return coupons;
}

export function getStoresForCategory(categoryName: string, allStores: Store[]): Store[] {
  const catFirstWord = categoryName.toLowerCase().split(/[\s&]+/)[0];
  const matched = allStores.filter((s) => {
    const scLower = s.category.toLowerCase();
    return scLower === 'everything' || scLower.includes(catFirstWord) || catFirstWord.includes(scLower);
  });
  return matched.length >= 3 ? matched : allStores.slice(0, 6);
}
