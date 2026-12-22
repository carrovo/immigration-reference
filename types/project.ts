export interface ProjectFrontmatter {
  title: string;
  country: string;
  programTags: string[];
  summary: string;
  lastReviewed: string;
  sources: { label: string; url: string }[];
}

export interface ProjectMeta {
  slug: string;
  title: string;
  country: string;
  programTags: string[];
  summary: string;
  lastReviewed: string;
  sources: { label: string; url: string }[];
}

export interface ProjectDoc extends ProjectMeta {
  content: string;
}

export type CountryCode = 'US' | 'CA' | 'AU' | 'UK' | 'NZ' | string;
