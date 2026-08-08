import { createBrowserRouter } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { DashboardPage } from '@/pages/Dashboard/DashboardPage';
import { WorkbenchPage } from '@/pages/Workbench/WorkbenchPage';
import { GraphExplorerPage } from '@/pages/GraphExplorer/GraphExplorerPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'workbench/:caseId', element: <WorkbenchPage /> },
      { path: 'graph', element: <GraphExplorerPage /> },
    ],
  },
]);
