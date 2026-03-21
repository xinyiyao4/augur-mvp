import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Download, TrendingUp, TrendingDown, Minus,
  Lightbulb, AlertTriangle, ChevronRight, CheckCircle,
} from 'lucide-react';
import { useWarGameStore } from '@/stores/useWarGameStore';
import { demoDebrief } from '@/data/debrief';
import { demoRounds, initialMarket } from '@/data/wargame-results';
import { MarketShareArea } from '@/components/charts/MarketShareArea';
import { SensitivityTornado } from '@/components/charts/SensitivityTornado';
import { TeamAvatar } from '@/components/teams/TeamAvatar';
import type { MarketState } from '@/types';

const allMarketStates: MarketState[] = [
  initialMarket,
  ...demoRounds.map(r => r.marketState),
];

const trendIcon = {
  up: <TrendingUp className="w-4 h-4 text-red-500" />,
  down: <TrendingDown className="w-4 h-4 text-emerald-500" />,
  stable: <Minus className="w-4 h-4 text-slate-400" />,
};

const trendLabel = {
  up: 'Increasing threat',
  down: 'Diminishing threat',
  stable: 'Stable',
};

export default function ExecutiveDebrief() {
  const navigate = useNavigate();
  const { teams } = useWarGameStore();
  const [exported, setExported] = useState(false);

  const handleExport = () => {
    setExported(true);
    setTimeout(() => setExported(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(`/wargame/demo-001`)}
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to war game
          </button>
          <ChevronRight className="w-4 h-4 text-slate-300" />
          <h1 className="text-sm font-semibold text-slate-900">Executive Debrief</h1>
        </div>
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleExport}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
              exported
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {exported ? (
              <><CheckCircle className="w-4 h-4" /> Exported!</>
            ) : (
              <><Download className="w-4 h-4" /> Export PDF</>
            )}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/scenario/new')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white"
            style={{ backgroundColor: '#6366F1' }}
          >
            Run another war game
            <ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto p-8 space-y-8">
        {/* Scenario context */}
        <div className="bg-slate-800 text-white rounded-2xl p-7">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-xs font-medium text-slate-400 mb-1">War Game Analysis</div>
              <h2 className="text-xl font-bold">GLP-1 Market Entry — 25% Price Discount</h2>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-xs text-slate-400">Product Launch scenario</span>
                <span className="text-xs text-slate-400">12-month horizon</span>
                <span className="text-xs text-slate-400">4 AI competitor teams</span>
                <span className="text-xs text-slate-400">3 rounds</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-400 mb-1">Your market share</div>
              <div className="text-3xl font-bold text-emerald-400">+9pp</div>
              <div className="text-xs text-slate-400">18% → 27%</div>
            </div>
          </div>
          <div className="flex gap-2">
            {teams.map(t => (
              <span key={t.id} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium text-white/80" style={{ backgroundColor: t.color + '60', border: `1px solid ${t.color}` }}>
                {t.name}
              </span>
            ))}
          </div>
        </div>

        {/* Narrative summary */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl border border-slate-200 p-7"
        >
          <h3 className="text-base font-semibold text-slate-900 mb-4">Executive Summary</h3>
          {demoDebrief.narrativeSummary.split('\n\n').map((para, i) => (
            <p key={i} className="text-sm text-slate-700 leading-relaxed mb-4 last:mb-0">{para}</p>
          ))}
        </motion.div>

        {/* Key insights */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-xl border border-slate-200 p-7"
        >
          <h3 className="text-base font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-amber-500" />
            Key Insights
          </h3>
          <div className="space-y-3">
            {demoDebrief.keyInsights.map((insight, i) => (
              <div key={i} className="flex items-start gap-3 p-4 bg-amber-50 rounded-lg border border-amber-100">
                <div className="w-6 h-6 rounded-full bg-amber-200 text-amber-800 text-xs font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </div>
                <p className="text-sm text-slate-700">{insight}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Market impact */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl border border-slate-200 p-7"
        >
          <h3 className="text-base font-semibold text-slate-900 mb-5">Market Impact Over 3 Rounds</h3>
          <MarketShareArea states={allMarketStates} height={320} />
        </motion.div>

        {/* Threat scoreboard */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-xl border border-slate-200 p-7"
        >
          <h3 className="text-base font-semibold text-slate-900 mb-5">Competitor Threat Assessment</h3>
          <div className="space-y-3">
            {demoDebrief.scoreboard
              .sort((a, b) => b.threatScore - a.threatScore)
              .map((entry, i) => {
                const team = teams.find(t => t.id === entry.teamId);
                if (!team) return null;
                return (
                  <div
                    key={entry.teamId}
                    className="flex items-start gap-4 p-4 rounded-xl border border-slate-100 hover:border-slate-200 transition-colors cursor-pointer"
                    onClick={() => navigate(`/team/${team.id}`)}
                  >
                    <TeamAvatar name={team.name} color={team.color} size="md" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-slate-900">{team.name}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: team.color + '15', color: team.color }}>
                          #{i + 1} threat
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">{entry.keyAction}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-lg font-bold text-slate-900">{entry.threatScore}</div>
                      <div className="flex items-center gap-1 justify-end text-xs">
                        {trendIcon[entry.trend]}
                        <span className="text-slate-400">{trendLabel[entry.trend]}</span>
                      </div>
                      <div className="mt-1 h-1.5 w-20 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${entry.threatScore}%`, backgroundColor: team.color }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </motion.div>

        {/* Sensitivity analysis */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl border border-slate-200 p-7"
        >
          <h3 className="text-base font-semibold text-slate-900 mb-2 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-slate-400" />
            Sensitivity Analysis
          </h3>
          <p className="text-sm text-slate-500 mb-5">
            How much would your share gain change if key assumptions were different?
          </p>
          <SensitivityTornado factors={demoDebrief.riskFactors} height={350} />
        </motion.div>

        {/* Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-white rounded-xl border border-slate-200 p-7"
        >
          <h3 className="text-base font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-500" />
            Strategic Recommendations
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {demoDebrief.recommendations.map((rec, i) => (
              <div key={i} className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                <div className="text-xs font-semibold text-indigo-600 mb-2">Recommendation {i + 1}</div>
                <p className="text-sm text-slate-700">{rec}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
