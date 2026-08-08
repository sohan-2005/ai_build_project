import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Network, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/graph', label: 'Trust Graph', icon: Network, end: false },
];

export function Sidebar() {
  return (
    <aside className="flex h-screen w-60 shrink-0 flex-col border-r border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="flex items-center gap-2 px-5 py-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-accent)]/15">
          <ShieldCheck className="h-4.5 w-4.5 text-[var(--color-accent)]" strokeWidth={2} />
        </div>
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-semibold text-[var(--color-text)]">TrustGraph</span>
          <span className="text-[10px] text-[var(--color-text-dim)]">Trust &amp; Safety Platform</span>
        </div>
      </div>

      <nav className="flex flex-col gap-0.5 px-3 py-2">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-[var(--color-surface-2)] text-[var(--color-text)]'
                  : 'text-[var(--color-text-dim)] hover:bg-[var(--color-surface-2)]/60 hover:text-[var(--color-text)]'
              )
            }
          >
            <Icon className="h-4 w-4" strokeWidth={1.75} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto flex items-center gap-2.5 border-t border-[var(--color-border)] px-5 py-4">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-surface-2)] text-[11px] font-medium text-[var(--color-text-dim)]">
          RK
        </div>
        <div className="flex flex-col leading-tight">
          <span className="text-xs font-medium text-[var(--color-text)]">R. Kapoor</span>
          <span className="text-[10px] text-[var(--color-text-dim)]">Trust &amp; Safety Analyst</span>
        </div>
      </div>
    </aside>
  );
}
