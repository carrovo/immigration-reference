'use client';

import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';

interface SearchBoxProps {
  placeholder?: string;
  className?: string;
}

export function SearchBox({
  placeholder = '搜索…',
  className = '',
}: SearchBoxProps) {
  const router = useRouter();
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = value.trim();
    if (q) {
      router.push(`/projects?q=${encodeURIComponent(q)}`);
    } else {
      router.push('/projects');
    }
  };

  return (
    <form onSubmit={handleSubmit} className={className}>
      <div className="flex gap-2">
        <input
          ref={inputRef}
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-lg border border-stone-300 dark:border-stone-600 bg-white dark:bg-stone-800 px-4 py-2.5 text-stone-800 dark:text-stone-200 placeholder:text-stone-400"
          aria-label="站内搜索"
        />
        <button
          type="submit"
          className="shrink-0 rounded-lg bg-teal-600 px-4 py-2.5 font-medium text-white hover:bg-teal-700"
        >
          搜索
        </button>
      </div>
    </form>
  );
}
