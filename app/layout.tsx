import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { BrandMark } from '@/components/BrandMark';
import { siteContent } from '@/content/site';

export const metadata: Metadata = {
  title: { default: `${siteContent.name}｜让下一程，更清晰`, template: `%s｜${siteContent.name}` },
  description:
    '从项目资料到规划准备，让信息更清晰，让选择更从容。查阅美国、加拿大移民项目与常见问题。',
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#fafafa' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <a href="#main-content" className="skip-link">
          跳至主要内容
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <footer className="site-footer">
          <div className="container footer-top">
            <div>
              <Link href="/" className="brand">
                <BrandMark />
                <span>{siteContent.name}</span>
              </Link>
              <p className="footer-tagline">让信息更清晰，让选择更从容。</p>
            </div>
            <nav aria-label="页脚导航">
              <Link href="/projects">项目资料</Link>
              <Link href="/faq">常见问题</Link>
              <Link href="/assessment">规划准备</Link>
            </nav>
          </div>
          <div className="container footer-bottom">
            <p>本站资料仅供参考，不构成法律或移民建议。具体要求请以官方信息及专业人士意见为准。</p>
            <span>{siteContent.englishName}</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
