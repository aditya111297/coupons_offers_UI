// Hrefs are locale-relative — Footer resolves the active country prefix via
// localeHref(). Absolute paths (http.., /sitemap.xml) pass through unchanged.
export const FOOTER_DATA = {
  about: {
    title: 'DealQuest!',
    tagline: 'Your Gateway to Verified Savings',
    description: 'We test, verify, and curate over 50,000+ premium deals, store discounts, and exclusive offers every single day.',
  },
  columns: [
    {
      title: 'Popular Categories',
      links: [
        { label: 'Fashion & Clothing', href: '/categories/fashion-and-apparel' },
        { label: 'Electronics & Mobiles', href: '/categories/electronics-and-gadgets' },
        { label: 'Food Delivery & Dining', href: '/categories/food-and-dining' },
        { label: 'Travel & Flights', href: '/categories/travel-and-hotels' },
        { label: 'Beauty & Cosmetics', href: '/categories/beauty-and-personal-care' },
        { label: 'Home Appliances', href: '/categories/home-appliances' },
      ],
    },
    {
      title: 'Top Stores',
      links: [
        { label: 'Amazon Promo Codes', href: '/stores/amazon' },
        { label: 'Flipkart Coupons', href: '/stores/flipkart' },
        { label: 'Myntra Fashion Deals', href: '/stores/myntra' },
        { label: 'Swiggy Food Offers', href: '/stores/swiggy' },
        { label: 'Zomato Gold Vouchers', href: '/stores/zomato' },
        { label: 'Dell Laptop Discounts', href: '/stores/dell' },
      ],
    },
    {
      title: 'Quick Links',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Deals of the Day', href: '/deals-of-the-day' },
        { label: 'A-Z Categories Directory', href: '/categories' },
        { label: 'Bank Offers & Cards', href: '/banks' },
        { label: 'Deals By City', href: '/cities' },
        { label: 'Festival Sales', href: '/festivals' },
        { label: 'Referral & Earners', href: '/submit-deal' },
        { label: 'Get The App', href: '/app-download' },
        { label: 'Site Map', href: '/site-map' },
      ],
    },
    {
      title: 'Legal & Support',
      links: [
        { label: 'Help Center & FAQ', href: '/faq' },
        { label: 'Contact Us', href: '/contact' },
        { label: 'Feedback', href: '/feedback' },
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
        { label: 'Cookie Policy', href: '/cookie-policy' },
        { label: 'Accessibility Statement', href: '/accessibility' },
        { label: 'Affiliate Disclosure', href: '/affiliate-disclosure' },
      ],
    },
  ],
  copyright: '© 2024 DealQuest Inc. All rights reserved. Save smarter every day.',
};
