'use client';

import { useState } from 'react';

type SubmitMode = 'mailto' | 'json';

const DISCLAIMER =
  '本评估仅用于初步了解，不构成服务承诺。我们会尽快通过您留下的联系方式与您沟通。';

export default function AssessmentPage() {
  const [name, setName] = useState('');
  const [wechat, setWechat] = useState('');
  const [country, setCountry] = useState('');
  const [program, setProgram] = useState('');
  const [background, setBackground] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name,
      wechat,
      country,
      program,
      background,
      submittedAt: new Date().toISOString(),
    };

    // 使用 mailto 方式：打开本地邮件客户端
    const subject = encodeURIComponent(`【移民评估】${name} - ${country} ${program}`);
    const body = encodeURIComponent(
      `姓名：${name}\n微信：${wechat}\n意向国家：${country}\n意向项目：${program}\n背景简述：\n${background}\n\n---\n提交时间：${payload.submittedAt}`
    );
    window.location.href = `mailto:?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-6 md:py-8">
      <h1 className="text-2xl font-bold text-stone-900 dark:text-stone-100 mb-2">
        免费评估
      </h1>
      <p className="text-stone-600 dark:text-stone-400 mb-6 text-sm">
        {DISCLAIMER}
      </p>

      {submitted ? (
        <div className="rounded-lg bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 p-4 text-teal-800 dark:text-teal-200">
          <p className="font-medium">已提交</p>
          <p className="text-sm mt-1">
            若已配置邮件客户端，将自动打开写信界面，请发送邮件即可。我们收到后会尽快与您联系。
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">
              姓名 *
            </label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-stone-300 dark:border-stone-600 bg-white dark:bg-stone-800 px-3 py-2 text-stone-800 dark:text-stone-200"
            />
          </div>
          <div>
            <label htmlFor="wechat" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">
              微信号 *
            </label>
            <input
              id="wechat"
              type="text"
              required
              value={wechat}
              onChange={(e) => setWechat(e.target.value)}
              className="w-full rounded-lg border border-stone-300 dark:border-stone-600 bg-white dark:bg-stone-800 px-3 py-2 text-stone-800 dark:text-stone-200"
            />
          </div>
          <div>
            <label htmlFor="country" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">
              意向国家 *
            </label>
            <input
              id="country"
              type="text"
              required
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="如：美国、加拿大、澳大利亚"
              className="w-full rounded-lg border border-stone-300 dark:border-stone-600 bg-white dark:bg-stone-800 px-3 py-2 text-stone-800 dark:text-stone-200 placeholder:text-stone-400"
            />
          </div>
          <div>
            <label htmlFor="program" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">
              意向项目 *
            </label>
            <input
              id="program"
              type="text"
              required
              value={program}
              onChange={(e) => setProgram(e.target.value)}
              placeholder="如：EB1A、EE、189"
              className="w-full rounded-lg border border-stone-300 dark:border-stone-600 bg-white dark:bg-stone-800 px-3 py-2 text-stone-800 dark:text-stone-200 placeholder:text-stone-400"
            />
          </div>
          <div>
            <label htmlFor="background" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">
              背景简述 *
            </label>
            <textarea
              id="background"
              required
              rows={4}
              value={background}
              onChange={(e) => setBackground(e.target.value)}
              placeholder="学历、工作经历、语言成绩、家庭情况等"
              className="w-full rounded-lg border border-stone-300 dark:border-stone-600 bg-white dark:bg-stone-800 px-3 py-2 text-stone-800 dark:text-stone-200 placeholder:text-stone-400 resize-y"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-teal-600 py-3 font-medium text-white hover:bg-teal-700"
          >
            提交评估
          </button>
        </form>
      )}
    </div>
  );
}
