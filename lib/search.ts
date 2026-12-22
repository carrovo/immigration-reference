import { getProjects } from './content';
import { getProjectBySlug } from './content';

export interface SearchDoc {
  slug: string;
  title: string;
  country: string;
  programTags: string[];
  summary: string;
  bodyExcerpt: string;
}

function stripMarkdown(text: string): string {
  return text
    .replace(/#{1,6}\s/g, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^\s*[-*+]\s/gm, '')
    .replace(/\n+/g, ' ')
    .trim()
    .slice(0, 500);
}

export function buildSearchIndex(): SearchDoc[] {
  const projects = getProjects();
  return projects.map((p) => {
    const doc = getProjectBySlug(p.slug);
    const bodyExcerpt = doc ? stripMarkdown(doc.content) : '';
    return {
      slug: p.slug,
      title: p.title,
      country: p.country,
      programTags: p.programTags,
      summary: p.summary,
      bodyExcerpt,
    };
  });
}
