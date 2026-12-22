'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function SearchBox({
  placeholder = '搜索项目名称、国家、关键词…',
  className = '',
}: {
  placeholder?: string;
  className?: string;
}) {
  const router = useRouter();
  const [value, setValue] = useState('');
  return (
    <form
      className={`search-box ${className}`}
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        const q = value.trim();
        router.push(q ? `/projects?q=${encodeURIComponent(q)}` : '/projects');
      }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        aria-label="搜索项目资料"
      />
      <button type="submit" aria-label="搜索">
        →
      </button>
    </form>
  );
}
