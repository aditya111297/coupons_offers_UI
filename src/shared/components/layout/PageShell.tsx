import React from 'react';
import Breadcrumb from '@/shared/components/navigation/Breadcrumb';
import { BreadcrumbItem } from '@/shared/types';

interface PageShellProps {
  breadcrumb?: BreadcrumbItem[];
  children: React.ReactNode;
  /** Pages with the fixed mobile bottom tab bar need extra bottom clearance. */
  bottomBarSpace?: boolean;
}

/**
 * THE page wrapper — single source of truth for the breadcrumb row,
 * page gutters (.page-container) and vertical page padding, so every
 * routed page renders these identically.
 */
export default function PageShell({ breadcrumb, children, bottomBarSpace = false }: PageShellProps) {
  return (
    <div className={bottomBarSpace ? 'w-full max-w-full min-w-0 overflow-x-clip pt-3 pb-24 md:pb-16' : 'w-full max-w-full min-w-0 overflow-x-clip pt-3 pb-16'}>
      <div className="page-container w-full max-w-full min-w-0">
        {breadcrumb && breadcrumb.length > 0 && (
          <Breadcrumb className="mb-3" items={breadcrumb} />
        )}
        {children}
      </div>
    </div>
  );
}
