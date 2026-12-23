import Image from 'next/image';
import { siteContent } from '@/content/site';

function WechatCode({ consultant = false }: { consultant?: boolean }) {
  const label = consultant ? '主要顾问微信二维码' : '佳鼎出国移民超市公众号二维码';
  const crop = consultant ? { x: 969, y: 438, size: 352 } : { x: 246, y: 438, size: 354 };
  const clipId = consultant ? 'consultant-qr-crop' : 'account-qr-crop';
  return (
    <svg
      className="wechat-code"
      width="260"
      height="260"
      viewBox={`${crop.x} ${crop.y} ${crop.size} ${crop.size}`}
      role="img"
      aria-label={label}
    >
      <title>{label}</title>
      <defs><clipPath id={clipId}><rect x={crop.x} y={crop.y} width={crop.size} height={crop.size} /></clipPath></defs>
      <image href={siteContent.contactImage} width="1587" height="1827" clipPath={`url(#${clipId})`} />
    </svg>
  );
}

export function ContactChannels({ serviceTitle }: { serviceTitle?: string }) {
  const subject = `佳鼎出国咨询｜${serviceTitle ?? '项目咨询'}`;
  const emailDraft = `mailto:${siteContent.contactEmail}?subject=${encodeURIComponent(subject)}${serviceTitle ? `&body=${encodeURIComponent(`您好，我想咨询${serviceTitle}。\n\n意向国家或地区：\n个人或家庭背景：\n目前计划：\n希望了解的问题：\n`)}` : ''}`;
  return (
    <div className="contact-channels">
      <article className="contact-card contact-wechat">
        <p className="eyebrow">WECHAT · 微信咨询</p>
        <h2>和顾问聊聊你的想法。</h2>
        <p>使用微信扫一扫添加主要顾问，沟通意向国家、个人背景与家庭规划。</p>
        <WechatCode consultant />
        <p className="contact-caption">主要顾问微信</p>
        <p className="contact-hint">手机浏览时，可打开下方原图后保存至相册，再使用微信识别。</p>
        <a className="text-link" href={siteContent.contactImage} target="_blank" rel="noopener noreferrer">
          打开二维码原图 <span aria-hidden="true">↗</span>
        </a>
      </article>
      <article className="contact-card">
        <p className="eyebrow">EMAIL · 邮件沟通</p>
        <h2>把想法，写得更完整。</h2>
        <p>适合介绍个人背景、列出咨询问题，或在与顾问确认后发送相关资料。</p>
        <a className="contact-email" href={`mailto:${siteContent.contactEmail}`}>
          {siteContent.contactEmail}
        </a>
        <a className="button button-secondary" href={emailDraft}>
          打开邮件草稿 <span aria-hidden="true">↗</span>
        </a>
        <p className="contact-hint">点击后将调用你的邮件应用，确认内容后再发送。</p>
        <div className="contact-office">
          <h3>昆明 · 佳鼎出国咨询</h3>
          <p>{siteContent.address}</p>
          <p>到访前请先通过微信或邮箱预约。</p>
        </div>
      </article>
      <article className="contact-card contact-account">
        <div>
          <p className="eyebrow">FOLLOW US</p>
          <h2>在微信，继续了解佳鼎。</h2>
          <p>公众号：{siteContent.wechatName}</p>
          <p>了解移民、签证与海外生活相关内容，也可以在微信中搜索公众号名称。</p>
        </div>
        <div><WechatCode /><p className="contact-caption">公司公众号</p></div>
      </article>
      <details className="contact-source">
        <summary>查看公司原始联系卡</summary>
        <Image src={siteContent.contactImage} alt="佳鼎出国咨询原始联系卡，包含公司标识、公众号和顾问微信二维码及昆明联系地址" width={1587} height={1827} unoptimized />
      </details>
    </div>
  );
}
