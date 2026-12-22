import type { Metadata } from 'next';
import { Suspense } from 'react';
import { getProjects, getCountries, getProgramTags } from '@/lib/content';
import { ProjectListClient } from './ProjectListClient';

export const metadata: Metadata = {
  title: '移民项目',
  description: '按国家与关键词查阅移民项目参考资料。',
};

export default function ProjectsPage() {
  return (
    <div className="page-shell">
      <div className="page-intro">
        <p className="eyebrow">FIND YOUR DIRECTION</p>
        <h1>先了解，再选择。</h1>
        <p>按国家、项目或关键词，找到你想了解的方向。</p>
      </div>
      <Suspense fallback={<p role="status">正在载入项目资料…</p>}>
        <ProjectListClient
          initialProjects={getProjects()}
          countries={getCountries()}
          programTags={getProgramTags()}
        />
      </Suspense>
    </div>
  );
}
