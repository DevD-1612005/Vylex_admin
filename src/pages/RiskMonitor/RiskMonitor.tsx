import { useState } from 'react';
import { Layout } from '../../components/layout/Layout';
import { Card, CardHeader, MetricCard, Tabs, AlertItem } from '../../components/ui';
import { RiskChart } from '../../components/charts/RiskChart';
import type { UserRole } from '../../types';
import { riskMetrics, riskEscalationData, alerts } from '../../data/mockData';

interface RiskMonitorProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export const RiskMonitor: React.FC<RiskMonitorProps> = ({ currentRole, onRoleChange }) => {
  const [riskTab, setRiskTab] = useState(0);

  const interventionQueue = [
    {
      id: 'iq-1',
      cohort: 'Medicine - Year 2',
      tier: 'High',
      trend: 'Rising',
      pendingOutreach: 11,
      lastReview: '3h ago',
      status: 'Needs assignment',
    },
    {
      id: 'iq-2',
      cohort: 'Engineering - Year 3',
      tier: 'High',
      trend: 'Rising',
      pendingOutreach: 9,
      lastReview: '5h ago',
      status: 'In progress',
    },
    {
      id: 'iq-3',
      cohort: 'Business - Year 4',
      tier: 'Medium',
      trend: 'Stable',
      pendingOutreach: 6,
      lastReview: '8h ago',
      status: 'Monitoring',
    },
    {
      id: 'iq-4',
      cohort: 'Liberal Arts - Year 1',
      tier: 'Medium',
      trend: 'Improving',
      pendingOutreach: 4,
      lastReview: '1d ago',
      status: 'Monitoring',
    },
  ];

  return (
    <Layout
      currentRole={currentRole}
      onRoleChange={onRoleChange}
      title="Risk Monitor"
      subtitle="Greenfield University · Spring 2025"
      pills={[
        { variant: 'red', text: '7 alerts' },
        { variant: 'amber', text: 'PHQ-9 active' },
        { variant: 'green', text: 'Live' },
      ]}
    >
      {/* Privacy Notice */}
      <div className="notice">
        <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" style={{ width: '14px', height: '14px', flexShrink: 0 }}>
          <rect x="2" y="6" width="10" height="7" rx="1.2"/>
          <path d="M4.5 6V4a2.5 2.5 0 015 0v2"/>
          <circle cx="7" cy="9.5" r=".8" fill="currentColor" stroke="none"/>
        </svg>
        Risk levels shown as tiers only. Exact scores are not accessible here to preserve student confidentiality.
      </div>

      {/* Risk Metrics */}
      <div className="metrics-grid">
        <MetricCard
          label="Flagged this week"
          value={`~${riskMetrics.flaggedThisWeek}`}
          delta={`▲ Several vs last week`}
          deltaType="down"
        />
        <MetricCard
          label="Avg days to outreach"
          value={`~${riskMetrics.avgDaysToOutreach}`}
          delta={riskMetrics.outreachDelta}
          deltaType="up"
        />
        <MetricCard 
          label="Outreach accepted"
          value={`~${riskMetrics.acceptedSessions}%`}
          delta={`Trending upward`}
          deltaType="up"
        />
        <MetricCard
          label="Resolved this month"
          value={`~${riskMetrics.escalatedToCrisis}`}
          delta={`Positive progress`}
          deltaType="up"
        />
      </div>

      {/* Risk Chart and Alerts */}
      <div className="row2">
        <Card>
          <CardHeader
            title="Risk tier changes — weekly"
            actions={<Tabs tabs={['7d', '30d']} activeTab={riskTab} onTabChange={setRiskTab} />}
          />
          <div className="legend-row">
            <div className="li">
              <div className="lsq" style={{ background: '#e24b4a' }} />
              New high-risk
            </div>
            <div className="li">
              <div className="lsq" style={{ background: '#ba7517' }} />
              Escalated from medium
            </div>
          </div>
          <RiskChart data={riskEscalationData} />
        </Card>

        <Card>
          <CardHeader
            title="Alert feed"
            actions={<button className="btn btn-outline btn-sm" onClick={() => alert('Alerts marked as read')}>Mark all read</button>}
          />
          {alerts.map((alert) => (
            <AlertItem
              key={alert.id}
              cohortLabel={alert.cohortLabel}
              description={alert.description}
              timestamp={alert.timestamp}
              level={alert.level}
              onAssign={() => console.log(`Alert assigned for ${alert.cohortLabel}`)}
            />
          ))}
        </Card>
      </div>

      {/* Cohort Intervention Queue */}
      <Card>
        <CardHeader
          title="Intervention queue by cohort"
          actions={<button className="btn btn-outline btn-sm" onClick={() => alert('Exporting anonymised CSV…')}>Export anonymised CSV</button>}
        />
        <div className="tbl-wrap">
          <table className="user-table" style={{ width: '100%' }}>
            <thead>
              <tr>
                <th>Cohort</th>
                <th>Risk tier</th>
                <th>Trend</th>
                <th>Pending outreach</th>
                <th>Last review</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {interventionQueue.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div style={{ fontWeight: 500 }}>{item.cohort}</div>
                  </td>
                  <td>
                    <span style={{ 
                      padding: '2px 8px', 
                      borderRadius: '20px', 
                      fontSize: '9px', 
                      fontWeight: 500,
                      background: item.tier === 'High' ? 'var(--red-light)' : 'var(--amber-light)',
                      color: item.tier === 'High' ? 'var(--red-dark)' : 'var(--amber)'
                    }}>
                      {item.tier}
                    </span>
                  </td>
                  <td style={{ color: item.trend === 'Rising' ? 'var(--red)' : 'var(--color-text-secondary)', fontWeight: 500 }}>
                    {item.trend === 'Rising' ? '↑ Rising' : item.trend}
                  </td>
                  <td style={{ color: 'var(--color-text-secondary)' }}>{item.pendingOutreach}</td>
                  <td style={{ color: 'var(--color-text-secondary)' }}>{item.lastReview}</td>
                  <td>
                    <span style={{ 
                      padding: '2px 8px', 
                      borderRadius: '20px', 
                      fontSize: '9px', 
                      fontWeight: 500,
                      background: item.status === 'Needs assignment' ? 'var(--amber-light)' : 'var(--green-light)',
                      color: item.status === 'Needs assignment' ? 'var(--amber)' : 'var(--green)'
                    }}>
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-outline btn-sm" onClick={() => alert(`Opening cohort plan for ${item.cohort}`)}>
                      Open plan →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ marginTop: '8px', fontSize: '10px', color: 'var(--color-text-secondary)' }}>
          Student identity and exact risk scores are hidden. This queue is built from cohort-level, anonymised signals.
        </div>
      </Card>
    </Layout>
  );
};
