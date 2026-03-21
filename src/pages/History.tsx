import { useNavigate } from 'react-router';
import { motion } from 'framer-motion';
import { Clock, CheckCircle, BarChart3, Play, ChevronRight } from 'lucide-react';
import { TeamAvatar } from '@/components/teams/TeamAvatar';
import { useWarGameStore } from '@/stores/useWarGameStore';

const pastGames = [
  {
    id: 'demo-001',
    title: 'GLP-1 Market Entry — 25% Price Discount',
    type: 'Product Launch',
    status: 'completed' as const,
    date: 'Mar 19, 2026',
    outcome: '+9pp market share over 3 rounds',
    teamIds: ['pfizer', 'novartis', 'roche', 'abbvie'],
  },
  {
    id: 'past-002',
    title: 'Immunology Price War Defense',
    type: 'Pricing Move',
    status: 'completed' as const,
    date: 'Mar 15, 2026',
    outcome: 'Held 22% share with 4% margin cost',
    teamIds: ['abbvie', 'pfizer'],
  },
  {
    id: 'past-003',
    title: 'Oncology Acquisition Reaction',
    type: 'Acquisition',
    status: 'completed' as const,
    date: 'Mar 10, 2026',
    outcome: 'Roche/Novartis both accelerated pipeline disclosure',
    teamIds: ['roche', 'novartis', 'pfizer'],
  },
];

const typeColors: Record<string, string> = {
  'Product Launch': 'bg-blue-50 text-blue-700',
  'Pricing Move': 'bg-amber-50 text-amber-700',
  'Acquisition': 'bg-purple-50 text-purple-700',
  'Market Shock': 'bg-red-50 text-red-700',
};

export default function History() {
  const navigate = useNavigate();
  const { teams } = useWarGameStore();

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Past War Games</h1>
            <p className="text-sm text-slate-500 mt-0.5">Review, re-run, or compare previous exercises.</p>
          </div>
          <button
            onClick={() => navigate('/scenario/new')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white"
            style={{ backgroundColor: '#6366F1' }}
          >
            New War Game
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-8 max-w-4xl">
        <div className="space-y-4">
          {pastGames.map((game, i) => {
            const gameTeams = game.teamIds.map(id => teams.find(t => t.id === id)).filter(Boolean);
            return (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-sm transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-semibold text-slate-900 mb-1">{game.title}</h3>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${typeColors[game.type] || 'bg-slate-100 text-slate-600'}`}>
                            {game.type}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-slate-400">
                            <Clock className="w-3 h-3" />
                            {game.date}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <button
                          onClick={() => navigate(`/wargame/${game.id}`)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 border border-slate-200 hover:bg-slate-50 transition-colors"
                        >
                          <Play className="w-3 h-3" />
                          Re-open
                        </button>
                        <button
                          onClick={() => navigate(`/debrief/${game.id}`)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-indigo-600 border border-indigo-200 hover:bg-indigo-50 transition-colors"
                        >
                          <BarChart3 className="w-3 h-3" />
                          Debrief
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 mt-2">{game.outcome}</p>

                    <div className="flex items-center gap-1.5 mt-3">
                      {gameTeams.map(team => team && (
                        <TeamAvatar key={team.id} name={team.name} color={team.color} size="sm" />
                      ))}
                      <span className="text-xs text-slate-400 ml-1">{gameTeams.length} teams</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
