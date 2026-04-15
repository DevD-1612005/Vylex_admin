import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface DonutChartProps {
  data: Array<{ name: string; value: number }>;
}

export const DonutChart: React.FC<DonutChartProps> = ({ data }) => (
  <ResponsiveContainer width="100%" height={140}>
    <PieChart>
      <Pie
        data={data}
        cx="50%"
        cy="50%"
        innerRadius={45}
        outerRadius={65}
        paddingAngle={0}
        dataKey="value"
        isAnimationActive={false}
      >
        <Cell fill="#1d9e75" />
        <Cell fill="#ba7517" />
        <Cell fill="#e24b4a" />
      </Pie>
    </PieChart>
  </ResponsiveContainer>
);
