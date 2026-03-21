import { useNavigate } from 'react-router';
import { motion } from 'framer-motion';
import { ArrowRight, Eye } from 'lucide-react';
import type { CompetitorTeam } from '@/types';
import { PersonalityRadar } from '@/components/charts/PersonalityRadar';
import { TeamAvatar } from './TeamAvatar';
import { cn } from '@/lib/utils';

interface TeamCardProps {
  team: CompetitorTeam;
  selectable?: boolean;
  selected?: boolean;
  onSelect?: (id: string) => void;
  compact?: boolean;
}

function ReadinessBadge({ value }: { value: number }) {
  const color = value >= 75 ? '#10B981' : value >= 50 ? '#F59E0B' : '#EF4444';
  const label = value >= 75 ? 'Well-briefed' : value >= 50 ? 'Basic' : 'Needs data';
  return (
    <div className="flex items-center gap-1.5">
      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
      <span className="text-xs font-medium" style={{ color }}>
        {label} · {value}%
      </span>
    </div>
  );
}

export function TeamCard({ team, selectable, selected, onSelect, compact }: TeamCardProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -2 }}
      onClick={selectable ? () => onSelect?.(team.id) : undefined}
      className={cn(
        'bg-white rounded-xl border transition-all duration-200 flex flex-col overflow-hidden',
        selectable ? 'cursor-pointer' : '',
        selected
          ? 'ring-2 shadow-lg'
          : 'border-slate-200 hover:border-slate-300 hover:shadow-md',
      )}
      style={
        selected
          ? { borderColor: team.color, boxShadow: `0 0 0 2px ${team.color}40` }
          : undefined
      }
    >
      {/* Color accent bar */}
      <div className="h-1 w-full" style={{ backgroundColor: team.color }} />

      <div className="p-5 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <TeamAvatar name={team.name} color={team.color} size="md" />
            <div>
              <div className="font-semibold text-slate-900 text-sm">{team.name}</div>
              <div className="text-xs text-slate-400">{team.ticker}</div>
            </div>
          </div>
          {selectable && (
            <div
              className={cn(
                'w-5 h-5 rounded border-2 shrink-0 mt-0.5 transition-colors',
                selected ? 'border-0' : 'border-slate-300',
              )}
              style={selected ? { backgroundColor: team.color } : undefined}
            >
              {selected && (
                <svg viewBox="0 0 20 20" fill="white">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </div>
          )}
        </div>

        {/* Tagline */}
        <p className="text-xs text-slate-500 mb-4 italic">{team.tagline}</p>

        {/* Radar chart */}
        {!compact && (
          <div className="flex justify-center mb-4">
            <PersonalityRadar
              personality={team.personality}
              color={team.color}
              size={180}
              showLabels={false}
            />
          </div>
        )}

        {/* Key stats */}
        {!compact && (
          <div className="grid grid-cols-2 gap-2 mb-4">
            {team.keyFacts.slice(0, 4).map((fact) => (
              <div key={fact.label} className="bg-slate-50 rounded-lg p-2">
                <div className="text-xs text-slate-400">{fact.label}</div>
                <div className="text-xs font-semibold text-slate-700">{fact.value}</div>
              </div>
            ))}
          </div>
        )}

        {/* Readiness */}
        <div className="mb-4">
          <ReadinessBadge value={team.readiness} />
        </div>

        {/* Actions */}
        {!selectable && (
          <div className="flex gap-2 mt-auto pt-3 border-t border-slate-100">
            <button
              onClick={() => navigate(`/team/${team.id}`)}
              className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-700 py-1.5 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              View Profile
            </button>
            <button
              onClick={() => navigate('/scenario/new')}
              className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium py-1.5 rounded-lg transition-colors text-white"
              style={{ backgroundColor: team.color }}
            >
              War Game
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
