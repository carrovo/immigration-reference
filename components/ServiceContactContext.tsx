'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { siteContent } from '@/content/site';
import { ContactChannels } from './ContactChannels';

export function ServiceContactContext() {
  const params = useSearchParams();
  const service = siteContent.services.find(item => item.slug === params.get('service'));
  return <>
    {service && <aside className="contact-service-context" aria-label="所选咨询服务"><div><span>正在咨询</span><h2>{service.title}</h2><p>添加微信后可以先说明“我想咨询{service.title}”，再介绍你的目标与背景。</p></div><Link href={`/services/${service.slug}`} className="text-link">返回服务介绍 ↗</Link></aside>}
    <ContactChannels serviceTitle={service?.title} />
  </>;
}
