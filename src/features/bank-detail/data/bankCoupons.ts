import { Bank, Coupon, Store } from '@/shared/types';
import { slugify } from '@/shared/lib/slugify';

export function generateCouponsForBank(bank: Bank, stores: Store[], count = 8): Coupon[] {
  const prefix = bank.name.replace(/[^a-zA-Z]/g, '').slice(0, 4).toUpperCase() || 'BANK';
  const sampleStores = stores.length > 0 ? stores : [
    { id: 'amazon', name: 'Amazon', logo: '/images/common/stores/Amazon_logo.svg', category: 'Everything', offersCount: 30, maxCashback: '10%' },
    { id: 'flipkart', name: 'Flipkart', logo: '/images/common/stores/Flipkart_logo.svg', category: 'Everything', offersCount: 25, maxCashback: '10%' },
    { id: 'myntra', name: 'Myntra', logo: '/images/common/stores/myntra.svg', category: 'Fashion', offersCount: 20, maxCashback: '8%' },
    { id: 'makemytrip', name: 'MakeMyTrip', logo: '/images/common/stores/default.svg', category: 'Travel', offersCount: 15, maxCashback: '12%' },
  ];

  const templates = [
    {
      titleTpl: `Flat 15% Instant Discount on Electronics with ${bank.name}`,
      descTpl: `Valid on ${bank.name} credit card transactions above ₹5,000 on smartphones, laptops & smart appliances at {store}.`,
      code: `${prefix}15OFF`,
      isCoupon: true,
      cardType: 'Credit Card',
      discountPercent: 15,
      colorTheme: 'blue' as const,
      tier: 'EXCLUSIVE' as const,
    },
    {
      titleTpl: `Extra ₹500 Cashback on Grocery & Supermarket Orders`,
      descTpl: `Pay with ${bank.name} debit card for minimum basket size ₹1,500 on groceries & daily essentials at {store}.`,
      code: `${prefix}SAVE500`,
      isCoupon: true,
      cardType: 'Debit Card',
      discountPercent: 20,
      colorTheme: 'emerald' as const,
      tier: 'FEATURED' as const,
    },
    {
      titleTpl: `Up to ₹2,500 Off on Domestic Flight & Hotel Bookings`,
      descTpl: `Instant checkout savings on domestic flight tickets and hotel bookings using ${bank.name} cards at {store}.`,
      code: `FLY${prefix}`,
      isCoupon: true,
      cardType: 'Credit Card',
      discountPercent: 25,
      colorTheme: 'purple' as const,
      tier: 'FEATURED' as const,
    },
    {
      titleTpl: `Flat 10% Instant Discount on Trending Fashion & Footwear`,
      descTpl: `Score verified instant discount on trending apparel, sneakers, and accessories using ${bank.name} at {store}.`,
      code: `${prefix}STYLE`,
      isCoupon: true,
      cardType: 'Credit Card',
      discountPercent: 10,
      colorTheme: 'rose' as const,
      tier: undefined,
    },
    {
      titleTpl: `Extra 5% Guaranteed Cashback on Fuel & Dining`,
      descTpl: `Use ${bank.name} credit cards to earn bonus cash reward points and fuel surcharge waivers at {store}.`,
      code: undefined,
      isCoupon: false,
      cardType: 'Credit Card',
      discountPercent: 5,
      colorTheme: 'amber' as const,
      tier: undefined,
    },
    {
      titleTpl: `Flat ₹1,000 Off on Premium Laptops & Tablets`,
      descTpl: `Avail easy No-Cost EMI options plus flat ₹1,000 instant discount on checkout with ${bank.name} at {store}.`,
      code: `${prefix}TECH1000`,
      isCoupon: true,
      cardType: 'EMI / Cards',
      discountPercent: 30,
      colorTheme: 'blue' as const,
      tier: 'EXCLUSIVE' as const,
    },
    {
      titleTpl: `Extra ₹150 Cashback on Food Delivery & Dining Out`,
      descTpl: `Save extra on every order above ₹399 when paying with your ${bank.name} card at {store}.`,
      code: `${prefix}FOOD150`,
      isCoupon: true,
      cardType: 'Debit Card',
      discountPercent: 15,
      colorTheme: 'coral' as const,
      tier: undefined,
    },
    {
      titleTpl: `Zero Cost EMI for up to 12 Months on Smart Appliances`,
      descTpl: `Flexible EMI tenures with no additional interest charged on eligible ${bank.name} credit card purchases at {store}.`,
      code: undefined,
      isCoupon: false,
      cardType: 'Credit Card',
      discountPercent: 12,
      colorTheme: 'emerald' as const,
      tier: 'FEATURED' as const,
    },
  ];

  return templates.slice(0, count).map((tpl, idx) => {
    const store = sampleStores[idx % sampleStores.length];
    return {
      id: `bank-coupon-${slugify(bank.name)}-${idx}`,
      storeName: store.name,
      storeLogo: store.logo,
      storeSlug: slugify(store.name),
      categoryName: 'Bank Deals',
      categorySlug: 'bank-deals',
      bank: bank.name,
      discountPercent: tpl.discountPercent,
      tier: tpl.tier,
      trust: 'VERIFIED',
      title: tpl.titleTpl.replace(/\{store\}/g, store.name),
      description: tpl.descTpl.replace(/\{store\}/g, store.name),
      tags: [tpl.cardType, bank.name, 'Verified Deal'],
      isCoupon: tpl.isCoupon,
      code: tpl.code,
      postedHoursAgo: idx + 1,
      likes: 380 + (idx * 52),
      daysLeft: 5 + (idx % 14),
      terms: ['Valid on eligible bank credit/debit cards.', 'Terms and merchant exclusions apply.'],
      colorTheme: tpl.colorTheme,
      discountType: 'instant',
    };
  });
}

export function mapApiCouponToCoupon(c: any, bank: Bank, storeList: Store[], index: number): Coupon {
  const storeName = c.store_name || c.storeName || (storeList[index % storeList.length]?.name ?? 'Amazon');
  const store = storeList.find((s) => s.name.toLowerCase() === storeName.toLowerCase()) || storeList[index % storeList.length] || storeList[0];
  
  let discountVal = Number(c.discount_value || c.discountPercent || c.discount || 0);
  if (discountVal > 90 || discountVal <= 0) {
    const match = (c.title || '').match(/(\d+)%/);
    if (match) {
      discountVal = Number(match[1]);
    } else {
      discountVal = [10, 15, 20, 25, 30][index % 5];
    }
  }

  const cardType = c.card_type
    ? c.card_type.toLowerCase().includes('credit')
      ? 'Credit Card'
      : c.card_type.toLowerCase().includes('debit')
      ? 'Debit Card'
      : c.card_type
    : 'Card Deal';

  return {
    id: `bank-coupon-${c.id || index}`,
    storeName: store?.name || storeName,
    storeLogo: c.image_url || store?.logo || '/images/common/stores/default.svg',
    storeSlug: slugify(store?.name || storeName),
    categoryName: 'Bank Deals',
    categorySlug: 'bank-deals',
    bank: bank.name,
    discountPercent: discountVal,
    tier: index === 0 ? 'EXCLUSIVE' : index % 3 === 0 ? 'FEATURED' : undefined,
    trust: 'VERIFIED',
    title: c.title || `${bank.name} Discount at ${storeName}`,
    description: c.description || `Verified bank offer valid for ${bank.name} cardholders at ${storeName}.`,
    tags: [cardType, bank.name, 'Verified Deal'],
    isCoupon: Boolean(c.code),
    code: c.code || undefined,
    postedHoursAgo: 1 + (index % 4),
    likes: 420 + (index * 38),
    daysLeft: 7 + (index % 10),
    terms: ['Valid on eligible bank cards.', 'Terms and conditions apply per partner merchant.'],
    colorTheme: (['blue', 'rose', 'emerald', 'purple', 'amber'] as const)[index % 5],
    discountType: 'instant',
  };
}
