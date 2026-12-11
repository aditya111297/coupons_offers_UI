import { Bank } from '@/shared/types';
import { countryImage } from '@/shared/lib/images';

const BANKS_IN: Bank[] = [
  { id: 'hdfc-bank', name: 'HDFC Bank', logo: countryImage('in', 'banks', 'hdfc-bank.svg'), offersCount: 48, maxCashback: '15% Instant Discount', cardTypes: ['Credit Card', 'Debit Card'], featured: true },
  { id: 'icici-bank', name: 'ICICI Bank', logo: countryImage('in', 'banks', 'icici-bank.svg'), offersCount: 36, maxCashback: '12% Instant Discount', cardTypes: ['Credit Card', 'Debit Card'] },
  { id: 'sbi-card', name: 'SBI Card', logo: countryImage('in', 'banks', 'sbi-card.svg'), offersCount: 41, maxCashback: '10% Cashback', cardTypes: ['Credit Card'], featured: true },
  { id: 'axis-bank', name: 'Axis Bank', logo: countryImage('in', 'banks', 'axis-bank.svg'), offersCount: 29, maxCashback: '10% Instant Discount', cardTypes: ['Credit Card', 'Debit Card'] },
  { id: 'kotak-bank', name: 'Kotak Mahindra Bank', logo: countryImage('in', 'banks', 'kotak-bank.svg'), offersCount: 22, maxCashback: '8% Cashback', cardTypes: ['Credit Card', 'Debit Card'] },
  { id: 'yes-bank', name: 'Yes Bank', logo: countryImage('in', 'banks', 'yes-bank.svg'), offersCount: 18, maxCashback: '7% Instant Discount', cardTypes: ['Credit Card'] },
];

const BANKS_US: Bank[] = [
  { id: 'chase', name: 'Chase', logo: countryImage('us', 'banks', 'chase.svg'), offersCount: 30, maxCashback: '10% Cashback', cardTypes: ['Credit Card', 'Debit Card'], featured: true },
  { id: 'bank-of-america', name: 'Bank of America', logo: countryImage('us', 'banks', 'bank-of-america.svg'), offersCount: 24, maxCashback: '8% Cashback', cardTypes: ['Credit Card', 'Debit Card'] },
  { id: 'citi', name: 'Citi', logo: countryImage('us', 'banks', 'citi.svg'), offersCount: 20, maxCashback: '7% Cashback', cardTypes: ['Credit Card'], featured: true },
  { id: 'wells-fargo', name: 'Wells Fargo', logo: countryImage('us', 'banks', 'wells-fargo.svg'), offersCount: 16, maxCashback: '6% Cashback', cardTypes: ['Credit Card', 'Debit Card'] },
];

const BANKS_BY_COUNTRY: Record<string, Bank[]> = { in: BANKS_IN, us: BANKS_US };

export function getBanks(country: string): Bank[] {
  return BANKS_BY_COUNTRY[country] ?? BANKS_IN;
}
