import fs from 'fs';
import path from 'path';
import type { Metadata } from 'next';

const FAQ_PATH = path.join(process.cwd(), 'content', 'faq.json');

export const metadata: Metadata = {
  title: '常见问题',
  description: '移民项目常见问题汇总',
};

export interface FAQItem {
  question: string;
  answer: string;
  category?: string;
}

function getFAQ(): FAQItem[] {
  if (!fs.existsSync(FAQ_PATH)) return [];
  const raw = fs.readFileSync(FAQ_PATH, 'utf-8');
  const data = JSON.parse(raw);
  return Array.isArray(data) ? data : data.items ?? [];
}

export default function FAQPage() {
  const items = getFAQ();

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 md:py-8 prose-zone">
      <h1 className="text-2xl font-bold text-stone-900 dark:text-stone-100 mb-2">
        常见问题
      </h1>
      <p className="text-stone-600 dark:text-stone-400 mb-8">
        以下为常见问题汇总，供快速查阅。
      </p>
      <ul className="list-none pl-0 space-y-6">
        {items.length === 0 ? (
          <li className="text-stone-500 dark:text-stone-400">暂无 FAQ 内容</li>
        ) : (
          items.map((item, i) => (
            <li
              key={i}
              className="border-b border-stone-200 dark:border-stone-700 pb-6 last:border-0"
            >
              <h2 className="text-lg font-semibold text-stone-800 dark:text-stone-200 mb-2">
                {item.question}
              </h2>
              <div className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed whitespace-pre-line">
                {item.answer}
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
