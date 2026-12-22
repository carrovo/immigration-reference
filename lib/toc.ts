export interface TOCItem {
  id: string;
  text: string;
  level: 2 | 3; // h2 or h3
}

export function extractTOCFromContent(content: string): TOCItem[] {
  const items: TOCItem[] = [];
  const lines = content.split('\n');
  for (const line of lines) {
    const h2 = line.match(/^##\s+(.+)$/);
    const h3 = line.match(/^###\s+(.+)$/);
    if (h2) {
      items.push({
        id: slugify(h2[1]),
        text: h2[1].trim(),
        level: 2,
      });
    } else if (h3) {
      items.push({
        id: slugify(h3[1]),
        text: h3[1].trim(),
        level: 3,
      });
    }
  }
  return items;
}

function slugify(text: string): string {
  return (
    text
      .trim()
      .replace(/\s+/g, '-')
      // 允许中英文与数字，其他去掉
      .replace(/[^\p{L}\p{N}-]/gu, '')
      .toLowerCase() || 'section'
  );
}

