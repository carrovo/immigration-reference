'use client';

import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import type { ProjectMeta } from '@/types/project';

interface ProjectListClientProps {
  initialProjects: ProjectMeta[];
  countries: string[];
  programTags: string[];
}

export function ProjectListClient({
  initialProjects,
  countries,
  programTags,
}: ProjectListClientProps) {
  const searchParams = useSearchParams();
  const [country, setCountry] = useState<string>(() => searchParams.get('country') ?? '');
  const [tag, setTag] = useState<string>(() => searchParams.get('tag') ?? '');
  const [q, setQ] = useState(() => searchParams.get('q') ?? '');

  useEffect(() => {
    setCountry(searchParams.get('country') ?? '');
    setTag(searchParams.get('tag') ?? '');
    setQ(searchParams.get('q') ?? '');
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = initialProjects;
    if (country) list = list.filter((p) => p.country === country);
    if (tag) list = list.filter((p) => p.programTags.includes(tag));
    if (q.trim()) {
      const lower = q.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(lower) ||
          p.summary.toLowerCase().includes(lower) ||
          p.country.toLowerCase().includes(lower) ||
          p.programTags.some((t) => t.toLowerCase().includes(lower))
      );
    }
    return list;
  }, [initialProjects, country, tag, q]);

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-3">
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="rounded-lg border border-stone-300 dark:border-stone-600 bg-white dark:bg-stone-800 px-3 py-2 text-sm text-stone-800 dark:text-stone-200"
          aria-label="按国家筛选"
        >
          <option value="">全部国家</option>
          {countries.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          className="rounded-lg border border-stone-300 dark:border-stone-600 bg-white dark:bg-stone-800 px-3 py-2 text-sm text-stone-800 dark:text-stone-200"
          aria-label="按项目标签筛选"
        >
          <option value="">全部标签</option>
          {programTags.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="搜索项目名称、摘要、标签…"
          className="min-w-[200px] flex-1 rounded-lg border border-stone-300 dark:border-stone-600 bg-white dark:bg-stone-800 px-3 py-2 text-sm text-stone-800 dark:text-stone-200 placeholder:text-stone-400"
          aria-label="站内搜索"
        />
      </div>
      <ul className="space-y-3">
        {filtered.length === 0 ? (
          <li className="py-8 text-center text-stone-500 dark:text-stone-400">
            暂无匹配项目
          </li>
        ) : (
          filtered.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/projects/${p.slug}`}
                className="block rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800/50 p-4 hover:border-teal-400 dark:hover:border-teal-600 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors"
              >
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-teal-600 dark:text-teal-400">
                    {p.country}
                  </span>
                  {p.programTags.map((t) => (
                    <span
                      key={t}
                      className="text-xs rounded bg-stone-100 dark:bg-stone-700 px-1.5 py-0.5 text-stone-600 dark:text-stone-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h2 className="font-semibold text-stone-900 dark:text-stone-100">
                  {p.title}
                </h2>
                <p className="mt-1 text-sm text-stone-600 dark:text-stone-400 line-clamp-2">
                  {p.summary}
                </p>
              </Link>
            </li>
          ))
        )}
      </ul>
    </>
  );
}
