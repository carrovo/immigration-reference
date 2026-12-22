import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { getProjects, getCountries, getProgramTags } from '@/lib/content';
import { ProjectListClient } from './ProjectListClient';
import { countryName } from '@/lib/countries';

export const metadata: Metadata = {
  title: '移民项目',
  description: '按国家与关键词查阅移民项目参考资料。',
};

export default function ProjectsPage() {
  const projects = getProjects();
  const countries = getCountries();
  return (
    <div className="page-shell">
      <div className="page-intro">
        <p className="eyebrow">FIND YOUR DIRECTION</p>
        <h1>先了解，再选择。</h1>
        <p>从人才与技术移民，到投资与居留路径。先看项目定位，再比较要求与准备事项。</p>
      </div>
      <nav className="project-browse" aria-label="按目的地浏览项目">
        <Link href="/projects">全部项目</Link>
        {countries.map(country => <Link key={country} href={`/projects?country=${country}`}>{countryName(country)}</Link>)}
      </nav>
      <p className="project-reading-note">每篇资料包含项目定位、核心要求、申请流程、咨询准备和官方来源。居留许可、人才签证与永久居民申请的身份性质不同，请结合个人目标比较。</p>
      <Suspense fallback={<p role="status">正在载入项目资料…</p>}>
        <ProjectListClient
          initialProjects={projects}
          countries={countries}
          programTags={getProgramTags()}
        />
      </Suspense>
    </div>
  );
}
