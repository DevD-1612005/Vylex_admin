import { Layout } from '../../components/layout/Layout';
import { Card, CardHeader, MetricCard } from '../../components/ui';
import type { UserRole } from '../../types';
import { auditLogs } from '../../data/mockData';

interface AuditLogProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export const AuditLog: React.FC<AuditLogProps> = ({ currentRole, onRoleChange }) => {
  return (
    <Layout
      currentRole={currentRole}
      onRoleChange={onRoleChange}
      title="Audit Log"
      subtitle="Greenfield University · Spring 2025"
      pills={[
        { variant: 'red', text: '7 alerts' },
        { variant: 'amber', text: 'PHQ-9 campaign active' },
        { variant: 'green', text: 'Live' },
      ]}
    >
      <div className="metrics-grid">
        <MetricCard
          label="Total events today"
          value="~142"
          delta=""
          deltaType="up"
        />
        <MetricCard
          label="Unique users active"
          value="~18"
          delta=""
          deltaType="up"
        />
        <MetricCard
          label="Data exports"
          value="~4"
          delta=""
          deltaType="up"
        />
        <MetricCard
          label="Flag actions"
          value="~11"
          delta=""
          deltaType="up"
        />
      </div>

      <Card>
        <CardHeader
          title="Audit log — every access, export, and flag action"
          actions={<span className="card-link">Export full log →</span>}
        />
        <table className="user-table">
          <thead>
            <tr>
              <th style={{ width: '60px' }}>Time</th>
              <th style={{ width: '90px' }}>User</th>
              <th>Action</th>
              <th>Record / target</th>
              <th>IP</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            {auditLogs.map((log) => {
              const tagClass =
                log.type === 'view'
                  ? 'audit-view'
                  : log.type === 'export'
                    ? 'audit-export'
                    : 'audit-flag';
              return (
                <tr key={log.id}>
                  <td className="audit-time">{log.timestamp}</td>
                  <td className="audit-user">{log.user}</td>
                  <td className="audit-action">{log.action}</td>
                  <td style={{ color: 'var(--color-text-secondary)', fontSize: '10px' }}>
                    {log.target}
                  </td>
                  <td style={{ fontFamily: "'DM Mono', monospace", fontSize: '9px', color: 'var(--color-text-secondary)' }}>
                    {log.ipAddress}
                  </td>
                  <td>
                    <span className={`audit-tag ${tagClass}`}>{log.type}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </Layout>
  );
};
