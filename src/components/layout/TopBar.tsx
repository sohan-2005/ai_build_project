import { Search, Bell } from 'lucide-react';

interface TopBarProps {
  title: string;
  subtitle?: string;
}

export function TopBar({ title, subtitle }: TopBarProps) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-bg)] px-6">
      <div>
        <h1 className="text-base font-semibold text-[var(--color-text)]">{title}</h1>
        {subtitle && <p className="text-xs text-[var(--color-text-dim)]">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5">
          <Search className="h-3.5 w-3.5 text-[var(--color-text-dim)]" />
          <input
            placeholder="Search cases, customers, sellers…"
            className="w-56 bg-transparent text-xs text-[var(--color-text)] placeholder:text-[var(--color-text-dim)] focus:outline-none"
          />
        </div>
        <button className="relative rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-2">
          <Bell className="h-3.5 w-3.5 text-[var(--color-text-dim)]" />
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[var(--color-critical)]" />
        </button>
      </div>
    </header>
  );
}
