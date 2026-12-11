import React from 'react';
import Link from 'next/link';
import { BreadcrumbItem } from '@/shared/types';

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  align?: 'start' | 'center' | 'end';
  className?: string;
}

const ALIGN_CLASS: Record<NonNullable<BreadcrumbProps['align']>, string> = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
};

export default function Breadcrumb({ items, align = 'start', className = '' }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={`flex ${ALIGN_CLASS[align]} ${className}`}>
      <ol className="flex flex-wrap items-center gap-1.5 font-sans text-xs leading-none">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              {idx > 0 && (
                <span className="material-symbols-outlined text-[13px] leading-none text-gray-400 dark:text-gray-500 select-none" aria-hidden="true">
                  chevron_right
                </span>
              )}
              {isLast || !item.href ? (
                <span aria-current={isLast ? 'page' : undefined} className="font-bold text-[#0066FF] dark:text-blue-400">
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="font-medium text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary-light transition-colors"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
