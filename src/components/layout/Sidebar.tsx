import { Link, useLocation } from 'react-router-dom';
import type { UserRole } from '../../types';

interface SidebarProps {
  onRoleChange: (role: UserRole) => void;
  currentRole: UserRole;
}

export const Sidebar: React.FC<SidebarProps> = ({ onRoleChange, currentRole }) => {
  const location = useLocation();

  const roleLabels: Record<UserRole, string> = {
    admin: 'Administrator',
    dean: 'Dean of Students',
    director: 'Counseling Director',
    counselor: 'Counselor',
    it_admin: 'IT Admin',
  };

  const navigationItems = [
    { path: '/', label: 'Overview', icon: '📊', badge: null },
    { path: '/risk', label: 'Risk Monitor', icon: '⚠️', badge: 7 },
    { path: '/students', label: 'Students', icon: '👥', badge: null },
    { path: '/surveys', label: 'Surveys', icon: '📋', badge: null },
    { path: '/reports', label: 'Reports', icon: '📄', badge: null },
    { path: '/audit', label: 'Audit Log', icon: '📋', badge: null },
    { path: '/access', label: 'Access Control', icon: '🔐', badge: null },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="nav">
      <div className="brand">
        <div className="brand-mark">
          <svg viewBox="0 0 13 13" fill="none">
            <path
              d="M6.5 1a5.5 5.5 0 100 11A5.5 5.5 0 006.5 1zM4 6.5a2.5 2.5 0 115 0 2.5 2.5 0 01-5 0z"
              fill="white"
              opacity=".9"
            />
            <circle cx="10.5" cy="2.5" r="1.5" fill="white" />
          </svg>
        </div>
        <div>
          <div className="brand-text">Vylex AI</div>
          <div className="brand-hint">Admin Portal</div>
        </div>
      </div>

      <div className="role-switcher">
        <div className="role-label">Viewing as</div>
        <div className="role-tabs">
          {(['admin'] as UserRole[]).map((role) => (
            <div
              key={role}
              className={`role-tab ${role === currentRole ? 'active' : ''}`}
              onClick={() => onRoleChange(role)}
            >
              <div className="role-dot" />
              {roleLabels[role]}
            </div>
          ))}
        </div>
      </div>

      <div className="nav-section">Core</div>
      {navigationItems.slice(0, 3).map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
        >
          <span>{item.icon}</span>
          {item.label}
          {item.badge !== null && <span className="nav-badge">{item.badge}</span>}
        </Link>
      ))}

      <div className="nav-section">Tools</div>
      {navigationItems.slice(3, 5).map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
        >
          <span>{item.icon}</span>
          {item.label}
        </Link>
      ))}

      <div className="nav-section">Admin</div>
      {navigationItems.slice(5).map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
        >
          <span>{item.icon}</span>
          {item.label}
        </Link>
      ))}

      <div className="nav-spacer" />
      <div className="nav-user">
        <div className="avatar">PK</div>
        <div>
          <div className="user-name">Dr. Priya Kapoor</div>
          <div className="user-role-text">{roleLabels[currentRole]}</div>
        </div>
      </div>
    </nav>
  );
};
