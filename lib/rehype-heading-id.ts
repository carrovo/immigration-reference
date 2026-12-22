import { visit } from 'unist-util-visit';
import type { Root } from 'hast';

function slugify(text: string): string {
  return text
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\p{L}\p{N}-]/gu, '')
    .toLowerCase() || 'section';
}

function getText(node: unknown): string {
  if (!node || typeof node !== 'object') return '';
  const n = node as { children?: unknown[]; value?: string };
  if (n.value) return n.value;
  if (Array.isArray(n.children)) return n.children.map(getText).join('');
  return '';
}

export function rehypeHeadingId() {
  return (tree: Root) => {
    visit(tree, 'element', (node) => {
      if (
        (node.type === 'element' && ['h2', 'h3'].includes(node.tagName)) &&
        !(node.properties?.id as string)
      ) {
        const text = getText(node);
        node.properties = node.properties || {};
        node.properties.id = slugify(text);
      }
    });
  };
}
