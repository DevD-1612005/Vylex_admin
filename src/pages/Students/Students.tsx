import { useState } from 'react';
import { Layout } from '../../components/layout/Layout';
import { Card, CardHeader, MetricCard, Tabs, Badge } from '../../components/ui';
import type { UserRole } from '../../types';
import { studentMetrics } from '../../data/mockData';

interface StudentsProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export const Students: React.FC<StudentsProps> = ({ currentRole, onRoleChange }) => {
  const [filterTab, setFilterTab] = useState(0);

  const cohorts = [
    {
      id: 'cohort-1',
      label: 'Engineering • Year 3',
      population: 214,
      highRiskShare: '12%',
      mediumRiskShare: '21%',
      checkInCoverage: '78%',
      outreachBacklog: 9,
      trend: 'Rising',
    },
    {
      id: 'cohort-2',
      label: 'Medicine • Year 2',
      population: 167,
      highRiskShare: '15%',
      mediumRiskShare: '24%',
      checkInCoverage: '73%',
      outreachBacklog: 11,
      trend: 'Stable',
    },
    {
      id: 'cohort-3',
      label: 'Business • Year 4',
      population: 145,
      highRiskShare: '9%',
      mediumRiskShare: '20%',
      checkInCoverage: '81%',
      outreachBacklog: 6,
      trend: 'Improving',
    },
    {
      id: 'cohort-4',
      label: 'Liberal Arts • Year 1',
      population: 132,
      highRiskShare: '10%',
      mediumRiskShare: '19%',
      checkInCoverage: '75%',
      outreachBacklog: 7,
      trend: 'Stable',
    },
  ];

  const filteredCohorts = cohorts.filter((cohort) => {
    if (filterTab === 1) return cohort.trend === 'Rising';
    if (filterTab === 2) return cohort.outreachBacklog >= 8;
    return true;
  });

  return (
    <Layout
      currentRole={currentRole}
      onRoleChange={onRoleChange}
      title="Student Directory"
      subtitle="Greenfield University · Spring 2025"
      pills={[
        { variant: 'red', text: '7 alerts' },
        { variant: 'amber', text: 'PHQ-9 campaign active' },
        { variant: 'green', text: 'Live' },
      ]}
    >
      {/* Student Metrics */}
      <div className="metrics-grid">
        <MetricCard
          label="Total enrolled"
          value={studentMetrics.totalEnrolled}
          delta={`▲ ${studentMetrics.enrolledDelta} this semester`}
          deltaType="up"
        />
        <MetricCard
          label="Screened"
          value={studentMetrics.screened}
          delta={`${studentMetrics.screeningPercentage}% coverage`}
          deltaType="up"
        />
        <MetricCard
          label="Check-in response rate"
          value={`${studentMetrics.checkInResponseRate}%`}
          delta={studentMetrics.responseRateDelta}
          deltaType="down"
        />
        <MetricCard
          label="Pending outreach"
          value={studentMetrics.pendingOutreach}
          delta="Need follow-up"
          deltaType="down"
        />
      </div>

      {/* Students Table */}
      <Card>
        <CardHeader
          title="Cohort insights"
          actions={
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <Tabs
                tabs={['All cohorts', 'Escalating', 'Backlog focus']}
                activeTab={filterTab}
                onTabChange={setFilterTab}
              />
              <span className="card-link" style={{ marginLeft: '8px' }}>
                Export CSV →
              </span>
            </div>
          }
        />
        <table className="user-table" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th>Cohort</th>
              <th>Population</th>
              <th>High tier share</th>
              <th>Medium tier share</th>
              <th>Check-in coverage</th>
              <th>Outreach backlog</th>
              <th>Trend</th>
            </tr>
          </thead>
          <tbody>
            {filteredCohorts.map((cohort) => (
              <tr key={cohort.id}>
                <td>
                  <div style={{ fontWeight: 500 }}>{cohort.label}</div>
                </td>
                <td style={{ color: 'var(--color-text-secondary)' }}>{cohort.population}</td>
                <td style={{ fontFamily: "'DM Mono', monospace", color: '#e24b4a' }}>
                  {cohort.highRiskShare}
                </td>
                <td style={{ fontFamily: "'DM Mono', monospace", color: '#ba7517' }}>
                  {cohort.mediumRiskShare}
                </td>
                <td style={{ color: 'var(--color-text-secondary)' }}>{cohort.checkInCoverage}</td>
                <td style={{ color: 'var(--color-text-secondary)' }}>{cohort.outreachBacklog}</td>
                <td>
                  <Badge
                    variant={
                      cohort.trend === 'Rising'
                        ? 'red'
                        : cohort.trend === 'Stable'
                          ? 'amber'
                          : 'green'
                    }
                  >
                    {cohort.trend}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ marginTop: '8px', fontSize: '10px', color: 'var(--color-text-secondary)' }}>
          Personal identity and exact assessment scores are hidden in this view. Insights are aggregated at cohort level.
        </div>
      </Card>
    </Layout>
  );
};
