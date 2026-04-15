import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { RiskEscalationDataPoint } from '../../types';

interface RiskChartProps {
  data: RiskEscalationDataPoint[];
}

export const RiskChart: React.FC<RiskChartProps> = ({ data }) => (
  <ResponsiveContainer width="100%" height={160}>
    <BarChart data={data}>
      <CartesianGrid strokeDasharray="0" stroke="rgba(0,0,0,.04)" vertical={false} />
      <XAxis
        dataKey="day"
        tick={{ fontSize: 10, fill: '#bbb', fontFamily: 'DM Mono' }}
        axisLine={false}
        tickLine={false}
      />
      <YAxis
        tick={{ fontSize: 10, fill: '#bbb', fontFamily: 'DM Mono' }}
        axisLine={false}
        tickLine={false}
        type="number"
        allowDecimals={false}
      />
      <Tooltip
        contentStyle={{
          backgroundColor: 'rgba(255,255,255,.97)',
          border: '1px solid rgba(0,0,0,.1)',
          borderRadius: '4px',
          padding: '8px',
        }}
        wrapperStyle={{ outline: 'none' }}
      />
      <Bar dataKey="newHighRisk" fill="rgba(226,75,74,.75)" radius={3} />
      <Bar dataKey="escalatedFromMedium" fill="rgba(186,117,23,.65)" radius={3} />
    </BarChart>
  </ResponsiveContainer>
);
