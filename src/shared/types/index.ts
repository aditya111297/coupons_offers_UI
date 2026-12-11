// Single shared type source for the whole app (previously duplicated
// byte-for-byte across landing-page/types and all-categories/types).

export interface PromoItem {
  id: string;
  icon: string;
  text: string;
  badge?: string;
  highlight?: boolean;
  code?: string;
}

export interface NavLocation {
  id: string;
  name: string;
  flag?: string;
}

export interface NavLink {
  label: string;
  href: string;
  icon?: string;
  badge?: string;
  badgeColor?: string;
  children?: { label: string; href: string; icon?: string }[];
}

export interface HeroData {
  badge: string;
  title: string;
  highlightTitle: string;
  subtitle: string;
  searchPlaceholder: string;
  quickTags: string[];
  stats: { value: string; label: string }[];
  featuredBanner: {
    tag: string;
    title: string;
    discount: string;
    image: string;
    ctaText: string;
  };
}

export interface PopularOffer {
  id: string;
  brand: string;
  logo: string;
  discount: string;
  title: string;
  description: string;
  verified: boolean;
  claimedCount: string;
  code: string;
  isCoupon: boolean;
  expiresIn?: string;
}

export interface Store {
  id: string;
  name: string;
  slug?: string;
  logo: string;
  offersCount: number;
  maxCashback: string;
  category: string;
  featured?: boolean;
  rating?: number;
  verifiedCount?: number;
  url?: string;
  couponsCount?: number;
}

export interface FeaturedDeal {
  id: string;
  category: string;
  store: string;
  storeLogo: string;
  discount: string;
  discountBadge: string;
  title: string;
  description: string;
  code: string;
  isCode: boolean;
  verifiedText: string;
  usedCount: string;
  expiryText: string;
}

export interface DealOfDay {
  id: string;
  store: string;
  storeLogo: string;
  image: string;
  title: string;
  originalPrice: string;
  dealPrice: string;
  discountPercent: string;
  claimedPercent: number;
  timeLeft: string;
  endsInSeconds?: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  activeDeals: string;
  color: string;
  bgColor: string;
}

export interface InsightArticle {
  id: string;
  title: string;
  category: string;
  image: string;
  readTime: string;
  date: string;
  author: string;
  excerpt: string;
}

export interface CollectionItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  dealCount: string;
  badge: string;
  gradient: string;
}

export interface TrendingOffer {
  id: string;
  title: string;
  subtitle: string;
  discount: string;
  store: string;
  storeLogo: string;
  badge: string;
  image: string;
  code: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  avatar: string;
  rating: number;
  review: string;
  savedAmount: string;
  verifiedUser: boolean;
}

export interface CategoryItem {
  id?: string;
  slug?: string;
  name: string;
  sub: string;
  icon: string;
  color: string;
  iconColor: string;
  dealsCount?: number | string;
  discount?: string;
  badge?: string;
  badgeColor?: string;
  href?: string;
  stores?: string[];
  trending?: boolean;
  popular?: boolean;
}

export interface DepartmentCategory {
  title: string;
  icon: string;
  badge: string;
  bgGradient: string;
  iconBg: string;
  subcategories: { name: string; count?: string; href?: string }[];
}

export interface FeaturedCollection {
  id: string;
  title: string;
  subtitle: string;
  discount: string;
  tag: string;
  tagColor: string;
  gradient: string;
  icon: string;
  couponsCount: string;
  href: string;
}

export interface SidebarLink {
  label: string;
  icon: string;
  targetId: string;
  href?: string;
  count?: string;
  badge?: string;
  active?: boolean;
}

export interface StatItem {
  value: string;
  label: string;
  icon: string;
  color: string;
}

export interface MegaMenuFeatured {
  title: string;
  tag?: string;
  desc?: string;
  discount?: string;
  code?: string;
  store?: string;
  bg?: string;
  href: string;
}

export interface MegaMenuItem {
  title: string;
  desc?: string;
  icon?: string;
  badge?: string;
  href?: string;
  items: { name: string; href: string; count?: string }[];
}

export interface Coupon {
  id: string;
  storeName: string;
  storeLogo: string;
  storeSlug: string;
  categoryName: string;
  categorySlug: string;
  bank?: string;
  discountPercent: number;
  tier?: 'EXCLUSIVE' | 'FEATURED';
  trust: 'VERIFIED' | 'TRUSTED' | 'POPULAR';
  title: string;
  description: string;
  tags: string[];
  isCoupon: boolean;
  code?: string;
  postedHoursAgo: number;
  likes: number;
  daysLeft: number;
  terms: string[];
  discountType?: 'instant' | 'cashback' | 'free_shipping' | 'general';
  isHotDeal?: boolean;
  isSale?: boolean;
  colorTheme?: 'rose' | 'blue' | 'amber' | 'purple' | 'emerald' | 'coral';
  userEligibility?: string;
  expiryDate?: string;
  storeUrl?: string;
  badgeTag?: string;
  usesToday?: number;
  slug?: string;
  redirectUrl?: string;
  affiliateUrl?: string;
  redirectDelaySeconds?: number;
}

export interface MegaMenuTab {
  id: string;
  name: string;
  icon: string;
  color: string;
  title?: string;
  description?: string;
  featured?: MegaMenuFeatured;
  categories: MegaMenuItem[];
}

export interface FAQItem {
  question: string;
  answer: string;
  q?: string;
  a?: string;
}

export interface FooterLink {
  label: string;
  href: string;
  badge?: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLink[];
}

// ── New for the multi-country restructure ──────────────────────────

export interface Country {
  id?: number;
  code: string;
  name: string;
  flag: string;
  flagUrl?: string;
  currency: string;
  currencySymbol: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: string;
}

export interface City {
  name: string;
  sub: string;
  icon: string;
  color: string;
  iconColor: string;
}

export interface Bank {
  id: string;
  slug?: string;
  name: string;
  logo: string;
  website_url?: string;
  offersCount: number;
  maxCashback: string;
  cardTypes: string[];
  featured?: boolean;
  rating?: number;
  review_count?: number;
}

export interface Festival {
  id: string;
  name: string;
  slug: string;
  banner: string;
  dateLabel: string;
  targetDate?: string;
  tagline: string;
  discount: string;
  offersCount: number;
  color: string;
  topCategories?: string[];
}
