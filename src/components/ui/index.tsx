import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '' }) => (
  <div className={`card ${className}`}>{children}</div>
);

interface CardHeaderProps {
  title: string;
  actions?: ReactNode;
}

export const CardHeader: React.FC<CardHeaderProps> = ({ title, actions }) => (
  <div className="card-hd">
    <span className="card-title">{title}</span>
    {actions}
  </div>
);

interface BadgeProps {
  children: string;
  variant: 'green' | 'red' | 'amber';
}

export const Badge: React.FC<BadgeProps> = ({ children, variant }) => {
  const variantClass = {
    green: 'rp-l',
    red: 'rp-h',
    amber: 'rp-m',
  }[variant];

  return <span className={`risk-pill ${variantClass}`}>{children}</span>;
};

interface MetricCardProps {
  label: string;
  value: string | number;
  delta: string;
  deltaType: 'up' | 'down';
  barFill?: number;
  barColor?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  delta,
  deltaType,
  barFill = 0,
  barColor = '#1d9e75',
}) => (
  <div className="mc">
    <div className="mc-label">{label}</div>
    <div className="mc-val">{value}</div>
    <div className={`mc-delta ${deltaType === 'up' ? 'up' : 'dn'}`}>{delta}</div>
    <div className="mc-bar">
      <div className="mc-fill" style={{ width: `${barFill}%`, background: barColor }} />
    </div>
  </div>
);

interface ButtonProps {
  children: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = 'secondary',
  className = '',
}) => {
  const variantClass = variant === 'primary' ? 'action-btn-primary' : '';
  return (
    <button onClick={onClick} className={`action-btn ${variantClass} ${className}`}>
      {children}
    </button>
  );
};

interface TabsProps {
  tabs: string[];
  activeTab: number;
  onTabChange: (index: number) => void;
}

export const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onTabChange }) => (
  <div className="tab-sw">
    {tabs.map((tab, idx) => (
      <div
        key={idx}
        className={`tsw ${idx === activeTab ? 'a' : ''}`}
        onClick={() => onTabChange(idx)}
      >
        {tab}
      </div>
    ))}
  </div>
);

interface TooltipProps {
  variant: 'green' | 'red' | 'amber';
  children: string;
}

export const Pill: React.FC<TooltipProps> = ({ variant, children }) => {
  const variantClass = {
    green: 'tpill-green',
    red: 'tpill-red',
    amber: 'tpill-amber',
  }[variant];

  const dotColor = {
    green: '#1d9e75',
    red: '#e24b4a',
    amber: '#ba7517',
  }[variant];

  return (
    <span className={`tpill ${variantClass}`}>
      <span className="dot" style={{ background: dotColor }} />
      {children}
    </span>
  );
};

interface AlertItemProps {
  cohortLabel: string;
  description: string;
  timestamp: string;
  level: 'high' | 'medium' | 'low';
  onAssign?: () => void;
}

export const AlertItem: React.FC<AlertItemProps> = ({
  cohortLabel,
  description,
  timestamp,
  level,
  onAssign,
}) => {
  const iconClass = level === 'high' ? 'ai-h' : 'ai-m';
  const color = level === 'high' ? '#e24b4a' : '#ba7517';

  return (
    <div className="alert-item">
      <div className={`alert-icon ${iconClass}`}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill={color}>
          <path d="M6 1l5 9H1L6 1z" />
        </svg>
      </div>
      <div className="alert-body">
        <div className="alert-name">{cohortLabel}</div>
        <div className="alert-desc">{description}</div>
        {onAssign && <Button onClick={onAssign}>Assign counselor</Button>}
      </div>
      <div className="alert-time">{timestamp}</div>
    </div>
  );
};
