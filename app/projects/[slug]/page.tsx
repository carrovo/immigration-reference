import { notFound } from 'next/navigation';
import { compileMDX } from 'next-mdx-remote/rsc';
import { getProjectBySlug, getAllProjectSlugs } from '@/lib/content';
import { extractTOCFromContent } from '@/lib/toc';
import { TOC } from '@/components/TOC';
import { SourcesList } from '@/components/SourcesList';
import { Disclaimer } from '@/components/Disclaimer';
import { useMDXComponents } from '@/components/mdx-components';
import { rehypeHeadingId } from '@/lib/rehype-heading-id';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const doc = getProjectBySlug(slug);
  if (!doc) notFound();

  const tocItems = extractTOCFromContent(doc.content);
  const components = useMDXComponents();

  const { content: mdxContent } = await compileMDX({
    source: doc.content,
    components,
    options: {
      mdxOptions: {
        rehypePlugins: [rehypeHeadingId],
      },
    },
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 md:py-8">
      <article className="md:grid md:grid-cols-[1fr_200px] md:gap-8">
        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded bg-teal-100 dark:bg-teal-900/50 px-2 py-0.5 text-sm font-medium text-teal-800 dark:text-teal-200">
              {doc.country}
            </span>
            {doc.programTags.map((tag) => (
              <span
                key={tag}
                className="rounded bg-stone-200 dark:bg-stone-600 px-2 py-0.5 text-sm text-stone-700 dark:text-stone-300"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-2xl font-bold text-stone-900 dark:text-stone-100 md:text-3xl">
            {doc.title}
          </h1>
          <div
            className="mt-3 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 px-4 py-2 text-sm text-amber-900 dark:text-amber-100"
            role="status"
          >
            <strong>最后核对日期：</strong>
            {doc.lastReviewed}
          </div>
          <div className="prose-zone mt-6">
            {mdxContent}
            <SourcesList sources={doc.sources} />
            <Disclaimer />
          </div>
        </div>
        <aside className="hidden md:block md:sticky md:top-20 self-start">
          <TOC items={tocItems} />
        </aside>
      </article>
      <div className="mt-6 md:hidden">
        <TOC items={tocItems} />
      </div>
    </div>
  );
}
