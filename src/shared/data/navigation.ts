import { MegaMenuTab } from '@/shared/types';

// Hrefs are locale-relative (no /in or /us prefix) — components resolve the
// active country prefix at render time via localeHref().
export const NAV_LINKS = [
  { label: 'Home', href: '/', icon: 'home' },
  { label: 'Stores', href: '/stores', hasDropdown: true },
  { label: 'Categories', href: '/categories', hasDropdown: true },
  { label: 'Banks', href: '/banks' },
  { label: 'Cities', href: '/cities' },
  { label: 'Festivals', href: '/festivals' },
];

export const MEGA_MENU_TABS: MegaMenuTab[] = [
  {
    id: 'mega-fashion',
    name: 'Fashion & Apparel',
    icon: 'checkroom',
    color: 'text-pink-500',
    title: 'Fashion Categories',
    description: 'Explore trendy apparel, footwear, and accessories from leading global fashion brands.',
    categories: [
      {
        title: "Men's Wear",
        items: [
          { name: 'Casual Shirts & T-Shirts', href: '/categories' },
          { name: 'Formal Suits & Blazers', href: '/categories' },
          { name: 'Jeans & Trousers', href: '/categories' },
          { name: 'Ethnic & Festive Kurta', href: '/categories' },
          { name: 'Footwear & Sneakers', href: '/categories' },
        ],
      },
      {
        title: "Women's Wear",
        items: [
          { name: 'Dresses & Jumpsuits', href: '/categories' },
          { name: 'Sarees & Kurtis', href: '/categories' },
          { name: 'Handbags & Clutches', href: '/categories' },
          { name: 'Lingerie & Nightwear', href: '/categories' },
          { name: 'Jewellery & Watches', href: '/categories' },
        ],
      },
    ],
    featured: {
      title: 'Myntra Big Fashion Sale',
      tag: 'Extra 20% OFF',
      discount: 'Up to 80% Off',
      code: 'MYNTRA20',
      store: 'Myntra',
      href: '/categories',
    },
  },
  {
    id: 'mega-electronics',
    name: 'Electronics & Mobiles',
    icon: 'laptop_mac',
    color: 'text-blue-500',
    title: 'Electronics & Gadgets',
    description: 'Top-tier discounts on smartphones, laptops, smart home devices and gaming gear.',
    categories: [
      {
        title: 'Laptops & Computers',
        items: [
          { name: 'Gaming Laptops', href: '/categories' },
          { name: 'MacBooks & Ultra-thins', href: '/categories' },
          { name: 'PC Monitors & GPUs', href: '/categories' },
          { name: 'Keyboards & Mice', href: '/categories' },
        ],
      },
      {
        title: 'Mobiles & Audio',
        items: [
          { name: 'Flagship Smartphones', href: '/categories' },
          { name: 'Budget Phones', href: '/categories' },
          { name: 'ANC Headphones', href: '/categories' },
          { name: 'TWS Earbuds', href: '/categories' },
        ],
      },
    ],
    featured: {
      title: 'Dell Inspiron Series',
      tag: 'Student Offer',
      discount: '₹12,000 Off',
      code: 'DELLSAVE',
      store: 'Dell',
      href: '/categories',
    },
  },
  {
    id: 'mega-home',
    name: 'Home & Kitchen',
    icon: 'kitchen',
    color: 'text-orange-500',
    title: 'Home & Living',
    description: 'Transform your home with verified discounts on cookware, furniture, and decor.',
    categories: [
      {
        title: 'Kitchen & Appliances',
        items: [
          { name: 'Air Fryers & Microwaves', href: '/categories' },
          { name: 'Cookware Sets', href: '/categories' },
          { name: 'Coffee Machines', href: '/categories' },
          { name: 'Water Purifiers', href: '/categories' },
        ],
      },
      {
        title: 'Furniture & Decor',
        items: [
          { name: 'Sofas & Recliners', href: '/categories' },
          { name: 'Bed & Mattresses', href: '/categories' },
          { name: 'Wall Art & Lighting', href: '/categories' },
          { name: 'Smart Curtains', href: '/categories' },
        ],
      },
    ],
  },
  {
    id: 'mega-travel',
    name: 'Travel & Hotels',
    icon: 'flight',
    color: 'text-sky-500',
    title: 'Travel Deals',
    description: 'Save on international & domestic flight tickets, luxury hotel stays, and holidays.',
    categories: [
      {
        title: 'Flights & Hotels',
        items: [
          { name: 'Domestic Flight Offers', href: '/categories' },
          { name: 'International Flights', href: '/categories' },
          { name: '5-Star Resort Packages', href: '/categories' },
          { name: 'Homestays & Villas', href: '/categories' },
        ],
      },
    ],
  },
  {
    id: 'mega-beauty',
    name: 'Beauty & Health',
    icon: 'spa',
    color: 'text-rose-500',
    title: 'Beauty & Personal Care',
    description: 'Curated discounts on Korean skincare, dermatological products, and luxury perfumes.',
    categories: [
      {
        title: 'Skincare & Makeup',
        items: [
          { name: 'Sunscreen & Serums', href: '/categories' },
          { name: 'Lipsticks & Eye Makeup', href: '/categories' },
          { name: 'Organic Body Washes', href: '/categories' },
          { name: 'Fragrances & Colognes', href: '/categories' },
        ],
      },
    ],
  },
  {
    id: 'mega-food',
    name: 'Food & Dining',
    icon: 'restaurant',
    color: 'text-emerald-500',
    title: 'Food & Grocery',
    description: 'Instant delivery coupons, buffet deals, and weekly supermarket essentials.',
    categories: [
      {
        title: 'Food Delivery',
        items: [
          { name: 'Swiggy Gourmet Offers', href: '/categories' },
          { name: 'Zomato Gold Discounts', href: '/categories' },
          { name: 'Blinkit Super Saver', href: '/categories' },
          { name: 'Zepto Instant Grocery', href: '/categories' },
        ],
      },
    ],
  },
];
