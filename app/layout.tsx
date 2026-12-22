import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { BrandMark } from '@/components/BrandMark';
import { siteContent } from '@/content/site';

export const metadata: Metadata = {
  title: { default: `${siteContent.name}｜让下一程，更清晰`, template: `%s｜${siteContent.name}` },
  description:
    '佳鼎出国咨询，立足云南昆明，提供美国、加拿大、澳大利亚、新西兰、英国、欧洲及亚洲多个国家与地区的移民、签证咨询。通过微信或邮箱联系我们。',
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
              <Link href="/" className="brand" aria-label={`${siteContent.name}，首页`}>
                <BrandMark />
              </Link>
              <p className="footer-tagline">让信息更清晰，让选择更从容。</p>
            </div>
            <nav aria-label="页脚导航">
              <Link href="/projects">移民项目</Link>
              <Link href="/faq">常见问题</Link>
              <Link href="/assessment">规划准备</Link>
              <Link href="/contact">联系我们</Link>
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
