import { useNavigate } from 'react-router';
import { motion } from 'framer-motion';
import { Swords, Plus, Activity, ChevronRight } from 'lucide-react';
import { useWarGameStore } from '@/stores/useWarGameStore';
import { TeamCard } from '@/components/teams/TeamCard';

const signals = [
  {
    id: 1,
    team: 'Pfizer',
    color: '#0093D0',
    message: 'Earnings call transcript processed — Q4 oncology guidance updated',
    time: '2h ago',
    change: '+4% confidence',
  },
  {
    id: 2,
    team: 'Novartis',
    color: '#0460A9',
    message: 'Radioligand therapy pricing data extracted from FDA label update',
    time: '5h ago',
    change: 'New signal',
  },
  {
    id: 3,
    team: 'AbbVie',
    color: '#071D49',
    message: 'Patent filing detected for Skyrizi extended indication',
    time: '1d ago',
    change: 'New signal',
  },
  {
    id: 4,
    team: 'Roche',
    color: '#003E7E',
    message: 'Investor day presentation analyzed — diagnostics expansion confirmed',
    time: '2d ago',
    change: '+7% confidence',
  },
];

export default function WarRoom() {
  const navigate = useNavigate();
  const { teams } = useWarGameStore();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">War Room</h1>
            <p className="text-slate-500 text-sm mt-0.5">
              Your AI competitor teams — always learning, always ready.
            </p>
          </div>
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/competitors/add')}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Competitor
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/scenario/new')}
              className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold text-white shadow-sm transition-colors"
              style={{ backgroundColor: '#6366F1' }}
            >
              <Swords className="w-4 h-4" />
              New War Game
            </motion.button>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Main content */}
        <div className="flex-1 p-8">
          <div className="flex items-center gap-2 mb-5">
            <Activity className="w-4 h-4 text-slate-400" />
            <span className="text-sm font-medium text-slate-600">
              {teams.length} AI competitor teams
            </span>
          </div>

          <div className="grid grid-cols-2 gap-5 xl:grid-cols-4">
            {teams.map((team, i) => (
              <motion.div
                key={team.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <TeamCard team={team} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Intelligence sidebar */}
        <div className="w-80 border-l border-slate-200 bg-white p-6 min-h-screen">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-900">Intelligence Feed</h2>
            <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
              Live
            </span>
          </div>
          <div className="space-y-4">
            {signals.map((signal) => (
              <motion.div
                key={signal.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: signal.id * 0.15 }}
                className="group cursor-pointer"
              >
                <div className="flex items-start gap-2.5">
                  <div
                    className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                    style={{ backgroundColor: signal.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <span
                        className="text-xs font-semibold"
                        style={{ color: signal.color }}
                      >
                        {signal.team}
                      </span>
                      <span className="text-xs text-slate-400 shrink-0">{signal.time}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{signal.message}</p>
                    <span className="text-xs text-emerald-600 font-medium mt-1 block">
                      {signal.change}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <button className="mt-6 w-full flex items-center justify-center gap-1.5 text-xs font-medium text-indigo-600 hover:text-indigo-700 py-2 rounded-lg hover:bg-indigo-50 transition-colors">
            View all signals
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
