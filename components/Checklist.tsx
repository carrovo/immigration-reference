import type { ReactNode } from 'react';

interface ChecklistProps {
  children: ReactNode;
}

export function Checklist({ children }: ChecklistProps) {
  return (
    <ul className="list-none pl-0 my-4 space-y-2">
      {children}
    </ul>
  );
}

interface ChecklistItemProps {
  checked?: boolean;
  children: ReactNode;
}

export function ChecklistItem({ checked = false, children }: ChecklistItemProps) {
  return (
    <li className="flex items-start gap-2 text-sm">
      <span
        className="shrink-0 mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center text-xs"
        aria-hidden
      >
        {checked ? (
          <span className="text-teal-600 dark:text-teal-400">✓</span>
        ) : (
          <span className="border-stone-300 dark:border-stone-600" />
        )}
      </span>
      <span className={checked ? 'text-stone-500 dark:text-stone-400 line-through' : ''}>
        {children}
      </span>
    </li>
  );
}
