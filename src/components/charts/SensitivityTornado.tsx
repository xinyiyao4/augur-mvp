import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Cell,
} from 'recharts';
import type { RiskFactor } from '@/types';

interface SensitivityTornadoProps {
  factors: RiskFactor[];
  height?: number;
}

export function SensitivityTornado({ factors, height = 350 }: SensitivityTornadoProps) {
  const data = factors.map((f) => ({
    name: f.label,
    downside: f.low,
    upside: f.high,
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout="vertical" margin={{ top: 10, right: 30, left: 140, bottom: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
        <XAxis
          type="number"
          tick={{ fill: '#94A3B8', fontSize: 12 }}
          tickFormatter={(v: number) => `${v > 0 ? '+' : ''}${v}pp`}
        />
        <YAxis
          type="category"
          dataKey="name"
          tick={{ fill: '#475569', fontSize: 12 }}
          width={130}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: '#fff',
            border: '1px solid #E2E8F0',
            borderRadius: 8,
            fontSize: 12,
          }}
          formatter={(value) => {
            const v = Number(value);
            return [`${v > 0 ? '+' : ''}${v}pp`, undefined];
          }}
        />
        <ReferenceLine x={0} stroke="#94A3B8" />
        <Bar dataKey="downside" name="Downside" animationDuration={800}>
          {data.map((_, index) => (
            <Cell key={`down-${index}`} fill="#EF4444" fillOpacity={0.7} />
          ))}
        </Bar>
        <Bar dataKey="upside" name="Upside" animationDuration={800}>
          {data.map((_, index) => (
            <Cell key={`up-${index}`} fill="#10B981" fillOpacity={0.7} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
