interface ReadinessGaugeProps {
  value: number; // 0-100
  color?: string;
  size?: number;
}

export function ReadinessGauge({ value, color = '#6366F1', size = 64 }: ReadinessGaugeProps) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  const statusColor =
    value >= 75 ? '#10B981' : value >= 50 ? '#F59E0B' : '#EF4444';

  const label = value >= 75 ? 'Well-briefed' : value >= 50 ? 'Basic' : 'Needs data';

  return (
    <div className="flex items-center gap-2">
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth={5}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color || statusColor}
          strokeWidth={5}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
        />
        <text
          x={size / 2}
          y={size / 2 + 5}
          textAnchor="middle"
          fill="#0F172A"
          fontSize={size * 0.22}
          fontWeight={600}
          style={{ transform: `rotate(90deg)`, transformOrigin: `${size / 2}px ${size / 2}px` }}
        >
          {value}
        </text>
      </svg>
      <div>
        <div className="text-xs font-medium text-slate-700">{value}%</div>
        <div className="text-xs" style={{ color: statusColor }}>
          {label}
        </div>
      </div>
    </div>
  );
}
