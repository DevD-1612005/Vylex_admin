import type { ReactNode } from 'react';
import type { UserRole } from '../../types';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

interface LayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  pills?: Array<{
    variant: 'green' | 'red' | 'amber';
    text: string;
  }>;
  topbarActions?: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  title,
  subtitle,
  currentRole,
  onRoleChange,
  pills,
  topbarActions,
}) => (
  <div className="shell">
    <Sidebar currentRole={currentRole} onRoleChange={onRoleChange} />
    <div className="main">
      <Topbar title={title} subtitle={subtitle} pills={pills} actions={topbarActions} />
      <div className="views">
        <div className="view active">{children}</div>
      </div>
    </div>
  </div>
);
