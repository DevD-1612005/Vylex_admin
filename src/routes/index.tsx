import { createBrowserRouter } from 'react-router-dom';
import { Dashboard } from '../pages/Dashboard/Dashboard';
import { RiskMonitor } from '../pages/RiskMonitor/RiskMonitor';
import { Students } from '../pages/Students/Students';
import { Surveys } from '../pages/Surveys/Surveys';
import { Reports } from '../pages/Reports/Reports';
import { AuditLog } from '../pages/AuditLog/AuditLog';
import { AccessControl } from '../pages/AccessControl/AccessControl';
import { AppRouter } from './AppRouter';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppRouter />,
    children: [
      {
        index: true,
        element: <Dashboard currentRole="dean" onRoleChange={() => {}} />,
      },
      {
        path: '/risk',
        element: <RiskMonitor currentRole="dean" onRoleChange={() => {}} />,
      },
      {
        path: '/students',
        element: <Students currentRole="dean" onRoleChange={() => {}} />,
      },
      {
        path: '/surveys',
        element: <Surveys currentRole="dean" onRoleChange={() => {}} />,
      },
      {
        path: '/reports',
        element: <Reports currentRole="dean" onRoleChange={() => {}} />,
      },
      {
        path: '/audit',
        element: <AuditLog currentRole="dean" onRoleChange={() => {}} />,
      },
      {
        path: '/access',
        element: <AccessControl currentRole="dean" onRoleChange={() => {}} />,
      },
    ],
  },
]);
