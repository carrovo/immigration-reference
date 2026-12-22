'use client';

import { useState } from 'react';
import Link from 'next/link';
import { siteContent } from '@/content/site';

export default function AssessmentPage() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [country, setCountry] = useState('');
  const [program, setProgram] = useState('');
  const [background, setBackground] = useState('');
  const [summary, setSummary] = useState('');

  function downloadSummary() {
    const url = URL.createObjectURL(
      new Blob(['\uFEFF', summary], { type: 'text/plain;charset=utf-8' }),
    );
    const link = document.createElement('a');
    link.href = url;
    link.download = '咨询准备摘要.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="page-shell assessment-grid">
      <div>
        <div className="page-intro">
          <p className="eyebrow">YOUR NEXT CHAPTER</p>
          <h1>
            下一程，
            <br />
            从了解自己开始。
          </h1>
          <p>简单梳理背景与目标，为进一步沟通做好准备。</p>
        </div>
        <ol className="step-list">
          <li>
            <span className="step-number">01</span>
            <div>
              <h3>留下你的想法</h3>
              <p>整理目标国家与个人背景。</p>
            </div>
          </li>
          <li>
            <span className="step-number">02</span>
            <div>
              <h3>生成准备摘要</h3>
              <p>保存一份便于后续沟通的背景记录。</p>
            </div>
          </li>
        </ol>
        <p className="assessment-note">
          填写内容仅用于在当前页面生成摘要，不会自动发送或保存至服务器。本页面不构成资格评估、法律意见或服务承诺。
        </p>
        <p className="section-description"><Link href="/contact" className="text-link">也可以直接通过微信或邮箱联系佳鼎 →</Link></p>
      </div>
      {summary ? (
        <section className="summary-card" aria-labelledby="summary-title">
          <h2 id="summary-title" tabIndex={-1} ref={(node) => node?.focus()}>
            咨询摘要已生成
          </h2>
          <p role="status">
            {siteContent.contactEmail
              ? '您可以保存摘要，或打开邮件草稿后自行确认发送。'
              : '咨询通道筹备中。您可以先保存摘要，待联系方式公布后再发送。'}
          </p>
          <pre>{summary}</pre>
          <div className="summary-actions">
            <button type="button" className="button button-primary" onClick={downloadSummary}>
              保存摘要 ↓
            </button>
            <Link className="button button-secondary" href="/contact">微信联系顾问</Link>
            <button
              type="button"
              className="button button-secondary"
              onClick={() => setSummary('')}
            >
              返回修改
            </button>
          </div>
          {siteContent.contactEmail && (
            <p>
              <a
                className="text-link"
                href={`mailto:${siteContent.contactEmail}?subject=${encodeURIComponent(`咨询准备 - ${name}`)}&body=${encodeURIComponent(summary)}`}
              >
                打开邮件草稿 →
              </a>
            </p>
          )}
        </section>
      ) : (
        <form
          className="assessment-form"
          onSubmit={(e) => {
            e.preventDefault();
            setSummary(
              `姓名：${name.trim()}\n联系方式：${contact.trim() || '未填写'}\n意向国家：${country.trim()}\n意向项目：${program.trim() || '尚未确定'}\n\n背景与目标：\n${background.trim()}`,
            );
          }}
        >
          <div>
            <label htmlFor="name">
              如何称呼你 <span aria-hidden="true">*</span>
            </label>
            <input
              id="name"
              autoComplete="name"
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="你的姓名或称呼"
            />
          </div>
          <div>
            <label htmlFor="contact">联系方式（选填）</label>
            <input
              id="contact"
              maxLength={120}
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="微信或电子邮箱"
            />
          </div>
          <div>
            <label htmlFor="country">
              意向国家 <span aria-hidden="true">*</span>
            </label>
            <input
              id="country"
              required
              maxLength={100}
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="如：美国、加拿大，或尚未确定"
            />
          </div>
          <div>
            <label htmlFor="program">意向项目（选填）</label>
            <input
              id="program"
              maxLength={120}
              value={program}
              onChange={(e) => setProgram(e.target.value)}
              placeholder="如：EB1A、NIW，或尚未确定"
            />
          </div>
          <div>
            <label htmlFor="background">
              背景与目标 <span aria-hidden="true">*</span>
            </label>
            <textarea
              id="background"
              required
              rows={5}
              maxLength={4000}
              value={background}
              onChange={(e) => setBackground(e.target.value)}
              placeholder="简单介绍教育、工作经历，以及你希望实现的目标。请勿填写证件号码等敏感信息。"
            />
          </div>
          <button type="submit" className="button button-primary">
            生成咨询摘要 <span aria-hidden="true">→</span>
          </button>
          <p className="form-note">标有 * 的项目为必填。摘要生成后可自行保存，信息不会自动提交。</p>
        </form>
      )}
    </div>
  );
}
