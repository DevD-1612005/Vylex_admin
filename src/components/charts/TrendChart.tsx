import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { TrendDataPoint } from '../../types';

interface TrendChartProps {
  data: TrendDataPoint[];
}

export const TrendChart: React.FC<TrendChartProps> = ({ data }) => (
  <ResponsiveContainer width="100%" height={160}>
    <LineChart data={data}>
      <CartesianGrid strokeDasharray="0" stroke="rgba(0,0,0,.04)" vertical={false} />
      <XAxis
        dataKey="date"
        tick={{ fontSize: 10, fill: '#bbb', fontFamily: 'DM Mono' }}
        axisLine={false}
        tickLine={false}
      />
      <YAxis
        tick={{ fontSize: 10, fill: '#bbb', fontFamily: 'DM Mono' }}
        axisLine={false}
        tickLine={false}
        domain={[0, 100]}
      />
      <Tooltip
        contentStyle={{
          backgroundColor: 'rgba(255,255,255,.97)',
          border: '1px solid rgba(0,0,0,.1)',
          borderRadius: '4px',
          padding: '8px',
        }}
        labelStyle={{ color: '#111' }}
        wrapperStyle={{ outline: 'none' }}
      />
      <Line
        type="monotone"
        dataKey="lowRisk"
        stroke="#1d9e75"
        fill="rgba(29,158,117,.07)"
        strokeWidth={1.5}
        dot={false}
        isAnimationActive={false}
      />
      <Line
        type="monotone"
        dataKey="mediumRisk"
        stroke="#ba7517"
        fill="rgba(186,117,23,.05)"
        strokeWidth={1.5}
        dot={false}
        isAnimationActive={false}
      />
      <Line
        type="monotone"
        dataKey="highRisk"
        stroke="#e24b4a"
        fill="rgba(226,75,74,.05)"
        strokeWidth={1.5}
        dot={false}
        isAnimationActive={false}
      />
    </LineChart>
  </ResponsiveContainer>
);
