import { Store } from '@/shared/types';
import { commonImage } from '@/shared/lib/images';

// Small "teaser" list used by the header Stores dropdown and footer —
// the full paginated directory lives in features/stores/data.
export const FEATURED_STORES_BY_COUNTRY: Record<string, Store[]> = {
  in: [
    { id: 's1', name: 'Amazon', logo: commonImage('stores', 'Amazon_logo.svg'), offersCount: 154, couponsCount: 36, maxCashback: '80% OFF', category: 'Everything', url: 'https://www.amazon.in/' },
    { id: 's-flipkart', name: 'Flipkart', logo: commonImage('stores', 'flipkart_logo.svg'), offersCount: 120, couponsCount: 22, maxCashback: '75% OFF', category: 'Everything', url: 'https://www.flipkart.com/' },
    { id: 's2', name: 'Myntra', logo: commonImage('stores', 'myntra_com_logo.png'), offersCount: 95, couponsCount: 18, maxCashback: '70% OFF', category: 'Fashion', url: 'https://www.myntra.com/' },
    { id: 's3', name: 'Swiggy', logo: commonImage('stores', 'swiggy_com_logo.png'), offersCount: 68, couponsCount: 10, maxCashback: '60% OFF', category: 'Food', url: 'https://www.swiggy.com/' },
    { id: 's4', name: 'Zomato', logo: commonImage('stores', 'zomato_com_logo.png'), offersCount: 82, couponsCount: 12, maxCashback: '50% OFF', category: 'Food', url: 'https://www.zomato.com/' },
    { id: 's-dominos', name: 'Dominos', logo: commonImage('stores', 'dominos_round_logo.svg'), offersCount: 28, couponsCount: 8, maxCashback: '50% OFF', category: 'Food', url: 'https://www.dominos.co.in/' },
    { id: 's5', name: 'Ajio', logo: commonImage('stores', 'ajio_com_logo.png'), offersCount: 77, couponsCount: 16, maxCashback: '80% OFF', category: 'Fashion', url: 'https://www.ajio.com/' },
    { id: 's6', name: 'Nykaa', logo: commonImage('stores', 'nykaa_com_logo.png'), offersCount: 63, couponsCount: 15, maxCashback: '50% OFF', category: 'Beauty', url: 'https://www.nykaa.com/' },
    { id: 's7', name: 'Dell', logo: commonImage('stores', 'dell_com_logo.png'), offersCount: 42, couponsCount: 8, maxCashback: '45% OFF', category: 'Electronics', url: 'https://www.dell.com/' },
    { id: 's8', name: 'Uber', logo: commonImage('stores', 'uber_com_logo.png'), offersCount: 34, couponsCount: 9, maxCashback: '40% OFF', category: 'Travel', url: 'https://www.uber.com/' },
    { id: 's9', name: 'Meesho', logo: commonImage('stores', 'meesho_com_logo.png'), offersCount: 110, couponsCount: 20, maxCashback: '85% OFF', category: 'Wholesale', url: 'https://www.meesho.com/' },
  ],
  us: [
    { id: 'us1', name: 'Amazon', logo: commonImage('stores', 'Amazon_logo.svg'), offersCount: 210, couponsCount: 40, maxCashback: '70% OFF', category: 'Everything', url: 'https://www.amazon.com/' },
    { id: 'us2', name: 'Walmart', logo: commonImage('stores', 'walmart.svg'), offersCount: 88, couponsCount: 22, maxCashback: '50% OFF', category: 'Everything', url: 'https://www.walmart.com/' },
    { id: 'us3', name: 'Target', logo: commonImage('stores', 'target.svg'), offersCount: 64, couponsCount: 14, maxCashback: '40% OFF', category: 'Everything', url: 'https://www.target.com/' },
    { id: 'us4', name: 'Best Buy', logo: commonImage('stores', 'bestbuy.svg'), offersCount: 52, couponsCount: 11, maxCashback: '35% OFF', category: 'Electronics', url: 'https://www.bestbuy.com/' },
    { id: 'us5', name: 'Nike', logo: commonImage('stores', 'nike.svg'), offersCount: 45, couponsCount: 9, maxCashback: '60% OFF', category: 'Fashion', url: 'https://www.nike.com/' },
    { id: 'us6', name: 'Starbucks', logo: commonImage('stores', 'starbucks.svg'), offersCount: 30, couponsCount: 6, maxCashback: '25% OFF', category: 'Food', url: 'https://www.starbucks.com/' },
  ],
  uk: [
    { id: 'uk1', name: 'Amazon UK', logo: commonImage('stores', 'Amazon_logo.svg'), offersCount: 165, couponsCount: 32, maxCashback: '60% OFF', category: 'Everything', url: 'https://www.amazon.co.uk/' },
    { id: 'uk2', name: 'ASOS', logo: commonImage('stores', 'nike.svg'), offersCount: 75, couponsCount: 16, maxCashback: '50% OFF', category: 'Fashion', url: 'https://www.asos.com/' },
    { id: 'uk3', name: 'Tesco', logo: commonImage('stores', 'walmart.svg'), offersCount: 58, couponsCount: 12, maxCashback: '30% OFF', category: 'Groceries', url: 'https://www.tesco.com/' },
    { id: 'uk4', name: 'Boots', logo: commonImage('stores', 'nykaa_com_logo.png'), offersCount: 44, couponsCount: 10, maxCashback: '40% OFF', category: 'Beauty', url: 'https://www.boots.com/' },
    { id: 'uk5', name: 'Currys', logo: commonImage('stores', 'dell_com_logo.png'), offersCount: 38, couponsCount: 8, maxCashback: '35% OFF', category: 'Electronics', url: 'https://www.currys.co.uk/' },
  ],
};

export function getFeaturedStores(country: string): Store[] {
  return FEATURED_STORES_BY_COUNTRY[country] ?? FEATURED_STORES_BY_COUNTRY.in;
}
