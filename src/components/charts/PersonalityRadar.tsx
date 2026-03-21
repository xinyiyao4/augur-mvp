import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
} from 'recharts';
import type { PersonalityProfile } from '@/types';
import { TRAIT_LABELS } from '@/types';

interface PersonalityRadarProps {
  personality: PersonalityProfile;
  color: string;
  size?: number;
  showLabels?: boolean;
}

export function PersonalityRadar({
  personality,
  color,
  size = 200,
  showLabels = true,
}: PersonalityRadarProps) {
  const data = (Object.keys(personality) as (keyof PersonalityProfile)[]).map((key) => ({
    trait: showLabels ? TRAIT_LABELS[key] : TRAIT_LABELS[key].slice(0, 3),
    value: personality[key],
    fullMark: 100,
  }));

  return (
    <div style={{ width: size, height: size }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid stroke="#E2E8F0" />
          <PolarAngleAxis
            dataKey="trait"
            tick={
              showLabels
                ? { fill: '#94A3B8', fontSize: 10 }
                : false
            }
          />
          <Radar
            dataKey="value"
            stroke={color}
            fill={color}
            fillOpacity={0.2}
            strokeWidth={2}
            animationDuration={1000}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
