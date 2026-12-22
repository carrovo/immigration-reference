import type { ReactNode } from 'react';

interface WarningProps {
  children: ReactNode;
  title?: string;
}

export function Warning({ children, title = '注意' }: WarningProps) {
  return (
    <div
      className="my-4 rounded-lg border-l-4 border-amber-500 bg-amber-50 dark:bg-amber-950/40 p-4 text-amber-900 dark:text-amber-100"
      role="alert"
    >
      <p className="font-semibold mb-1">{title}</p>
      <div className="text-sm [&>p]:mb-2 [&>p:last-child]:mb-0">
        {children}
      </div>
    </div>
  );
}
