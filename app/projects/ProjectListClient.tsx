'use client';

import { useMemo, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import type { ProjectMeta } from '@/types/project';
import { countryName } from '@/lib/countries';
import { destinationFor, destinationOrder, projectCategories, projectPresentation } from '@/lib/project-presentation';

function normalize(value: string) {
  return value.toLowerCase().replace(/[\s-]+/g, '');
}

export function ProjectListClient({ initialProjects, countries }: { initialProjects: ProjectMeta[]; countries: string[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const country = searchParams.get('country') ?? '';
  const legacyTag = searchParams.get('tag') ?? '';
  const type = projectCategories.find(c => c.id === searchParams.get('type'))?.id ?? 'all';
  const urlQuery = searchParams.get('q') ?? '';
  const [q, setQ] = useState(urlQuery);
  useEffect(() => { setQ(urlQuery); }, [urlQuery]);
  // The filter UI mounts inside Suspense, so also resolve incoming anchors after mount.
  useEffect(() => {
    if (window.location.hash === '#project-results') {
      document.getElementById('project-results')?.scrollIntoView({ block: 'start' });
    }
  }, [country]);

  function update(patch: Record<string, string>) {
    const params = new URLSearchParams(searchParams.toString());
    if (q.trim()) params.set('q', q.trim()); else params.delete('q');
    for (const [key, value] of Object.entries(patch)) {
      if (value && value !== 'all') params.set(key, value); else params.delete(key);
    }
    router.replace(`/projects${params.size ? `?${params.toString()}` : ''}`, { scroll: false });
  }

  function reset() { setQ(''); router.replace('/projects', { scroll: false }); }

  const filtered = useMemo(() => initialProjects.filter(project => {
    if (country && project.country !== country) return false;
    if (type !== 'all' && projectPresentation(project).category !== type) return false;
    if (legacyTag && !project.programTags.includes(legacyTag)) return false;
    return !q.trim() || normalize([project.title, project.summary, project.country, countryName(project.country), ...project.programTags].join(' ')).includes(normalize(q));
  }), [initialProjects, country, type, legacyTag, q]);

  const orderedCountries = [...countries].sort((a, b) => {
    const aIndex = destinationOrder.indexOf(a); const bIndex = destinationOrder.indexOf(b);
    return (aIndex < 0 ? 99 : aIndex) - (bIndex < 0 ? 99 : bIndex);
  });
  const hasFilters = Boolean(country || type !== 'all' || q || legacyTag);

  return (
    <>
      <section className="destination-section" aria-labelledby="destinations-title">
        <div className="discovery-section-heading"><div><p className="eyebrow">CHOOSE A DESTINATION</p><h2 id="destinations-title">你向往的生活，在哪里？</h2></div><span>选择目的地，探索项目</span></div>
        <div className="destination-deck" role="group" aria-label="按目的地筛选">
          <button type="button" className={`destination-tile destination-all${!country ? ' is-selected' : ''}`} aria-pressed={!country} onClick={() => update({ country: '' })}>
            <span className="destination-count">{initialProjects.length} 个项目</span><span className="destination-all-orbit" aria-hidden="true">↗</span><span className="destination-tile-label"><small>THE WORLD AWAITS</small><strong>全部目的地</strong></span>
          </button>
          {orderedCountries.map(code => {
            const destination = destinationFor(code); const count = initialProjects.filter(p => p.country === code).length;
            return <button type="button" className={`destination-tile${country === code ? ' is-selected' : ''}`} key={code} aria-pressed={country === code} onClick={() => update({ country: code })}>
              <Image src={destination.image} alt="" fill sizes="(max-width: 760px) 70vw, 25vw" unoptimized />
              <span className="destination-count">{count} 个项目</span>
              <span className="destination-tile-label"><small>{destination.english}</small><strong>{countryName(code)} <span aria-hidden="true">↗</span></strong></span>
            </button>;
          })}
        </div>
      </section>
      <section className="project-explorer" aria-labelledby="project-results-title">
        <div id="project-results" className="discovery-section-heading"><div><p className="eyebrow">FIND YOUR PATH</p><h2 id="project-results-title">从目标，找到你的路径。</h2></div><p className="explorer-count" role="status" aria-live="polite">{country ? `${countryName(country)} · ` : ''}{filtered.length} 个项目</p></div>
        <div className="explorer-toolbar">
          <div className="category-segments" role="group" aria-label="按申请方向筛选">
            {projectCategories.map(category => <button type="button" key={category.id} aria-pressed={type === category.id} onClick={() => update({ type: category.id, tag: '' })}>{category.label}</button>)}
          </div>
          <form className="explorer-search" role="search" onSubmit={event => { event.preventDefault(); update({}); }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.6"/><path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.6"/></svg>
            <input type="search" value={q} onChange={event => setQ(event.target.value)} onBlur={() => { if(q.trim() !== urlQuery) update({}); }} placeholder="搜索项目、国家或关键词" aria-label="搜索移民项目" />
            <button type="submit" aria-label="搜索项目">→</button>
          </form>
        </div>
        {hasFilters && <div className="explorer-active-filters"><span>当前选择：{[country && countryName(country), type !== 'all' && projectCategories.find(c => c.id === type)?.label, legacyTag, q.trim()].filter(Boolean).join(' / ')}</span><button type="button" onClick={reset}>清除全部 ×</button></div>}
        <ul className="project-card-grid">
          {!filtered.length ? <li className="explorer-empty"><span aria-hidden="true">⌕</span><h3>暂时没有找到匹配项目</h3><p>试试其他目的地或申请方向，也可以直接与佳鼎顾问沟通。</p><button type="button" className="button button-primary" onClick={reset}>查看全部项目</button><Link href="/contact" className="text-link">联系顾问 →</Link></li> : filtered.map(project => {
            const info = projectPresentation(project); const destination = destinationFor(project.country, project.slug);
            return <li key={project.slug}><Link className="discovery-project-card" href={`/projects/${project.slug}`}>
              <div className="discovery-project-image"><Image src={destination.image} alt="" fill sizes="(max-width: 760px) 100vw, 50vw" unoptimized /><span>{countryName(project.country)} · {info.status}</span></div>
              <div className="discovery-project-copy"><p className="discovery-project-code">{info.shortName}</p><h3>{project.title}</h3><p className="discovery-project-summary">{project.summary}</p><div className="discovery-project-focus"><span>了解重点</span>{info.focus}</div><div className="discovery-project-footer"><span>核对于 {project.lastReviewed || '待核对'}</span><b>探索项目 <span aria-hidden="true">↗</span></b></div></div>
            </Link></li>;
          })}
        </ul>
      </section>
      <aside className="discovery-help"><div><p className="eyebrow">LET’S FIND OUT TOGETHER</p><h2>还没找到适合的方向？</h2><p>不必急于决定。先聊聊你的背景与目标，一起把下一步想得更清楚。</p></div><Link href="/contact" className="button button-primary">与佳鼎顾问聊聊 ↗</Link></aside>
      <p className="destination-image-note">配图为 AI 生成的目的地氛围示意。项目授予的身份与后续条件不同，具体申请要求请查阅详情及官方来源。</p>
    </>
  );
}
