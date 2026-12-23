import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactChannels } from '@/components/ContactChannels';
import { Suspense } from 'react';
import { ServiceContactContext } from '@/components/ServiceContactContext';

export const metadata: Metadata = {
  title: '联系我们',
  description: '通过顾问微信或 kunming@visamall.com.cn 联系佳鼎出国咨询，沟通移民、签证与家庭海外规划。',
};

export default function ContactPage() {
  return (
    <div className="page-shell contact-shell">
      <div className="page-intro">
        <p className="eyebrow">LET’S START A CONVERSATION</p>
        <h1>下一程，从一次沟通开始。</h1>
        <p>微信聊想法，邮件说细节。选择适合你的方式，联系佳鼎出国咨询。</p>
      </div>
      <Suspense fallback={<ContactChannels />}><ServiceContactContext /></Suspense>
      <p className="section-description">还想先整理一下？<Link className="text-link" href="/assessment">生成咨询准备摘要 →</Link></p>
    </div>
  );
}
