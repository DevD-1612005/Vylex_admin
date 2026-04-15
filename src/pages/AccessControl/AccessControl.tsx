import { Layout } from '../../components/layout/Layout';
import { Card, CardHeader, Button } from '../../components/ui';
import type { UserRole } from '../../types';
import { users } from '../../data/mockData';

interface AccessControlProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export const AccessControl: React.FC<AccessControlProps> = ({ currentRole, onRoleChange }) => {
  const features = [
    {
      badge: 'must-have',
      title: 'Role-based access',
      description: 'Admin has full access to all system features and data.',
    },
    {
      badge: 'must-have',
      title: 'Audit log',
      description: 'Every data access, export, and flag action is logged with timestamp and user ID.',
    },
    {
      badge: 'nice-to-have',
      title: 'SSO / identity integration',
      description: 'Login with the college\'s existing SSO (Google Workspace, Okta, Azure AD).',
    },
  ];

  const roleLabels: Record<string, string> = {
    admin: 'Administrator',
    dean: 'Dean of Students',
    director: 'Counseling Director',
    counselor: 'Counselor',
    it_admin: 'IT Admin',
  };

  return (
    <Layout
      currentRole={currentRole}
      onRoleChange={onRoleChange}
      title="Access Control"
      subtitle="Greenfield University · Spring 2025"
      pills={[
        { variant: 'red', text: '7 alerts' },
        { variant: 'amber', text: 'PHQ-9 campaign active' },
        { variant: 'green', text: 'Live' },
      ]}
    >
      <div className="section-head">Feature map — Access control & compliance</div>
      <div className="feature-grid">
        {features.map((feature, idx) => (
          <div key={idx} className="feature-card">
            <span className={`feat-badge ${feature.badge === 'must-have' ? 'must' : 'nice'}`}>
              {feature.badge === 'must-have' ? 'Must have' : 'Nice to have'}
            </span>
            <div className="feat-title">{feature.title}</div>
            <div className="feat-desc">{feature.description}</div>
          </div>
        ))}
      </div>

      <Card>
        <CardHeader
          title="User management"
          actions={<Button variant="primary">+ Invite user</Button>}
        />
        <table className="user-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Department</th>
              <th>Last active</th>
              <th>Status</th>
              <th>SSO</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>
                  <div style={{ fontWeight: 500 }}>{user.name}</div>
                </td>
                <td style={{ color: 'var(--color-text-secondary)' }}>
                  {roleLabels[user.role]}
                </td>
                <td style={{ color: 'var(--color-text-secondary)' }}>{user.department}</td>
                <td style={{ color: 'var(--color-text-secondary)' }}>{user.lastActive}</td>
                <td>
                  <span
                    className="status-dot"
                    style={{ background: user.status === 'active' ? '#1d9e75' : '#bbb' }}
                  />
                  {user.status === 'active' ? 'Active' : 'Inactive'}
                </td>
                <td>
                  {user.ssoEnabled ? (
                    <span style={{ fontSize: '10px', color: '#1d9e75' }}>✓ SSO</span>
                  ) : (
                    <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>
                      Password
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </Layout>
  );
};
