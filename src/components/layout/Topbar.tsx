import type { ReactNode } from 'react';
import { Pill } from '../ui';

interface TopbarProps {
  title: string;
  subtitle: string;
  pills?: Array<{
    variant: 'green' | 'red' | 'amber';
    text: string;
  }>;
  actions?: ReactNode;
}

export const Topbar: React.FC<TopbarProps> = ({ title, subtitle, pills = [], actions }) => (
  <div className="topbar">
    <div>
      <div className="page-title">{title}</div>
      <div className="page-sub">{subtitle}</div>
    </div>
    {(pills.length > 0 || actions) && (
      <div className="topbar-pills">
        {pills.map((pill, idx) => (
          <Pill key={idx} variant={pill.variant}>
            {pill.text}
          </Pill>
        ))}
        {actions}
      </div>
    )}
  </div>
);
