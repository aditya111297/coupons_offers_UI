import { City } from '@/shared/types';

export const ALPHABET_LETTERS = [
  'ALL', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J',
  'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V',
  'W', 'X', 'Y', 'Z',
];

const CITIES_IN: City[] = [
  // A
  { name: 'Ahmedabad', sub: '45 Coupons • 62 Offers', icon: 'location_city', color: 'bg-orange-50', iconColor: 'text-orange-500' },
  { name: 'Amritsar', sub: '28 Coupons • 38 Offers', icon: 'temple_hindu', color: 'bg-amber-50', iconColor: 'text-amber-600' },
  // B
  { name: 'Bangalore', sub: '86 Coupons • 103 Offers', icon: 'location_city', color: 'bg-blue-50', iconColor: 'text-blue-600' },
  { name: 'Bhopal', sub: '32 Coupons • 45 Offers', icon: 'apartment', color: 'bg-emerald-50', iconColor: 'text-emerald-600' },
  // C
  { name: 'Chandigarh', sub: '42 Coupons • 60 Offers', icon: 'location_city', color: 'bg-sky-50', iconColor: 'text-sky-600' },
  { name: 'Chennai', sub: '72 Coupons • 95 Offers', icon: 'location_city', color: 'bg-red-50', iconColor: 'text-red-500' },
  { name: 'Coimbatore', sub: '30 Coupons • 45 Offers', icon: 'location_city', color: 'bg-indigo-50', iconColor: 'text-indigo-600' },
  // D
  { name: 'Dehradun', sub: '24 Coupons • 36 Offers', icon: 'landscape', color: 'bg-teal-50', iconColor: 'text-teal-600' },
  { name: 'Delhi', sub: '52 Coupons • 89 Offers', icon: 'location_city', color: 'bg-purple-50', iconColor: 'text-purple-600' },
  // E
  { name: 'Erode', sub: '16 Coupons • 24 Offers', icon: 'storefront', color: 'bg-orange-50', iconColor: 'text-orange-500' },
  // F
  { name: 'Faridabad', sub: '26 Coupons • 40 Offers', icon: 'apartment', color: 'bg-blue-50', iconColor: 'text-blue-600' },
  // G
  { name: 'Goa', sub: '48 Coupons • 70 Offers', icon: 'beach_access', color: 'bg-amber-50', iconColor: 'text-amber-500' },
  { name: 'Gurgaon', sub: '60 Coupons • 78 Offers', icon: 'location_city', color: 'bg-gray-50', iconColor: 'text-gray-700' },
  // H
  { name: 'Hyderabad', sub: '108 Coupons • 106 Offers', icon: 'location_city', color: 'bg-pink-50', iconColor: 'text-pink-500' },
  // I
  { name: 'Indore', sub: '40 Coupons • 58 Offers', icon: 'location_city', color: 'bg-purple-50', iconColor: 'text-purple-600' },
  // J
  { name: 'Jaipur', sub: '58 Coupons • 74 Offers', icon: 'castle', color: 'bg-pink-50', iconColor: 'text-pink-600' },
  { name: 'Jodhpur', sub: '22 Coupons • 34 Offers', icon: 'fort', color: 'bg-blue-50', iconColor: 'text-blue-500' },
  // K
  { name: 'Kanpur', sub: '30 Coupons • 44 Offers', icon: 'location_city', color: 'bg-orange-50', iconColor: 'text-orange-600' },
  { name: 'Kochi', sub: '38 Coupons • 52 Offers', icon: 'sailing', color: 'bg-teal-50', iconColor: 'text-teal-600' },
  { name: 'Kolkata', sub: '55 Coupons • 80 Offers', icon: 'location_city', color: 'bg-red-50', iconColor: 'text-red-600' },
  // L
  { name: 'Lucknow', sub: '25 Coupons • 40 Offers', icon: 'location_city', color: 'bg-purple-50', iconColor: 'text-purple-500' },
  { name: 'Ludhiana', sub: '20 Coupons • 32 Offers', icon: 'factory', color: 'bg-gray-50', iconColor: 'text-gray-700' },
  // M
  { name: 'Madurai', sub: '24 Coupons • 36 Offers', icon: 'temple_hindu', color: 'bg-amber-50', iconColor: 'text-amber-600' },
  { name: 'Mumbai', sub: '95 Coupons • 120 Offers', icon: 'location_city', color: 'bg-blue-50', iconColor: 'text-blue-700' },
  { name: 'Mysore', sub: '28 Coupons • 40 Offers', icon: 'castle', color: 'bg-indigo-50', iconColor: 'text-indigo-600' },
  // N
  { name: 'Nagpur', sub: '35 Coupons • 48 Offers', icon: 'location_city', color: 'bg-orange-50', iconColor: 'text-orange-500' },
  { name: 'Noida', sub: '54 Coupons • 76 Offers', icon: 'business', color: 'bg-blue-50', iconColor: 'text-blue-600' },
  // O
  { name: 'Ooty', sub: '18 Coupons • 26 Offers', icon: 'landscape', color: 'bg-emerald-50', iconColor: 'text-emerald-600' },
  // P
  { name: 'Patna', sub: '28 Coupons • 42 Offers', icon: 'location_city', color: 'bg-purple-50', iconColor: 'text-purple-600' },
  { name: 'Pune', sub: '68 Coupons • 85 Offers', icon: 'location_city', color: 'bg-green-50', iconColor: 'text-green-600' },
  // R
  { name: 'Raipur', sub: '22 Coupons • 34 Offers', icon: 'location_city', color: 'bg-teal-50', iconColor: 'text-teal-600' },
  { name: 'Rajkot', sub: '15 Coupons • 25 Offers', icon: 'location_city', color: 'bg-yellow-50', iconColor: 'text-yellow-500' },
  { name: 'Ranchi', sub: '20 Coupons • 30 Offers', icon: 'forest', color: 'bg-green-50', iconColor: 'text-green-600' },
  // S
  { name: 'Shimla', sub: '18 Coupons • 28 Offers', icon: 'ac_unit', color: 'bg-sky-50', iconColor: 'text-sky-600' },
  { name: 'Surat', sub: '48 Coupons • 68 Offers', icon: 'diamond', color: 'bg-amber-50', iconColor: 'text-amber-600' },
  // T
  { name: 'Thane', sub: '36 Coupons • 50 Offers', icon: 'apartment', color: 'bg-blue-50', iconColor: 'text-blue-600' },
  { name: 'Trivandrum', sub: '20 Coupons • 35 Offers', icon: 'location_city', color: 'bg-emerald-50', iconColor: 'text-emerald-600' },
  // U
  { name: 'Udaipur', sub: '26 Coupons • 38 Offers', icon: 'castle', color: 'bg-rose-50', iconColor: 'text-rose-500' },
  // V
  { name: 'Vadodara', sub: '18 Coupons • 28 Offers', icon: 'location_city', color: 'bg-blue-50', iconColor: 'text-blue-500' },
  { name: 'Varanasi', sub: '32 Coupons • 46 Offers', icon: 'temple_hindu', color: 'bg-orange-50', iconColor: 'text-orange-600' },
  { name: 'Visakhapatnam', sub: '34 Coupons • 48 Offers', icon: 'waves', color: 'bg-cyan-50', iconColor: 'text-cyan-600' },
  // W
  { name: 'Warangal', sub: '16 Coupons • 26 Offers', icon: 'fort', color: 'bg-indigo-50', iconColor: 'text-indigo-600' },
  // Z
  { name: 'Zirakpur', sub: '18 Coupons • 28 Offers', icon: 'location_city', color: 'bg-emerald-50', iconColor: 'text-emerald-600' },
];

const POPULAR_CITIES_IN = [
  { name: 'Mumbai', label: 'Top Deals', icon: 'location_city', bg: 'bg-blue-50', iconColor: 'text-blue-600' },
  { name: 'Delhi', label: 'Best Offers', icon: 'apartment', bg: 'bg-purple-50', iconColor: 'text-purple-600' },
  { name: 'Bangalore', label: 'New Launches', icon: 'corporate_fare', bg: 'bg-green-50', iconColor: 'text-green-600' },
  { name: 'Hyderabad', label: 'Flash Deals', icon: 'business', bg: 'bg-pink-50', iconColor: 'text-pink-500' },
  { name: 'Chennai', label: 'Daily Coupons', icon: 'location_city', bg: 'bg-red-50', iconColor: 'text-red-500' },
  { name: 'Pune', label: 'Trending', icon: 'location_city', bg: 'bg-green-50', iconColor: 'text-green-500' },
  { name: 'Kolkata', label: 'Top Deals', icon: 'smartphone', bg: 'bg-blue-50', iconColor: 'text-blue-600' },
  { name: 'Gurgaon', label: 'Best Offers', icon: 'watch', bg: 'bg-orange-50', iconColor: 'text-orange-600' },
  { name: 'Coimbatore', label: 'Verified Coupons', icon: 'local_grocery_store', bg: 'bg-gray-100', iconColor: 'text-gray-800' },
  { name: 'Lucknow', label: 'Save More', icon: 'toys', bg: 'bg-red-50', iconColor: 'text-red-500' },
  { name: 'Trivandrum', label: 'Trending', icon: 'book', bg: 'bg-yellow-50', iconColor: 'text-yellow-600' },
  { name: 'Vadodara', label: 'Exclusive Deals', icon: 'directions_car', bg: 'bg-purple-50', iconColor: 'text-purple-600' },
];

const EXPLORE_CITIES_IN = [
  { name: 'Ahmedabad', offers: '4,203 Offers', icon: 'devices', bg: 'bg-blue-100', iconColor: 'text-blue-600' },
  { name: 'Rajkot', offers: '8,150 Offers', icon: 'apparel', bg: 'bg-pink-100', iconColor: 'text-pink-500' },
  { name: 'Surat', offers: '3,240 Offers', icon: 'eco', bg: 'bg-green-100', iconColor: 'text-green-500' },
  { name: 'Bhopal', offers: '88 Offers', icon: 'restaurant', bg: 'bg-yellow-100', iconColor: 'text-yellow-600' },
  { name: 'Chandigarh', offers: '102 Offers', icon: 'public', bg: 'bg-red-100', iconColor: 'text-red-500' },
  { name: 'Indore', offers: '75 Offers', icon: 'music_note', bg: 'bg-purple-100', iconColor: 'text-purple-600' },
  { name: 'Jaipur', offers: '63 Offers', icon: 'book', bg: 'bg-indigo-100', iconColor: 'text-indigo-600' },
  { name: 'Kanpur', offers: '45 Offers', icon: 'sports_score', bg: 'bg-orange-100', iconColor: 'text-orange-600' },
];

const CITIES_US: City[] = [
  // A
  { name: 'Atlanta', sub: '64 Coupons • 98 Offers', icon: 'location_city', color: 'bg-red-50', iconColor: 'text-red-600' },
  { name: 'Austin', sub: '58 Coupons • 88 Offers', icon: 'music_note', color: 'bg-purple-50', iconColor: 'text-purple-600' },
  // B
  { name: 'Boston', sub: '60 Coupons • 92 Offers', icon: 'school', color: 'bg-blue-50', iconColor: 'text-blue-700' },
  // C
  { name: 'Charlotte', sub: '44 Coupons • 70 Offers', icon: 'account_balance', color: 'bg-emerald-50', iconColor: 'text-emerald-600' },
  { name: 'Chicago', sub: '70 Coupons • 128 Offers', icon: 'location_city', color: 'bg-red-50', iconColor: 'text-red-500' },
  // D
  { name: 'Dallas', sub: '62 Coupons • 95 Offers', icon: 'business', color: 'bg-blue-50', iconColor: 'text-blue-600' },
  { name: 'Denver', sub: '50 Coupons • 80 Offers', icon: 'terrain', color: 'bg-amber-50', iconColor: 'text-amber-600' },
  // H
  { name: 'Houston', sub: '48 Coupons • 90 Offers', icon: 'location_city', color: 'bg-purple-50', iconColor: 'text-purple-600' },
  // L
  { name: 'Las Vegas', sub: '74 Coupons • 115 Offers', icon: 'casino', color: 'bg-amber-50', iconColor: 'text-amber-500' },
  { name: 'Los Angeles', sub: '96 Coupons • 165 Offers', icon: 'location_city', color: 'bg-orange-50', iconColor: 'text-orange-500' },
  // M
  { name: 'Miami', sub: '38 Coupons • 70 Offers', icon: 'beach_access', color: 'bg-pink-50', iconColor: 'text-pink-500' },
  // N
  { name: 'Nashville', sub: '40 Coupons • 62 Offers', icon: 'music_note', color: 'bg-rose-50', iconColor: 'text-rose-600' },
  { name: 'New York', sub: '120 Coupons • 210 Offers', icon: 'location_city', color: 'bg-blue-50', iconColor: 'text-blue-700' },
  // O
  { name: 'Orlando', sub: '52 Coupons • 84 Offers', icon: 'attractions', color: 'bg-indigo-50', iconColor: 'text-indigo-600' },
  // P
  { name: 'Philadelphia', sub: '46 Coupons • 72 Offers', icon: 'notifications', color: 'bg-blue-50', iconColor: 'text-blue-600' },
  { name: 'Phoenix', sub: '30 Coupons • 55 Offers', icon: 'wb_sunny', color: 'bg-yellow-50', iconColor: 'text-yellow-600' },
  // S
  { name: 'San Diego', sub: '45 Coupons • 75 Offers', icon: 'waves', color: 'bg-cyan-50', iconColor: 'text-cyan-600' },
  { name: 'San Francisco', sub: '82 Coupons • 140 Offers', icon: 'location_city', color: 'bg-blue-50', iconColor: 'text-blue-600' },
  { name: 'Seattle', sub: '40 Coupons • 76 Offers', icon: 'coffee', color: 'bg-green-50', iconColor: 'text-green-600' },
  // T
  { name: 'Tampa', sub: '32 Coupons • 50 Offers', icon: 'sunny', color: 'bg-amber-50', iconColor: 'text-amber-500' },
  // W
  { name: 'Washington DC', sub: '65 Coupons • 105 Offers', icon: 'account_balance', color: 'bg-slate-50', iconColor: 'text-slate-700' },
];

const POPULAR_CITIES_US = [
  { name: 'New York', label: 'Top Deals', icon: 'location_city', bg: 'bg-blue-50', iconColor: 'text-blue-700' },
  { name: 'Los Angeles', label: 'Best Offers', icon: 'apartment', bg: 'bg-orange-50', iconColor: 'text-orange-500' },
  { name: 'Chicago', label: 'New Launches', icon: 'corporate_fare', bg: 'bg-red-50', iconColor: 'text-red-500' },
  { name: 'San Francisco', label: 'Flash Deals', icon: 'business', bg: 'bg-blue-50', iconColor: 'text-blue-600' },
  { name: 'Seattle', label: 'Trending', icon: 'location_city', bg: 'bg-green-50', iconColor: 'text-green-600' },
  { name: 'Miami', label: 'Daily Coupons', icon: 'location_city', bg: 'bg-pink-50', iconColor: 'text-pink-500' },
];

const EXPLORE_CITIES_US = [
  { name: 'Houston', offers: '1,240 Offers', icon: 'devices', bg: 'bg-blue-100', iconColor: 'text-blue-600' },
  { name: 'Phoenix', offers: '860 Offers', icon: 'eco', bg: 'bg-yellow-100', iconColor: 'text-yellow-600' },
  { name: 'Boston', offers: '640 Offers', icon: 'book', bg: 'bg-indigo-100', iconColor: 'text-indigo-600' },
  { name: 'Austin', offers: '510 Offers', icon: 'music_note', bg: 'bg-purple-100', iconColor: 'text-purple-600' },
];

const CITIES_BY_COUNTRY: Record<string, City[]> = { in: CITIES_IN, us: CITIES_US };
const POPULAR_CITIES_BY_COUNTRY: Record<string, typeof POPULAR_CITIES_IN> = { in: POPULAR_CITIES_IN, us: POPULAR_CITIES_US };
const EXPLORE_CITIES_BY_COUNTRY: Record<string, typeof EXPLORE_CITIES_IN> = { in: EXPLORE_CITIES_IN, us: EXPLORE_CITIES_US };

export function getCities(country: string): City[] {
  return CITIES_BY_COUNTRY[country] ?? CITIES_IN;
}

export function getPopularCities(country: string) {
  return POPULAR_CITIES_BY_COUNTRY[country] ?? POPULAR_CITIES_IN;
}

export function getExploreCities(country: string) {
  return EXPLORE_CITIES_BY_COUNTRY[country] ?? EXPLORE_CITIES_IN;
}

export function getAlphaLetters(_country?: string): string[] {
  return ALPHABET_LETTERS;
}
