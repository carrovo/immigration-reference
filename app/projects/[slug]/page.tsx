import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { countryName } from '@/lib/countries';
import { compileMDX } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import { getProjects, getProjectBySlug, getAllProjectSlugs } from '@/lib/content';
import { extractTOCFromContent } from '@/lib/toc';
import { TOC } from '@/components/TOC';
import { SourcesList } from '@/components/SourcesList';
import { Disclaimer } from '@/components/Disclaimer';
import { getMDXComponents } from '@/components/mdx-components';
import { rehypeHeadingId } from '@/lib/rehype-heading-id';
import { destinationFor, projectPresentation } from '@/lib/project-presentation';

interface PageProps { params: Promise<{ slug: string }>; }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = getProjectBySlug(slug);
  return { title: doc?.title ?? '项目未找到', description: doc?.summary };
}
export async function generateStaticParams() {
  return getAllProjectSlugs().map(slug => ({ slug }));
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const doc = getProjectBySlug(slug);
  if (!doc) notFound();
  const info = projectPresentation(doc);
  const destination = destinationFor(doc.country, doc.slug);
  const tocItems = extractTOCFromContent(doc.content);
  const components = getMDXComponents({
    p: ({ children, ...props }) => {
      if (typeof children === 'string' && children.includes(' → ')) {
        return <ol className="project-flow-steps">{children.split(' → ').map((step, index) => <li key={index}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><p>{step}</p></li>)}</ol>;
      }
      return <p {...props}>{children}</p>;
    },
    table: props => <div className="project-table-wrap"><table {...props} /></div>,
  });
  const sections = await Promise.all(doc.content.split(/(?=^##\s)/m).filter(part => part.trim()).map(async source => {
    const { content } = await compileMDX({ source, components, options: { mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeHeadingId] } } });
    return content;
  }));
  const related = getProjects().filter(project => project.slug !== slug).sort((a, b) => Number(b.country === doc.country) - Number(a.country === doc.country)).slice(0, 3);

  return (
    <div className="project-detail container">
      <nav className="detail-breadcrumb" aria-label="面包屑"><Link href="/projects">移民项目</Link><span aria-hidden="true">/</span><Link href={`/projects?country=${doc.country}`}>{countryName(doc.country)}</Link><span aria-hidden="true">/</span><span>{info.shortName}</span></nav>
      <header className="project-detail-hero">
        <Image src={destination.image} alt={destination.scene} fill sizes="(max-width: 760px) 100vw, 1120px" priority unoptimized />
        <div className="detail-hero-shade" />
        <div className="detail-hero-copy">
          <p className="detail-hero-country">{countryName(doc.country)}<span aria-hidden="true">·</span>{destination.english}</p>
          <p className="detail-hero-code">{info.shortName}</p>
          <h1>{doc.title}</h1>
          <p className="detail-hero-summary">{doc.summary}</p>
          <Link className="button detail-hero-cta" href="/contact">了解我的规划方向 <span aria-hidden="true">↗</span></Link>
        </div>
        <span className="detail-image-caption">AI 生成 · 目的地氛围示意</span>
      </header>
      <dl className="project-facts">
        <div><dt><span aria-hidden="true">01</span> 项目定位</dt><dd>{info.status}</dd></div>
        <div><dt><span aria-hidden="true">02</span> 了解重点</dt><dd>{info.focus}</dd></div>
        <div><dt><span aria-hidden="true">03</span> 资料核对</dt><dd>{doc.lastReviewed || '待核对'}<small>要求以官方最新信息为准</small></dd></div>
      </dl>
      <div className="project-detail-layout">
        <article className="project-detail-body" aria-label="项目详细介绍">
          {sections.map((content, index) => <section className="project-content-section" key={index}><span className="content-section-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><div className="prose-zone">{content}</div></section>)}
          <div className="project-sources-panel"><SourcesList sources={doc.sources} /><Disclaimer /></div>
        </article>
        <aside className="project-detail-sidebar">
          <TOC items={tocItems} className="detail-toc" />
          <div className="detail-advisor-card"><p className="eyebrow">JARDINS CONSULTING</p><h2>每一种路径，<br />都从了解你开始。</h2><p>带着背景与问题，和佳鼎一起梳理你的下一步。</p><Link className="button" href="/contact">微信与邮箱咨询 ↗</Link><Link className="detail-prepare-link" href="/assessment">先整理我的背景 →</Link></div>
        </aside>
      </div>
      <section className="detail-related" aria-labelledby="related-title">
        <div className="discovery-section-heading"><div><p className="eyebrow">KEEP EXPLORING</p><h2 id="related-title">也许，你还想了解。</h2></div><Link className="text-link" href="/projects">全部项目 ↗</Link></div>
        <div className="related-project-grid">{related.map(project => <Link className="related-project-card" href={`/projects/${project.slug}`} key={project.slug}><div><Image src={destinationFor(project.country, project.slug).image} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" unoptimized /></div><section><small>{countryName(project.country)} · {projectPresentation(project).status}</small><h3>{project.title}</h3><span>了解项目 ↗</span></section></Link>)}</div>
      </section>
      <aside className="discovery-help"><div><p className="eyebrow">YOUR NEXT CHAPTER</p><h2>让下一步，更具体一点。</h2><p>从个人背景与家庭目标出发，一起讨论适合你的准备方向。</p></div><Link className="button button-primary" href="/contact">联系佳鼎顾问 ↗</Link></aside>
    </div>
  );
}
