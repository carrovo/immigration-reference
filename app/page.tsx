import Link from 'next/link';
import { getProjects, getCountries } from '@/lib/content';
import { SearchBox } from '@/components/SearchBox';

export default function HomePage() {
  const projects = getProjects();
  const countries = getCountries();
  const popular = projects.slice(0, 6);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 md:py-12">
      <h1 className="text-3xl font-bold text-stone-900 dark:text-stone-100 mb-2">
        移民项目资料库
      </h1>
      <p className="text-stone-600 dark:text-stone-400 mb-8">
        按国家与项目查阅资料，供延伸阅读与客户参考。
      </p>

      <SearchBox
        placeholder="搜索项目名称、国家、标签…"
        className="mb-10 max-w-xl"
      />

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-stone-800 dark:text-stone-200 mb-4">
          按国家进入
        </h2>
        <div className="flex flex-wrap gap-3">
          {countries.map((c) => (
            <Link
              key={c}
              href={`/projects?country=${encodeURIComponent(c)}`}
              className="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800/50 px-5 py-3 font-medium text-stone-800 dark:text-stone-200 hover:border-teal-400 dark:hover:border-teal-600 hover:bg-teal-50/50 dark:hover:bg-stone-800 transition-colors"
            >
              {c}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-stone-800 dark:text-stone-200 mb-4">
          热门项目
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {popular.map((p) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className="block rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800/50 p-4 hover:border-teal-400 dark:hover:border-teal-600 transition-colors"
            >
              <span className="text-sm font-medium text-teal-600 dark:text-teal-400">
                {p.country} · {p.programTags.join(' / ')}
              </span>
              <h3 className="mt-1 font-semibold text-stone-900 dark:text-stone-100">
                {p.title}
              </h3>
              <p className="mt-1 text-sm text-stone-600 dark:text-stone-400 line-clamp-2">
                {p.summary}
              </p>
            </Link>
          ))}
        </div>
        <div className="mt-4">
          <Link
            href="/projects"
            className="text-teal-600 dark:text-teal-400 font-medium hover:underline"
          >
            查看全部项目 →
          </Link>
        </div>
      </section>
    </div>
  );
}
