'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { TOCItem } from '@/lib/toc';

interface TOCProps {
  items: TOCItem[];
  className?: string;
}

export function TOC({ items, className = '' }: TOCProps) {
  const [open, setOpen] = useState(false);

  if (!items.length) return null;

  return (
    <nav
      className={`rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800/50 overflow-hidden ${className}`}
      aria-label="本页目录"
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full px-4 py-3 text-left font-medium text-stone-800 dark:text-stone-200 flex items-center justify-between md:hidden"
        aria-expanded={open}
      >
        本页目录
        <span className="text-stone-500">{open ? '▲' : '▼'}</span>
      </button>
      <div className={`${open ? 'block' : 'hidden'} md:block`}>
        <div className="px-4 py-2 text-sm font-medium text-stone-500 dark:text-stone-400 border-b border-stone-200 dark:border-stone-700">
          本页目录
        </div>
        <ul className="py-2 max-h-[70vh] overflow-y-auto">
          {items.map((item) => (
            <li key={item.id} className={item.level === 3 ? 'pl-4' : ''}>
              <Link
                href={`#${item.id}`}
                className="block px-4 py-1.5 text-sm text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700/50 hover:text-teal-600 dark:hover:text-teal-400"
                onClick={() => setOpen(false)}
              >
                {item.text}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

