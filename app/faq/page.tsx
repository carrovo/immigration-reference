import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '常见问题',
  description: '移民项目资料的使用说明与常见问题。',
};
export interface FAQItem {
  question: string;
  answer: string;
  category?: string;
}
function getFAQ(): FAQItem[] {
  const file = path.join(process.cwd(), 'content', 'faq.json');
  if (!fs.existsSync(file)) return [];
  const data = JSON.parse(fs.readFileSync(file, 'utf-8'));
  return Array.isArray(data) ? data : (data.items ?? []);
}
export default function FAQPage() {
  const items = getFAQ();
  return (
    <div className="page-shell faq-shell">
      <div className="page-intro">
        <p className="eyebrow">A LITTLE MORE CLARITY</p>
        <h1>你可能想了解。</h1>
        <p>从资料的使用方式，到项目的基本区别，在这里找到线索。</p>
      </div>
      <div>
        {items.length ? (
          items.map((item, i) => (
            <details className="faq-item" key={i}>
              <summary>{item.question}</summary>
              <div className="faq-answer">{item.answer}</div>
            </details>
          ))
        ) : (
          <p>常见问题正在整理中。</p>
        )}
      </div>
      <p className="section-description">
        想进一步了解？
        <Link href="/contact" className="text-link">
          通过微信或邮箱联系佳鼎 <span aria-hidden="true">→</span>
        </Link>
      </p>
    </div>
  );
}
