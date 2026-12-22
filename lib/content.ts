import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { ProjectMeta, ProjectDoc } from '@/types/project';

const CONTENT_DIR = path.join(process.cwd(), 'content');
const PROJECTS_DIR = path.join(CONTENT_DIR, 'projects');

function getProjectSlugs(): string[] {
  if (!fs.existsSync(PROJECTS_DIR)) return [];
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((f) => f.endsWith('.mdx') || f.endsWith('.md'))
    .map((f) => f.replace(/\.mdx?$/, ''));
}

function parseFrontmatter(raw: Record<string, unknown>): ProjectMeta['sources'] {
  const s = raw.sources;
  if (Array.isArray(s)) {
    return s.map((item) => {
      if (typeof item === 'object' && item !== null && 'label' in item && 'url' in item) {
        return { label: String(item.label), url: String(item.url) };
      }
      if (typeof item === 'string') return { label: item, url: item };
      return { label: '链接', url: '#' };
    });
  }
  return [];
}

export function getProjects(): ProjectMeta[] {
  const slugs = getProjectSlugs();
  return slugs
    .map((slug) => {
      const fullPath = path.join(PROJECTS_DIR, `${slug}.mdx`);
      const altPath = path.join(PROJECTS_DIR, `${slug}.md`);
      const filePath = fs.existsSync(fullPath) ? fullPath : altPath;
      if (!fs.existsSync(filePath)) return null;
      const source = fs.readFileSync(filePath, 'utf-8');
      const { data } = matter(source);
      const programTags = Array.isArray(data.programTags) ? data.programTags : [];
      return {
        slug,
        title: data.title ?? slug,
        country: data.country ?? '',
        programTags,
        summary: data.summary ?? '',
        lastReviewed: data.lastReviewed ?? '',
        sources: parseFrontmatter(data as Record<string, unknown>),
      };
    })
    .filter((p): p is ProjectMeta => p !== null)
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getProjectBySlug(slug: string): ProjectDoc | null {
  const fullPath = path.join(PROJECTS_DIR, `${slug}.mdx`);
  const altPath = path.join(PROJECTS_DIR, `${slug}.md`);
  const filePath = fs.existsSync(fullPath) ? fullPath : altPath;
  if (!fs.existsSync(filePath)) return null;
  const source = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(source);
  const programTags = Array.isArray(data.programTags) ? data.programTags : [];
  return {
    slug,
    title: data.title ?? slug,
    country: data.country ?? '',
    programTags,
    summary: data.summary ?? '',
    lastReviewed: data.lastReviewed ?? '',
    sources: parseFrontmatter(data as Record<string, unknown>),
    content,
  };
}

export function getCountries(): string[] {
  const projects = getProjects();
  const set = new Set(projects.map((p) => p.country).filter(Boolean));
  return Array.from(set).sort();
}

export function getProgramTags(): string[] {
  const projects = getProjects();
  const set = new Set(projects.flatMap((p) => p.programTags));
  return Array.from(set).sort();
}

export function getAllProjectSlugs(): string[] {
  return getProjectSlugs();
}
