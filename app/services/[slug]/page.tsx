import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getService, services, primaryServices } from '@/content/services';
import { getProjects } from '@/lib/content';
import { destinationFor, projectPresentation } from '@/lib/project-presentation';
import { countryName } from '@/lib/countries';
import '../services.css';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return services.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  return { title: service?.title ?? '服务未找到', description: service?.description };
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const contactHref = `/contact?service=${service.slug}`;
  const projects = getProjects();
  return (
    <div className="service-page container">
      <nav className="service-breadcrumb" aria-label="面包屑"><Link href="/#services">佳鼎服务</Link><span aria-hidden="true">/</span><span>{service.title}</span></nav>
      <header className="service-hero">
        <div className="service-hero-copy"><p className="eyebrow">{service.english}</p><h1>{service.title}</h1><p className="service-headline">{service.headline}</p><p className="service-intro">{service.intro}</p>
          <div className="service-hero-actions"><Link href={contactHref} className="button button-primary">咨询这项服务 ↗</Link><a href="#service-preparation" className="text-link">先了解如何准备 ↓</a></div>
          <p className="service-hero-footnote">从你的需求出发，一起把下一步想清楚。</p>
        </div>
        <figure className="service-hero-photo"><Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 760px) 100vw, 560px" priority unoptimized /><figcaption><small>JARDINS CONSULTING</small><span>每一程，<br />都有自己的方向。</span></figcaption></figure>
      </header>

      {service.subServices && <section className="service-section" aria-labelledby="visa-directions-title"><div className="service-section-heading"><p className="eyebrow">CHOOSE YOUR PURPOSE</p><h2 id="visa-directions-title">这一次，你准备为什么出发？</h2><p>选择对应方向，进一步了解准备事项。</p></div><div className="visa-direction-grid">{service.subServices.map(slug => {
        const item = getService(slug);
        return item && <Link href={`/services/${slug}`} className="visa-direction-card" key={slug}><p className="eyebrow">{item.english}</p><h3>{item.title}<span aria-hidden="true">↗</span></h3><p>{item.description}</p><span>了解这项签证服务 →</span></Link>;
      })}</div></section>}

      {service.pathways && <section className="service-section" aria-labelledby="employer-pathways-title"><div className="service-section-heading"><p className="eyebrow">EMPLOYER-RELATED PATHWAYS</p><h2 id="employer-pathways-title">按目的地，分别了解。</h2><p>以下为官方资料入口，供进一步阅读；具体类别、开放情况及服务范围需另行确认。</p></div><div className="employer-pathways">{service.pathways.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.description}</p><a href={item.href} target="_blank" rel="noopener noreferrer">{item.label} ↗</a></article>)}</div><p className="service-reference-note">资料整理日期：2026-12-22。申请要求与程序以对应官方机构的最新信息为准。</p></section>}

      <section className="service-section" aria-labelledby="service-needs-title"><div className="service-section-heading"><p className="eyebrow">START WITH YOUR GOALS</p><h2 id="service-needs-title">这些想法，是否也在你的计划里？</h2></div>
        <ul className="service-needs">{service.needs.map((need, index) => <li key={need}><span aria-hidden="true">0{index + 1}</span><p>{need}</p></li>)}</ul>
      </section>

      <section className="service-section" aria-labelledby="service-support-title"><div className="service-section-heading"><p className="eyebrow">HOW WE CAN HELP</p><h2 id="service-support-title">佳鼎，陪你从这里开始。</h2><p>先了解情况，再明确方向与准备重点。</p></div>
        <div className="service-support-grid">{service.support.map((item, index) => <article key={item.title}><span aria-hidden="true">0{index + 1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div>
      </section>

      {service.projectGroups.length > 0 && <section className="service-section service-projects" aria-labelledby="service-projects-title"><div className="service-section-heading"><p className="eyebrow">EXPLORE YOUR OPTIONS</p><h2 id="service-projects-title">从相关项目，进一步了解。</h2><p>以下为项目资料入口，适用要求及身份性质请在详情页分别核对。</p></div>
        {service.projectGroups.map(group => <div className="service-project-group" key={group.title}><div className="service-group-heading"><h3>{group.title}</h3><p>{group.description}</p></div><div className="service-project-grid">{group.slugs.flatMap(slug => {
          const project = projects.find(item => item.slug === slug);
          if (!project) return [];
          return [<Link className="service-project-card" key={slug} href={`/projects/${slug}`}><div className="service-project-photo"><Image src={destinationFor(project.country, project.slug).image} alt="" fill sizes="(max-width: 760px) 35vw, 150px" unoptimized /></div><div><small>{countryName(project.country)} · {projectPresentation(project).status}</small><h4>{project.title}</h4><span>了解项目 ↗</span></div></Link>];
        })}</div></div>)}
      </section>}

      <section className="service-section service-process" aria-labelledby="service-process-title"><div className="service-section-heading"><p className="eyebrow">ONE STEP AT A TIME</p><h2 id="service-process-title">把沟通，变成清晰的下一步。</h2></div>
        <ol>{[
          ['说说你的计划', '通过微信或邮件，介绍背景、目标与最关心的问题。'],
          ['一起梳理方向', '结合具体情况，讨论需要进一步确认的信息与准备事项。'],
          ['确认下一步', '沟通具体服务范围、分工及后续安排后，再推进准备。'],
        ].map(([title, text], index) => <li key={title}><span aria-hidden="true">0{index + 1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>

      <div className="service-preparation-layout service-section">
        <section id="service-preparation" className="service-preparation" aria-labelledby="service-prep-title"><p className="eyebrow">BEFORE WE TALK</p><h2 id="service-prep-title">带着这些信息，<br />让沟通更有重点。</h2><ul>{service.preparation.map(item => <li key={item}>{item}</li>)}</ul><Link href={contactHref} className="button">准备好了，联系顾问 ↗</Link><p className="service-prep-note">初次咨询先概括情况即可；具体材料可在确认用途与提交方式后提供。</p></section>
        <section className="service-questions" aria-labelledby="service-faq-title"><p className="eyebrow">A FEW THINGS TO KNOW</p><h2 id="service-faq-title">你可能还想了解。</h2>{service.questions.map(item => <details key={item.question}><summary>{item.question}<span aria-hidden="true">＋</span></summary><p>{item.answer}</p></details>)}<div className="service-faq-note"><h3>从了解，到确认。</h3><p>本页介绍服务与咨询准备方向。实际服务范围与安排以沟通确认为准；具体申请要求请结合官方信息及适用的专业意见核对。</p></div></section>
      </div>

      <aside className="service-next-step"><div><p className="eyebrow">YOUR NEXT CHAPTER</p><h2>聊聊你的{service.title}计划。</h2><p>微信沟通初步想法，邮件介绍详细背景。</p></div><Link href={contactHref} className="button button-primary">咨询{service.title} ↗</Link></aside>
      <nav className="service-other" aria-label="其他服务"><span>也可以了解</span>{primaryServices.filter(item => item.slug !== service.slug).map(item => <Link key={item.slug} href={`/services/${item.slug}`}>{item.title} ↗</Link>)}</nav>
      <p className="service-image-note">配图为 AI 生成的生活与目的地氛围示意，不代表真实客户、团队或案例。</p>
    </div>
  );
}
