import { Layout } from '../../components/layout/Layout';
import { Card, CardHeader, MetricCard, Button, Badge } from '../../components/ui';
import type { UserRole } from '../../types';

interface ReportsProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export const Reports: React.FC<ReportsProps> = ({ currentRole, onRoleChange }) => {
  const reportHistory = [
    {
      name: 'March 2025 — Campus Mental Health Summary',
      type: 'PDF',
      generated: 'Apr 1, 2025',
      by: 'Auto',
      status: 'Delivered',
    },
    {
      name: 'Q1 2025 — PHQ-9 Cohort Export',
      type: 'CSV',
      generated: 'Mar 15, 2025',
      by: 'Dr. Kapoor',
      status: 'Ready',
    },
    {
      name: 'February 2025 — Campus Mental Health Summary',
      type: 'PDF',
      generated: 'Mar 2, 2025',
      by: 'Auto',
      status: 'Delivered',
    },
    {
      name: 'High-Risk Cohort — Jan–Mar 2025',
      type: 'CSV',
      generated: 'Mar 1, 2025',
      by: 'Dr. Singh',
      status: 'Ready',
    },
  ];

  const features = [
    {
      badge: 'must-have',
      title: 'Monthly PDF report',
      description: 'Auto-generated institutional summary. Admins use this in board meetings and accreditation reviews.',
    },
    {
      badge: 'must-have',
      title: 'CSV / Excel export',
      description: 'Bulk anonymized data export for compliance officers and institutional research.',
    },
    {
      badge: 'nice-to-have',
      title: 'Scheduled delivery',
      description: 'Email the monthly report to Dean of Students automatically — zero manual work.',
    },
  ];

  return (
    <Layout
      currentRole={currentRole}
      onRoleChange={onRoleChange}
      title="Reports & Exports"
      subtitle="Greenfield University · Spring 2025"
      pills={[
        { variant: 'red', text: '7 alerts' },
        { variant: 'amber', text: 'PHQ-9 campaign active' },
        { variant: 'green', text: 'Live' },
      ]}
    >
      <div className="row3">
        <MetricCard
          label="Reports generated"
          value="24"
          delta="This semester"
          deltaType="up"
        />
        <MetricCard
          label="Last PDF export"
          value="Mar 31"
          delta="Auto-scheduled"
          deltaType="up"
        />
        <MetricCard
          label="Scheduled deliveries"
          value="3"
          delta="Active"
          deltaType="up"
        />
      </div>

      <div className="section-head">Feature map — Reporting & exports</div>
      <div className="feature-grid">
        {features.map((feature, idx) => (
          <div key={idx} className="feature-card">
            <span className={`feat-badge ${feature.badge === 'must-have' ? 'must' : 'nice'}`}>
              {feature.badge === 'must-have' ? 'Must have' : 'Nice to have'}
            </span>
            <div className="feat-title">{feature.title}</div>
            <div className="feat-desc">{feature.description}</div>
            <div style={{ marginTop: '8px' }}>
              <Button>
                {feature.title.includes('Monthly')
                  ? 'Generate now →'
                  : feature.title.includes('CSV')
                  ? 'Export data →'
                  : 'Configure →'}
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Card>
        <CardHeader title="Report history" />
        <table className="user-table">
          <thead>
            <tr>
              <th>Report</th>
              <th>Type</th>
              <th>Generated</th>
              <th>By</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {reportHistory.map((report, idx) => (
              <tr key={idx}>
                <td>{report.name}</td>
                <td>{report.type}</td>
                <td>{report.generated}</td>
                <td>{report.by}</td>
                <td>
                  <Badge variant="green">{report.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </Layout>
  );
};
