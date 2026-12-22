import type { Metadata } from 'next';
import Image from 'next/image';
import { Suspense } from 'react';
import { getProjects, getCountries } from '@/lib/content';
import { ProjectListClient } from './ProjectListClient';
import { destinationFor } from '@/lib/project-presentation';

export const metadata: Metadata = {
  title: '移民项目',
  description: '按国家与关键词查阅移民项目参考资料。',
};

export default function ProjectsPage() {
  const projects = getProjects();
  const countries = getCountries();
  return (
    <div className="project-discovery container">
      <section className="discovery-hero" aria-labelledby="discovery-title">
        <div className="discovery-hero-copy">
          <p className="eyebrow">EXPLORE YOUR NEXT CHAPTER</p>
          <h1 id="discovery-title">下一程，<br /><span>有不止一种可能。</span></h1>
          <p>从你向往的目的地出发。<br />了解不同路径，为生活的下一步找到方向。</p>
          <div className="discovery-stats"><span><b>{countries.length}</b> 个目的地</span><i aria-hidden="true" /><span><b>{projects.length}</b> 条项目路径</span></div>
        </div>
        <figure className="discovery-hero-image">
          <Image src={destinationFor('AU').image} alt="悉尼港目的地氛围示意" fill sizes="(max-width: 760px) 100vw, 50vw" priority unoptimized />
          <figcaption><span>看见远方，也看清每一步。</span><small>DESTINATION INSPIRATION</small></figcaption>
        </figure>
      </section>
      <Suspense fallback={<p role="status">正在载入项目资料…</p>}>
        <ProjectListClient
          initialProjects={projects}
          countries={countries}
        />
      </Suspense>
    </div>
  );
}
