'use client';

import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import type { ProjectMeta } from '@/types/project';
import { countryName } from '@/lib/countries';

interface ProjectListClientProps {
  initialProjects: ProjectMeta[];
  countries: string[];
  programTags: string[];
}

function normalize(value: string) {
  return value.toLowerCase().replace(/[\s-]+/g, '');
}

export function ProjectListClient({
  initialProjects,
  countries,
  programTags,
}: ProjectListClientProps) {
  const searchParams = useSearchParams();
  const [country, setCountry] = useState(() => searchParams.get('country') ?? '');
  const [tag, setTag] = useState(() => searchParams.get('tag') ?? '');
  const [q, setQ] = useState(() => searchParams.get('q') ?? '');
  useEffect(() => {
    setCountry(searchParams.get('country') ?? '');
    setTag(searchParams.get('tag') ?? '');
    setQ(searchParams.get('q') ?? '');
  }, [searchParams]);

  const filtered = useMemo(
    () =>
      initialProjects.filter((p) => {
        if (country && p.country !== country) return false;
        if (tag && !p.programTags.includes(tag)) return false;
        const terms = [p.title, p.summary, p.country, countryName(p.country), ...p.programTags]
          .join(' ')
          .toLowerCase();
        return !q.trim() || normalize(terms).includes(normalize(q));
      }),
    [initialProjects, country, tag, q],
  );

  function reset() {
    setCountry('');
    setTag('');
    setQ('');
  }

  return (
    <>
      <div className="filter-bar" role="search" aria-label="筛选项目">
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          aria-label="按国家筛选"
        >
          <option value="">全部国家</option>
          {countries.map((c) => (
            <option key={c} value={c}>
              {countryName(c)}
            </option>
          ))}
        </select>
        <select value={tag} onChange={(e) => setTag(e.target.value)} aria-label="按项目标签筛选">
          <option value="">全部项目标签</option>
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
          placeholder="搜索项目名称、国家、关键词…"
          aria-label="站内搜索"
        />
      </div>
      <p className="result-count" role="status" aria-live="polite">
        共 {filtered.length} 个项目
      </p>
      <ul className="project-results">
        {filtered.length === 0 ? (
          <li className="empty-results">
            暂时没有找到匹配项目。
            <button type="button" onClick={reset} className="button button-secondary">
              清除筛选
            </button>
          </li>
        ) : (
          filtered.map((p) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}`} className="project-result">
                <div className="result-tags">
                  <span className="result-country">{countryName(p.country)}</span>
                  {p.programTags.map((t) => (
                    <span key={t} className="result-tag">
                      {t}
                    </span>
                  ))}
                </div>
                <h2>{p.title}</h2>
                <p>{p.summary}</p>
                <div className="result-footer">
                  <span>资料核对：{p.lastReviewed || '待核对'}</span>
                  <span className="text-link">
                    阅读详情 <span aria-hidden="true">↗</span>
                  </span>
                </div>
              </Link>
            </li>
          ))
        )}
      </ul>
    </>
  );
}
