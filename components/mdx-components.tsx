import type { MDXComponents } from 'mdx/types';
import { Callout } from './Callout';
import { Warning } from './Warning';
import { Checklist, ChecklistItem } from './Checklist';
import { SourcesList } from './SourcesList';
import { Disclaimer } from './Disclaimer';

export function useMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    Callout,
    Warning,
    Checklist,
    ChecklistItem,
    SourcesList,
    Disclaimer,
    ...components,
  };
}
