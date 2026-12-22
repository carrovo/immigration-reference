interface Source {
  label: string;
  url: string;
}

interface SourcesListProps {
  sources: Source[];
}

export function SourcesList({ sources }: SourcesListProps) {
  if (!sources?.length) return null;
  return (
    <section className="my-6">
      <h3 className="text-lg font-semibold mb-2">信息来源</h3>
      <ul className="list-disc pl-6 space-y-1 text-sm">
        {sources.map((s, i) => (
          <li key={i}>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-600 dark:text-teal-400 hover:underline"
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
