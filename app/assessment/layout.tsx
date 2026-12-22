import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '规划准备',
  description: '梳理个人背景与目标，在当前页面生成可保存的咨询摘要。',
};

export default function AssessmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
