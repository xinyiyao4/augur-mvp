import { useParams, useNavigate } from 'react-router';
import { motion } from 'framer-motion';
import { ArrowLeft, Swords, Database, TrendingUp } from 'lucide-react';
import { useWarGameStore } from '@/stores/useWarGameStore';
import { PersonalityRadar } from '@/components/charts/PersonalityRadar';
import { TeamAvatar } from '@/components/teams/TeamAvatar';
import { ReadinessGauge } from '@/components/charts/ReadinessGauge';
import { TRAIT_LABELS, TRAIT_DESCRIPTIONS } from '@/types';
import type { PersonalityProfile } from '@/types';

export default function TeamProfile() {
  const { teamId } = useParams<{ teamId: string }>();
  const navigate = useNavigate();
  const { teams } = useWarGameStore();
  const team = teams.find(t => t.id === teamId);

  if (!team) {
    return (
      <div className="p-8">
        <button onClick={() => navigate('/war-room')} className="flex items-center gap-2 text-sm text-slate-500 mb-4">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <p className="text-slate-500">Team not found.</p>
      </div>
    );
  }

  const traits = Object.entries(team.personality) as [keyof PersonalityProfile, number][];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between">
        <button
          onClick={() => navigate('/war-room')}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to War Room
        </button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/scenario/new')}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white"
          style={{ backgroundColor: team.color }}
        >
          <Swords className="w-4 h-4" />
          War-game against {team.name}
        </motion.button>
      </div>

      <div className="max-w-5xl mx-auto p-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-slate-200 overflow-hidden mb-6"
        >
          <div className="h-2 w-full" style={{ backgroundColor: team.color }} />
          <div className="p-8">
            <div className="flex items-start gap-6">
              <TeamAvatar name={team.name} color={team.color} size="lg" />
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-2xl font-bold text-slate-900">{team.name}</h1>
                    <p className="text-slate-400 text-sm">{team.ticker}</p>
                    <p className="text-base text-slate-600 mt-1 italic">{team.tagline}</p>
                  </div>
                  <ReadinessGauge value={team.readiness} color={team.color} size={72} />
                </div>
                <p className="text-sm text-slate-600 mt-4 leading-relaxed max-w-2xl">{team.overview}</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-3 gap-6">
          {/* Personality radar + traits */}
          <div className="col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl border border-slate-200 p-6"
            >
              <h2 className="text-sm font-semibold text-slate-900 mb-5">Personality Profile</h2>
              <div className="flex gap-8">
                <div className="shrink-0">
                  <PersonalityRadar personality={team.personality} color={team.color} size={220} showLabels={true} />
                </div>
                <div className="flex-1 space-y-4">
                  {traits.map(([key, value]) => {
                    const [low, high] = TRAIT_DESCRIPTIONS[key];
                    return (
                      <div key={key}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs font-medium text-slate-700">{TRAIT_LABELS[key]}</span>
                          <span className="text-xs font-semibold text-slate-500">{value}/100</span>
                        </div>
                        <div className="relative h-2 bg-slate-100 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ backgroundColor: team.color }}
                            initial={{ width: 0 }}
                            animate={{ width: `${value}%` }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                          />
                        </div>
                        <div className="flex justify-between mt-0.5">
                          <span className="text-[10px] text-slate-400">{low}</span>
                          <span className="text-[10px] text-slate-400">{high}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Recent moves */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl border border-slate-200 p-6"
            >
              <h2 className="text-sm font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-slate-400" />
                Recent Strategic Moves
              </h2>
              <div className="space-y-3">
                {team.recentMoves.map((move, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0 mt-0.5"
                      style={{ backgroundColor: team.color + 'CC' }}
                    >
                      {i + 1}
                    </div>
                    <p className="text-sm text-slate-600">{move}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {/* Key facts */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-white rounded-xl border border-slate-200 p-5"
            >
              <h2 className="text-sm font-semibold text-slate-900 mb-4">Key Facts</h2>
              <div className="space-y-3">
                {team.keyFacts.map((fact) => (
                  <div key={fact.label} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                    <span className="text-xs text-slate-400">{fact.label}</span>
                    <span className="text-xs font-semibold text-slate-700">{fact.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Data sources */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="bg-white rounded-xl border border-slate-200 p-5"
            >
              <h2 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Database className="w-4 h-4 text-slate-400" />
                Data Sources
              </h2>
              <div className="space-y-1.5">
                {team.dataSources.map((src) => (
                  <div key={src} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="text-xs text-slate-600">{src}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
