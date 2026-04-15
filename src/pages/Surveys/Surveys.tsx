import { Layout } from '../../components/layout/Layout';
import { Card, CardHeader, Button, Badge } from '../../components/ui';
import type { UserRole } from '../../types';
import { campaigns } from '../../data/mockData';

interface SurveysProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export const Surveys: React.FC<SurveysProps> = ({ currentRole, onRoleChange }) => {
  const surveyProgress = [
    { name: 'PHQ-9', pct: 76 },
    { name: 'GAD-7', pct: 64 },
    { name: 'Stress Index', pct: 41 },
    { name: 'Custom Q', pct: 88 },
  ];

  const features = [
    {
      badge: 'must-have',
      title: 'Launch screening campaigns',
      description: 'Admin picks PHQ-9 / GAD-7 / custom, sets a deadline, sends invite emails to cohort.',
    },
    {
      badge: 'must-have',
      title: 'Completion rate tracker',
      description: '% of invited students who completed. Send reminder nudges to non-responders.',
    },
    {
      badge: 'nice-to-have',
      title: 'Custom questions',
      description: 'Let counseling teams add college-specific questions on top of the validated tools.',
    },
  ];

  return (
    <Layout
      currentRole={currentRole}
      onRoleChange={onRoleChange}
      title="Surveys & Campaigns"
      subtitle="Greenfield University · Spring 2025"
      pills={[
        { variant: 'red', text: '7 alerts' },
        { variant: 'amber', text: 'PHQ-9 campaign active' },
        { variant: 'green', text: 'Live' },
      ]}
    >
      <div className="row2">
        <Card>
          <CardHeader
            title="Active campaigns"
            actions={<Button variant="primary">+ New campaign</Button>}
          />
          {campaigns.map((campaign) => {
            const pct = Math.round((campaign.completed / campaign.sent) * 100);
            return (
              <div
                key={campaign.id}
                style={{
                  paddingBottom: '10px',
                  borderBottom: '0.5px solid var(--color-border-tertiary)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '4px',
                  }}
                >
                  <div style={{ fontSize: '11px', fontWeight: 500 }}>{campaign.name}</div>
                  <Badge variant={campaign.status === 'active' ? 'green' : 'amber'}>
                    {campaign.status}
                  </Badge>
                </div>
                <div style={{ fontSize: '10px', color: 'var(--color-text-secondary)', marginBottom: '6px' }}>
                  {campaign.cohort} · Deadline {campaign.deadline}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div
                    style={{
                      flex: 1,
                      height: '4px',
                      background: 'var(--color-background-secondary)',
                      borderRadius: '3px',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${pct}%`,
                        height: '100%',
                        background: '#1d9e75',
                        borderRadius: '3px',
                      }}
                    />
                  </div>
                  <div style={{ fontSize: '9px', fontFamily: "'DM Mono', monospace", color: 'var(--color-text-secondary)' }}>
                    {pct}%
                  </div>
                </div>
              </div>
            );
          })}
        </Card>

        <Card>
          <CardHeader title="Completion rate tracker" />
          <div className="survey-progress">
            {surveyProgress.map((item) => (
              <div key={item.name} className="sp-row">
                <div className="sp-name">{item.name}</div>
                <div className="sp-bar-wrap">
                  <div className="sp-fill" style={{ width: `${item.pct}%` }} />
                </div>
                <div className="sp-pct">{item.pct}%</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '12px', paddingTop: '10px', borderTop: '0.5px solid var(--color-border-tertiary)' }}>
            <div style={{ fontSize: '10px', color: 'var(--color-text-secondary)', marginBottom: '6px' }}>
              Non-responders: 847 students
            </div>
            <Button>Send reminder nudge →</Button>
          </div>
        </Card>
      </div>

      <div className="section-head">Feature map — Survey management</div>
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
    </Layout>
  );
};
