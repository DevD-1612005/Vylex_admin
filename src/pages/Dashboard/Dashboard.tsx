import { useState } from 'react';
import { Layout } from '../../components/layout/Layout';
import { Card, CardHeader, MetricCard, Tabs, AlertItem, Badge } from '../../components/ui';
import { TrendChart } from '../../components/charts/TrendChart';
import { DonutChart } from '../../components/charts/DonutChart';
import type { UserRole } from '../../types';
import {
  campusMetrics,
  departments,
  alerts,
  trendData,
} from '../../data/mockData';

interface DashboardProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ currentRole, onRoleChange }) => {
  const [trendTab, setTrendTab] = useState(0);

  const donutData = [
    { name: 'Low', value: 71 },
    { name: 'Medium', value: 18 },
    { name: 'High', value: 11 },
  ];

  const supportQueue = [
    { id: 'q-1', cohort: 'Medicine - Year 2', backlog: 11, sla: '18h', priority: 'high' },
    { id: 'q-2', cohort: 'Engineering - Year 3', backlog: 9, sla: '22h', priority: 'high' },
    { id: 'q-3', cohort: 'Liberal Arts - Year 1', backlog: 7, sla: '30h', priority: 'medium' },
    { id: 'q-4', cohort: 'Business - Year 4', backlog: 6, sla: '34h', priority: 'medium' },
  ];

  return (
    <Layout
      currentRole={currentRole}
      onRoleChange={onRoleChange}
      title="Campus Overview"
      subtitle="Greenfield University · Spring 2025"
      pills={[
        { variant: 'red', text: '7 alerts' },
        { variant: 'amber', text: 'PHQ-9 campaign active' },
        { variant: 'green', text: 'Live' },
      ]}
    >
      {/* Metrics Grid */}
      <div className="metrics-grid">
        <MetricCard
          label="Campus health score"
          value={campusMetrics.healthScore}
          delta={`▲ ${campusMetrics.healthScoreDelta} pts this month`}
          deltaType="up"
          barFill={campusMetrics.healthScore}
          barColor="#1d9e75"
        />
        <MetricCard
          label="Avg PHQ-9 score"
          value={campusMetrics.avgPHQ9Score}
          delta={campusMetrics.phq9Delta}
          deltaType="down"
          barFill={55}
          barColor="#ba7517"
        />
        <MetricCard
          label="Avg GAD-7 score"
          value={campusMetrics.avgGAD7Score}
          delta={campusMetrics.gad7Delta}
          deltaType="up"
          barFill={48}
          barColor="#1d9e75"
        />
        <MetricCard
          label="High-risk students"
          value={campusMetrics.highRiskStudents}
          delta={`▲ ${campusMetrics.highRiskDelta} vs last week`}
          deltaType="down"
          barFill={12}
          barColor="#e24b4a"
        />
      </div>

      {/* Emotional Well-being & Risk Distribution */}
      <div className="row2">
        <Card>
          <CardHeader
            title="Emotional well-being trends"
            actions={<Tabs tabs={['30d', '90d', '1y']} activeTab={trendTab} onTabChange={setTrendTab} />}
          />
          <div className="legend-row">
            <div className="li">
              <div className="lsq" style={{ background: '#1d9e75' }} />
              Low risk
            </div>
            <div className="li">
              <div className="lsq" style={{ background: '#ba7517' }} />
              Medium
            </div>
            <div className="li">
              <div className="lsq" style={{ background: '#e24b4a' }} />
              High risk
            </div>
          </div>
          <TrendChart data={trendData} />
        </Card>

        <Card>
          <CardHeader
            title="Risk distribution"
            actions={<span className="card-link">Details →</span>}
          />
          <div style={{ position: 'relative', width: '100%', height: '140px' }}>
            <DonutChart data={donutData} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '8px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '16px', fontWeight: 500, fontFamily: "'DM Mono', monospace", color: '#1d9e75' }}>71%</div>
              <div style={{ fontSize: '9px', color: 'var(--color-text-secondary)' }}>Low</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '16px', fontWeight: 500, fontFamily: "'DM Mono', monospace", color: '#ba7517' }}>18%</div>
              <div style={{ fontSize: '9px', color: 'var(--color-text-secondary)' }}>Medium</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '16px', fontWeight: 500, fontFamily: "'DM Mono', monospace", color: '#e24b4a' }}>11%</div>
              <div style={{ fontSize: '9px', color: 'var(--color-text-secondary)' }}>High</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Department Filters, Alerts, Watch List */}
      <div className="row3">
        <Card>
          <CardHeader
            title="Department / demographic filters"
            actions={<span className="card-link">Export →</span>}
          />
          <div style={{ marginBottom: '8px', display: 'flex', gap: '6px' }}>
            <Tabs tabs={['Dept', 'Year', 'Gender']} activeTab={0} onTabChange={() => {}} />
          </div>
          <div className="legend-row">
            <div className="li">
              <div className="lsq" style={{ background: '#1d9e75' }} />
              Low
            </div>
            <div className="li">
              <div className="lsq" style={{ background: '#ba7517' }} />
              Med
            </div>
            <div className="li">
              <div className="lsq" style={{ background: '#e24b4a' }} />
              High
            </div>
          </div>
          {departments.map((dept) => (
            <div key={dept.id} className="dept-row">
              <div className="dept-name">{dept.name}</div>
              <div className="dept-bar">
                <div
                  className="dept-seg"
                  style={{ width: `${dept.lowRisk}%`, background: '#1d9e75', opacity: 0.8 }}
                />
                <div
                  className="dept-seg"
                  style={{ width: `${dept.mediumRisk}%`, background: '#ba7517', opacity: 0.8 }}
                />
                <div
                  className="dept-seg"
                  style={{ width: `${dept.highRisk}%`, background: '#e24b4a', opacity: 0.8 }}
                />
              </div>
              <div className="dept-n">{dept.totalStudents}</div>
            </div>
          ))}
        </Card>

        <Card>
          <CardHeader
            title="Priority alerts"
            actions={<Badge variant="red">7 new</Badge>}
          />
          {alerts.slice(0, 4).map((alert) => (
            <AlertItem
              key={alert.id}
              cohortLabel={alert.cohortLabel}
              description={alert.description}
              timestamp={alert.timestamp}
              level={alert.level}
            />
          ))}
        </Card>

        <Card>
          <CardHeader
            title="Support queue by cohort"
            actions={<span className="card-link">Open triage board →</span>}
          />
          {supportQueue.map((item) => (
            <div key={item.id} className="student-row">
              <div className="stu-av" style={{ background: '#e1f5ee', color: '#0f6e56' }}>
                {item.cohort.split(' ').map((w) => w[0]).join('').slice(0, 2)}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="stu-name">{item.cohort}</div>
                <div className="stu-dept">Backlog: {item.backlog} cases • Avg SLA: {item.sla}</div>
              </div>
              <Badge
                variant={(
                  item.priority === 'high'
                    ? 'red'
                    : (item.priority === 'medium'
                    ? 'amber'
                    : 'green')
                ) as 'red' | 'amber' | 'green'}
              >
                {item.priority === 'high' ? 'Priority 1' : 'Priority 2'}
              </Badge>
            </div>
          ))}
        </Card>
      </div>
    </Layout>
  );
};
