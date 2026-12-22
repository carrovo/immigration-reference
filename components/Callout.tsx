import type { ReactNode } from 'react';

type Variant = 'info' | 'warning' | 'danger' | 'tip';

const styles: Record<Variant, string> = {
  info: 'bg-sky-50 dark:bg-sky-950/40 border-sky-300 dark:border-sky-700 text-sky-900 dark:text-sky-100',
  warning: 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-100',
  danger: 'bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-700 text-red-900 dark:text-red-100',
  tip: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-100',
};

const labels: Record<Variant, string> = {
  info: '提示',
  warning: '注意',
  danger: '重要',
  tip: '小贴士',
};

interface CalloutProps {
  variant?: Variant;
  title?: string;
  children: ReactNode;
}

export function Callout({ variant = 'info', title, children }: CalloutProps) {
  return (
    <div
      className={`my-4 rounded-lg border-l-4 p-4 ${styles[variant]}`}
      role="note"
    >
      <p className="font-semibold mb-1">{title ?? labels[variant]}</p>
      <div className="text-sm [&>p]:mb-2 [&>p:last-child]:mb-0">
        {children}
      </div>
    </div>
  );
}
