import { Suspense } from 'react';
import { getProjects, getCountries, getProgramTags } from '@/lib/content';
import { ProjectListClient } from './ProjectListClient';

export default function ProjectsPage() {
  const projects = getProjects();
  const countries = getCountries();
  const programTags = getProgramTags();

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 md:py-8">
      <h1 className="text-2xl font-bold text-stone-900 dark:text-stone-100 mb-2">
        项目列表
      </h1>
      <p className="text-stone-600 dark:text-stone-400 mb-6">
        按国家与项目标签筛选，点击进入详情。
      </p>
      <Suspense fallback={<div className="text-stone-500">加载中…</div>}>
        <ProjectListClient
        initialProjects={projects}
        countries={countries}
        programTags={programTags}
        />
      </Suspense>
    </div>
  );
}
