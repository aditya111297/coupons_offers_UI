import { Store } from '@/shared/types';
import { commonImage } from '@/shared/lib/images';

const STORES_IN: Store[] = [
  { id: 'in-amazon', name: 'Amazon', logo: commonImage('stores', 'amazon_icon.svg'), offersCount: 154, couponsCount: 36, maxCashback: '50% OFF', category: 'Everything', url: 'https://www.amazon.in/', featured: true, rating: 4.6 },
  { id: 'in-flipkart', name: 'Flipkart', logo: commonImage('stores', 'flipkart_logo.svg'), offersCount: 120, couponsCount: 22, maxCashback: 'Up to 75% OFF', category: 'Everything', url: 'https://www.flipkart.com/', featured: true, rating: 4.4 },
  { id: 'in-myntra', name: 'Myntra', logo: commonImage('stores', 'myntra_com_logo.png'), offersCount: 95, couponsCount: 18, maxCashback: '50% OFF', category: 'Fashion', url: 'https://www.myntra.com/', featured: true, rating: 4.5 },
  { id: 'in-nykaa', name: 'Nykaa', logo: commonImage('stores', 'nykaa_com_logo.png'), offersCount: 63, couponsCount: 15, maxCashback: '50% OFF', category: 'Beauty', url: 'https://www.nykaa.com/', featured: true, rating: 4.5 },
  { id: 'in-ajio', name: 'Ajio', logo: commonImage('stores', 'ajio_com_logo.png'), offersCount: 77, couponsCount: 16, maxCashback: '40% OFF', category: 'Fashion', url: 'https://www.ajio.com/', featured: true, rating: 4.2 },
  { id: 'in-dell', name: 'Dell', logo: commonImage('stores', 'dell_com_logo.png'), offersCount: 42, couponsCount: 8, maxCashback: '45% OFF', category: 'Electronics', url: 'https://www.dell.com/', featured: true, rating: 4.4 },
  { id: 'in-swiggy', name: 'Swiggy', logo: commonImage('stores', 'swiggy_com_logo.png'), offersCount: 68, couponsCount: 10, maxCashback: '60% OFF', category: 'Food', url: 'https://www.swiggy.com/', featured: true, rating: 4.3 },
  { id: 'in-zomato', name: 'Zomato', logo: commonImage('stores', 'zomato_com_logo.png'), offersCount: 82, couponsCount: 12, maxCashback: '50% OFF', category: 'Food', url: 'https://www.zomato.com/', featured: true, rating: 4.3 },
  { id: 'in-uber', name: 'Uber', logo: commonImage('stores', 'uber_com_logo.png'), offersCount: 36, couponsCount: 9, maxCashback: '40% OFF', category: 'Travel', url: 'https://www.uber.com/', featured: true, rating: 4.1 },
  { id: 'in-microsoft', name: 'Microsoft', logo: commonImage('stores', 'microsoft_logo.svg'), offersCount: 45, couponsCount: 12, maxCashback: '30% OFF', category: 'Electronics', url: 'https://www.microsoft.com/', featured: true, rating: 4.5 },
  { id: 'in-makemytrip', name: 'MakeMyTrip', logo: commonImage('stores', 'makemytrip_logo.svg'), offersCount: 55, couponsCount: 14, maxCashback: 'Up to 45% OFF', category: 'Travel', url: 'https://www.makemytrip.com/', featured: true, rating: 4.4 },
  { id: 'in-bookmyshow', name: 'BookMyShow', logo: commonImage('stores', 'bookmyshow_logo.svg'), offersCount: 48, couponsCount: 10, maxCashback: '35% OFF', category: 'Entertainment', url: 'https://in.bookmyshow.com/', featured: true, rating: 4.3 },
  { id: 'in-meesho', name: 'Meesho', logo: commonImage('stores', 'meesho_com_logo.png'), offersCount: 110, couponsCount: 20, maxCashback: '85% OFF', category: 'Wholesale', url: 'https://www.meesho.com/', rating: 4.2 },
  { id: 'in-dominos', name: 'Dominos', logo: commonImage('stores', 'dominos_round_logo.svg'), offersCount: 28, couponsCount: 8, maxCashback: '50% OFF', category: 'Food', url: 'https://www.dominos.co.in/', featured: true, rating: 4.3 },
];

const STORES_US: Store[] = [
  { id: 'us-amazon', name: 'Amazon', logo: commonImage('stores', 'amazon_icon.svg'), offersCount: 210, couponsCount: 40, maxCashback: '50% OFF', category: 'Everything', url: 'https://www.amazon.com/', featured: true, rating: 4.6 },
  { id: 'us-walmart', name: 'Walmart', logo: commonImage('stores', 'walmart.svg'), offersCount: 88, couponsCount: 22, maxCashback: '50% OFF', category: 'Everything', url: 'https://www.walmart.com/', featured: true, rating: 4.3 },
  { id: 'us-target', name: 'Target', logo: commonImage('stores', 'target.svg'), offersCount: 64, couponsCount: 14, maxCashback: '40% OFF', category: 'Everything', url: 'https://www.target.com/', rating: 4.4 },
  { id: 'us-bestbuy', name: 'Best Buy', logo: commonImage('stores', 'bestbuy.svg'), offersCount: 52, couponsCount: 11, maxCashback: '35% OFF', category: 'Electronics', url: 'https://www.bestbuy.com/', rating: 4.3 },
  { id: 'us-microsoft', name: 'Microsoft', logo: commonImage('stores', 'microsoft_logo.svg'), offersCount: 45, couponsCount: 12, maxCashback: '30% OFF', category: 'Electronics', url: 'https://www.microsoft.com/', featured: true, rating: 4.5 },
  { id: 'us-dell', name: 'Dell', logo: commonImage('stores', 'dell_com_logo.png'), offersCount: 42, couponsCount: 8, maxCashback: '45% OFF', category: 'Electronics', url: 'https://www.dell.com/', rating: 4.4 },
  { id: 'us-nike', name: 'Nike', logo: commonImage('stores', 'nike.svg'), offersCount: 45, couponsCount: 9, maxCashback: '60% OFF', category: 'Fashion', url: 'https://www.nike.com/', featured: true, rating: 4.5 },
  { id: 'us-uber', name: 'Uber', logo: commonImage('stores', 'uber_com_logo.png'), offersCount: 36, couponsCount: 9, maxCashback: '40% OFF', category: 'Travel', url: 'https://www.uber.com/', rating: 4.1 },
  { id: 'us-starbucks', name: 'Starbucks', logo: commonImage('stores', 'starbucks.svg'), offersCount: 30, couponsCount: 6, maxCashback: '25% OFF', category: 'Food', url: 'https://www.starbucks.com/', rating: 4.4 },
  { id: 'us-dominos', name: 'Dominos', logo: commonImage('stores', 'dominos_round_logo.svg'), offersCount: 28, couponsCount: 8, maxCashback: '50% OFF', category: 'Food', url: 'https://www.dominos.com/', featured: true, rating: 4.3 },
];

const STORES_UK: Store[] = [
  { id: 'uk-amazon', name: 'Amazon', logo: commonImage('stores', 'amazon_icon.svg'), offersCount: 165, couponsCount: 32, maxCashback: '60% OFF', category: 'Everything', url: 'https://www.amazon.co.uk/', featured: true, rating: 4.6 },
  { id: 'uk-asos', name: 'ASOS', logo: commonImage('stores', 'nike.svg'), offersCount: 75, couponsCount: 16, maxCashback: '50% OFF', category: 'Fashion', url: 'https://www.asos.com/', featured: true, rating: 4.4 },
  { id: 'uk-tesco', name: 'Tesco', logo: commonImage('stores', 'walmart.svg'), offersCount: 58, couponsCount: 12, maxCashback: '30% OFF', category: 'Groceries', url: 'https://www.tesco.com/', rating: 4.3 },
  { id: 'uk-boots', name: 'Boots', logo: commonImage('stores', 'nykaa_com_logo.png'), offersCount: 44, couponsCount: 10, maxCashback: '40% OFF', category: 'Beauty', url: 'https://www.boots.com/', rating: 4.4 },
  { id: 'uk-currys', name: 'Currys', logo: commonImage('stores', 'dell_com_logo.png'), offersCount: 38, couponsCount: 8, maxCashback: '35% OFF', category: 'Electronics', url: 'https://www.currys.co.uk/', rating: 4.2 },
];

const STORES_BY_COUNTRY: Record<string, Store[]> = { in: STORES_IN, us: STORES_US, uk: STORES_UK };

export function getStores(country: string): Store[] {
  return STORES_BY_COUNTRY[country] ?? STORES_IN;
}
