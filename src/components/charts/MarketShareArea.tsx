import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import type { MarketState } from '@/types';

interface MarketShareAreaProps {
  states: MarketState[];
  height?: number;
}

export function MarketShareArea({ states, height = 300 }: MarketShareAreaProps) {
  // Transform from per-round market states into chart data
  const allNames = states[0]?.shares.map((s) => s.name) ?? [];
  const colorMap: Record<string, string> = {};
  states[0]?.shares.forEach((s) => {
    colorMap[s.name] = s.color;
  });

  const data = states.map((state, i) => {
    const point: Record<string, string | number> = { round: i === 0 ? 'Start' : `Round ${i}` };
    state.shares.forEach((s) => {
      point[s.name] = s.share;
    });
    return point;
  });

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
        <XAxis dataKey="round" tick={{ fill: '#94A3B8', fontSize: 12 }} />
        <YAxis
          tick={{ fill: '#94A3B8', fontSize: 12 }}
          domain={[0, 100]}
          tickFormatter={(v: number) => `${v}%`}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: '#fff',
            border: '1px solid #E2E8F0',
            borderRadius: 8,
            fontSize: 12,
          }}
          formatter={(value) => [`${String(value)}%`, undefined]}
        />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        {allNames.map((name) => (
          <Area
            key={name}
            type="monotone"
            dataKey={name}
            stackId="1"
            stroke={colorMap[name]}
            fill={colorMap[name]}
            fillOpacity={0.6}
            animationDuration={1000}
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  );
}
