import { DepartmentCategory } from "@/shared/types";

export const DEPARTMENTS: DepartmentCategory[] = [
  {
    title: 'Electronics & Gadgets',
    icon: 'devices',
    badge: '4,203 Offers',
    bgGradient: 'bg-blue-100',
    iconBg: 'text-blue-600',
    subcategories: [
      { name: 'Smartphones', count: '1,200', href: '#' },
      { name: 'Laptops & PCs', count: '850', href: '#' },
      { name: 'Smart Watches', count: '430', href: '#' },
      { name: 'Audio & Headphones', count: '620', href: '#' },
      { name: 'Gaming Consoles', count: '310', href: '#' }
    ]
  },
  {
    title: 'Fashion & Apparel',
    icon: 'checkroom',
    badge: '8,150 Offers',
    bgGradient: 'bg-pink-100',
    iconBg: 'text-pink-600',
    subcategories: [
      { name: "Men's Fashion", count: '3,200', href: '#' },
      { name: "Women's Fashion", count: '4,100', href: '#' },
      { name: 'Kids Fashion', count: '850', href: '#' },
      { name: 'Footwear', count: '1,450', href: '#' },
      { name: 'Accessories', count: '920', href: '#' }
    ]
  },
  {
    title: 'Home & Living',
    icon: 'home',
    badge: '2,940 Offers',
    bgGradient: 'bg-orange-100',
    iconBg: 'text-orange-600',
    subcategories: [
      { name: 'Kitchen Appliances', count: '950', href: '#' },
      { name: 'Furniture & Decor', count: '820', href: '#' },
      { name: 'Home Improvement', count: '410', href: '#' },
      { name: 'Garden & Outdoors', count: '330', href: '#' },
      { name: 'Cleaning Supplies', count: '430', href: '#' }
    ]
  },
  {
    title: 'Health & Beauty',
    icon: 'spa',
    badge: '3,820 Offers',
    bgGradient: 'bg-rose-100',
    iconBg: 'text-rose-600',
    subcategories: [
      { name: 'Skincare', count: '1,100', href: '#' },
      { name: 'Haircare', count: '750', href: '#' },
      { name: 'Makeup & Cosmetics', count: '980', href: '#' },
      { name: 'Vitamins & Supplements', count: '520', href: '#' },
      { name: 'Personal Care', count: '470', href: '#' }
    ]
  },
  {
    title: 'Travel & Experiences',
    icon: 'flight',
    badge: '1,640 Offers',
    bgGradient: 'bg-sky-100',
    iconBg: 'text-sky-600',
    subcategories: [
      { name: 'Flight Bookings', count: '650', href: '#' },
      { name: 'Hotel Stays', count: '540', href: '#' },
      { name: 'Holiday Packages', count: '230', href: '#' },
      { name: 'Car Rentals', count: '120', href: '#' },
      { name: 'Activities & Tours', count: '100', href: '#' }
    ]
  },
  {
    title: 'Food & Dining',
    icon: 'restaurant',
    badge: '5,210 Offers',
    bgGradient: 'bg-emerald-100',
    iconBg: 'text-emerald-600',
    subcategories: [
      { name: 'Food Delivery', count: '2,800', href: '#' },
      { name: 'Dining Out', count: '1,100', href: '#' },
      { name: 'Grocery & Staples', count: '890', href: '#' },
      { name: 'Gourmet & Snacks', count: '420', href: '#' }
    ]
  }
];
