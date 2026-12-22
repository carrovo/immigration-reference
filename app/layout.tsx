import type { Metadata } from 'next';
import { Noto_Sans_SC, Noto_Serif_SC } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const notoSans = Noto_Sans_SC({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-noto-sans-sc',
  display: 'swap',
});

const notoSerif = Noto_Serif_SC({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-noto-serif-sc',
  display: 'swap',
});

export const metadata: Metadata = {
  title: '移民项目资料库',
  description: '移民项目参考与资料索引，供客户延伸阅读',
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className={`${notoSans.variable} ${notoSerif.variable}`}>
      <body className="min-h-screen antialiased">
        <header className="sticky top-0 z-50 border-b border-stone-200 dark:border-stone-700 bg-white/95 dark:bg-stone-900/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
          <div className="mx-auto max-w-4xl px-4 py-3 flex items-center justify-between gap-4">
            <Link href="/" className="font-semibold text-stone-800 dark:text-stone-100">
              移民项目资料库
            </Link>
            <nav className="flex items-center gap-4 text-sm">
              <Link href="/projects" className="text-stone-600 dark:text-stone-400 hover:text-teal-600 dark:hover:text-teal-400">
                项目列表
              </Link>
              <Link href="/faq" className="text-stone-600 dark:text-stone-400 hover:text-teal-600 dark:hover:text-teal-400">
                常见问题
              </Link>
              <Link href="/assessment" className="text-stone-600 dark:text-stone-400 hover:text-teal-600 dark:hover:text-teal-400">
                免费评估
              </Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="border-t border-stone-200 dark:border-stone-700 mt-12 py-6 text-center text-sm text-stone-500 dark:text-stone-400">
          <p>本资料库仅供参考，不构成法律或移民建议。请以官方与律师意见为准。</p>
        </footer>
      </body>
    </html>
  );
}
