import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

const titleMap: Record<string, { title: string; subtitle?: string }> = {
  '/': { title: 'Operations Dashboard', subtitle: 'Real-time fraud detection overview' },
  '/graph': { title: 'Trust Graph Explorer', subtitle: 'Entity relationships and collusion clusters' },
};

export function AppShell() {
  const location = useLocation();
  const matched =
    titleMap[location.pathname] ??
    (location.pathname.startsWith('/workbench')
      ? { title: 'Case Investigation Workbench', subtitle: location.pathname.split('/')[2] }
      : { title: 'TrustGraph' });

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[var(--color-bg)]">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar title={matched.title} subtitle={matched.subtitle} />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
