'use client';

import React, { useState } from 'react';
import AccountLayout from '@/shared/components/layout/AccountLayout';
import Link from 'next/link';
import { localeHref } from '@/shared/lib/locale';

interface SubmissionsPageProps {
  country: string;
}

type SubmissionStatus = 'Approved' | 'Pending' | 'Rejected';
type SubmissionType = 'Coupon' | 'Deal';

interface Submission {
  id: string;
  store: string;
  storeInitial: string;
  storeColor: string;
  title: string;
  type: SubmissionType;
  submittedOn: string;
  status: SubmissionStatus;
}

const SUBMISSIONS: Submission[] = [
  {
    id: 'sub-1',
    store: 'Amazon',
    storeInitial: 'A',
    storeColor: 'bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-400',
    title: 'Flat 20% Off on Electronics',
    type: 'Coupon',
    submittedOn: 'Aug 24, 2026',
    status: 'Approved',
  },
  {
    id: 'sub-2',
    store: 'Myntra',
    storeInitial: 'M',
    storeColor: 'bg-pink-100 text-pink-600 dark:bg-pink-900/40 dark:text-pink-400',
    title: 'Extra 10% Off End of Season Sale',
    type: 'Deal',
    submittedOn: 'Aug 21, 2026',
    status: 'Pending',
  },
  {
    id: 'sub-3',
    store: 'Swiggy',
    storeInitial: 'S',
    storeColor: 'bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-400',
    title: 'Free Delivery on Orders Above $15',
    type: 'Coupon',
    submittedOn: 'Aug 18, 2026',
    status: 'Approved',
  },
  {
    id: 'sub-4',
    store: 'Nike',
    storeInitial: 'N',
    storeColor: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
    title: 'Buy 1 Get 1 Free on Selected Sneakers',
    type: 'Deal',
    submittedOn: 'Aug 12, 2026',
    status: 'Rejected',
  },
  {
    id: 'sub-5',
    store: 'Booking.com',
    storeInitial: 'B',
    storeColor: 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400',
    title: '15% Off Weekend Getaways',
    type: 'Coupon',
    submittedOn: 'Aug 07, 2026',
    status: 'Pending',
  },
  {
    id: 'sub-6',
    store: 'Zomato',
    storeInitial: 'Z',
    storeColor: 'bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400',
    title: '₹150 Off on Orders Above ₹499',
    type: 'Coupon',
    submittedOn: 'Jul 30, 2026',
    status: 'Approved',
  },
];

const STATUS_STYLES: Record<SubmissionStatus, string> = {
  Approved: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400',
  Pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
  Rejected: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400',
};

const TYPE_STYLES: Record<SubmissionType, string> = {
  Coupon: 'bg-primary/10 text-primary',
  Deal: 'bg-secondary/20 text-amber-700 dark:text-amber-400',
};

export default function SubmissionsPage({ country }: SubmissionsPageProps) {
  const [activePage, setActivePage] = useState(1);

  return (
    <AccountLayout
      country={country}
      active="submissions"
      title="My Submissions"
      action={
        <Link
          href={localeHref(country, '/submit-deal')}
          className="inline-flex items-center gap-2 bg-primary text-white font-bold text-xs md:text-sm px-4 py-2.5 rounded-xl shadow-btn-blue hover:bg-blue-700 transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-[16px] leading-none">add_circle</span>
          Submit New Deal
        </Link>
      }
    >
      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-4 md:p-5 shadow-xs overflow-hidden">
          <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
            <span className="material-symbols-outlined text-[18px] leading-none text-primary">upload_file</span>
          </div>
          <p className="font-display font-black text-2xl text-gray-900 dark:text-white leading-none">24</p>
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1">Total Submissions</p>
        </div>
        <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-4 md:p-5 shadow-xs overflow-hidden">
          <div className="w-9 h-9 rounded-xl bg-green-100 dark:bg-green-900/40 flex items-center justify-center mb-3">
            <span className="material-symbols-outlined text-[18px] leading-none text-success">task_alt</span>
          </div>
          <p className="font-display font-black text-2xl text-gray-900 dark:text-white leading-none">18</p>
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1">Approved</p>
        </div>
        <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-4 md:p-5 shadow-xs overflow-hidden">
          <div className="w-9 h-9 rounded-xl bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center mb-3">
            <span className="material-symbols-outlined text-[18px] leading-none text-purple-600 dark:text-purple-400">hourglass_top</span>
          </div>
          <p className="font-display font-black text-2xl text-gray-900 dark:text-white leading-none">4</p>
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1">Pending</p>
        </div>
      </div>

      {/* Data table */}
      <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/40">
                <th className="text-left font-bold text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 px-5 py-3.5">
                  Store
                </th>
                <th className="text-left font-bold text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 px-5 py-3.5">
                  Offer Title
                </th>
                <th className="text-left font-bold text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 px-5 py-3.5">
                  Submitted
                </th>
                <th className="text-left font-bold text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 px-5 py-3.5">
                  Status
                </th>
                <th className="text-right font-bold text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 px-5 py-3.5">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {SUBMISSIONS.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-gray-100 dark:border-gray-800 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center font-display font-bold text-xs shrink-0 ${row.storeColor}`}
                      >
                        {row.storeInitial}
                      </div>
                      <span className="font-bold text-gray-900 dark:text-white whitespace-nowrap">{row.store}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-col gap-1">
                      <span className="font-semibold text-gray-800 dark:text-gray-200">{row.title}</span>
                      <span
                        className={`inline-flex w-fit items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${TYPE_STYLES[row.type]}`}
                      >
                        {row.type}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-gray-600 dark:text-gray-400 font-medium whitespace-nowrap">
                    {row.submittedOn}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${STATUS_STYLES[row.status]}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        title="View"
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-[16px] leading-none">visibility</span>
                      </button>
                      <button
                        type="button"
                        title="Edit"
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-[16px] leading-none">edit</span>
                      </button>
                      <button
                        type="button"
                        title="Details"
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-[16px] leading-none">info</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-t border-gray-100 dark:border-gray-800">
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">Showing 1–6 of 24 submissions</p>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActivePage((p) => Math.max(1, p - 1))}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              disabled={activePage === 1}
            >
              <span className="material-symbols-outlined text-[16px] leading-none">chevron_left</span>
            </button>
            {[1, 2].map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setActivePage(page)}
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold transition-colors ${
                  activePage === page
                    ? 'bg-primary text-white'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setActivePage((p) => Math.min(2, p + 1))}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              disabled={activePage === 2}
            >
              <span className="material-symbols-outlined text-[16px] leading-none">chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    </AccountLayout>
  );
}
