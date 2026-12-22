'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BrandMark } from './BrandMark';
import { siteContent } from '@/content/site';

const links = [
  { href: '/projects', label: '项目资料' },
  { href: '/#about', label: '关于我们' },
  { href: '/#stories', label: '项目案例' },
  { href: '/faq', label: '常见问题' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          href="/"
          className="brand"
          onClick={() => setOpen(false)}
          aria-label={`${siteContent.name}，首页`}
        >
          <BrandMark />
          <span>{siteContent.name}</span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? '关闭导航' : '打开导航'}
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen(!open)}
        >
          <span>{open ? '关闭' : '菜单'}</span>
          <span aria-hidden="true">{open ? '−' : '+'}</span>
        </button>
        <nav
          id="site-navigation"
          className={`site-nav${open ? ' is-open' : ''}`}
          aria-label="主导航"
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={!href.includes('#') && pathname.startsWith(href) ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}
          <Link href="/assessment" className="nav-cta" onClick={() => setOpen(false)}>
            开始规划 <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
