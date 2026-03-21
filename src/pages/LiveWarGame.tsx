import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, BarChart3, ChevronRight } from 'lucide-react';
import { useWarGameStore } from '@/stores/useWarGameStore';
import { demoRounds, initialMarket } from '@/data/wargame-results';
import { MarketShareArea } from '@/components/charts/MarketShareArea';
import { RoundCard } from '@/components/wargame/RoundCard';
import type { MarketState } from '@/types';
import { RESPONSE_STAGGER_MS, ROUND_DELAY_MS } from '@/lib/constants';

const SCENARIO_ID = 'demo-001';

export default function LiveWarGame() {
  const navigate = useNavigate();
  const { teams, activeScenario, simulationStatus, completeSimulation, launchSimulation } = useWarGameStore();

  // Auto-launch if landing directly
  useEffect(() => {
    if (simulationStatus === 'idle') {
      launchSimulation();
    }
  }, []);

  // Which round cards are visible (by [roundIdx, responseIdx])
  const [visibleCards, setVisibleCards] = useState<Set<string>>(new Set());
  const [completedRounds, setCompletedRounds] = useState<number[]>([]);
  const [activeRound, setActiveRound] = useState(0);
  const [marketStates, setMarketStates] = useState<MarketState[]>([initialMarket]);
  const [done, setDone] = useState(false);

  const teamMap = Object.fromEntries(teams.map(t => [t.id, t]));

  useEffect(() => {
    let cancelled = false;

    const delay = (ms: number) => new Promise<void>(r => setTimeout(r, ms));

    async function runSimulation() {
      await delay(1200); // startup pause

      for (let rIdx = 0; rIdx < demoRounds.length; rIdx++) {
        if (cancelled) return;
        setActiveRound(rIdx);

        const round = demoRounds[rIdx];
        const responses = round.responses.filter(r =>
          !activeScenario?.selectedTeamIds.length ||
          activeScenario.selectedTeamIds.includes(r.teamId)
        );

        for (let respIdx = 0; respIdx < responses.length; respIdx++) {
          if (cancelled) return;
          await delay(RESPONSE_STAGGER_MS);
          const key = `${rIdx}-${responses[respIdx].teamId}`;
          setVisibleCards(prev => new Set([...prev, key]));
          // Wait for streaming to roughly finish
          await delay(responses[respIdx].summary.length * 16 + 400);
        }

        // Update market chart
        setMarketStates(prev => [...prev, round.marketState]);
        setCompletedRounds(prev => [...prev, rIdx]);

        if (rIdx < demoRounds.length - 1) {
          await delay(ROUND_DELAY_MS);
        }
      }

      if (!cancelled) {
        await delay(800);
        setDone(true);
        completeSimulation();
      }
    }

    runSimulation();
    return () => { cancelled = true; };
  }, []);

  const roundLabels = ['Round 1', 'Round 2', 'Round 3'];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
        <div>
          <h1 className="font-bold text-slate-900 text-base">GLP-1 Market Entry — 25% Price Discount</h1>
          <div className="flex items-center gap-3 mt-0.5">
            <div className="flex items-center gap-1.5">
              <motion.div
                className="w-2 h-2 rounded-full bg-emerald-500"
                animate={{ opacity: done ? 1 : [1, 0.3, 1] }}
                transition={{ repeat: done ? 0 : Infinity, duration: 1.2 }}
              />
              <span className="text-xs text-slate-500">
                {done ? 'Simulation complete' : `Round ${activeRound + 1} of ${demoRounds.length} · Running`}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {roundLabels.map((label, i) => (
                <div key={i} className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${
                  completedRounds.includes(i) ? 'bg-emerald-100 text-emerald-700' :
                  i === activeRound ? 'bg-indigo-100 text-indigo-700' :
                  'bg-slate-100 text-slate-400'
                }`}>
                  {completedRounds.includes(i) && <CheckCircle className="w-3 h-3" />}
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
        {done && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => navigate(`/debrief/${SCENARIO_ID}`)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white shadow-sm"
            style={{ backgroundColor: '#6366F1' }}
          >
            <BarChart3 className="w-4 h-4" />
            View Executive Debrief
            <ChevronRight className="w-4 h-4" />
          </motion.button>
        )}
      </div>

      <div className="flex h-[calc(100vh-73px)]">
        {/* Responses panel */}
        <div className="flex-1 overflow-y-auto p-6">
          {demoRounds.map((round, rIdx) => {
            const responses = round.responses.filter(r =>
              !activeScenario?.selectedTeamIds.length ||
              activeScenario.selectedTeamIds.includes(r.teamId)
            );
            const isActive = rIdx <= activeRound;
            if (!isActive && completedRounds.length === 0 && rIdx > 0) return null;

            return (
              <AnimatePresence key={rIdx}>
                {(rIdx <= activeRound || completedRounds.includes(rIdx - 1)) && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mb-8"
                  >
                    {/* Round header */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold ${
                        completedRounds.includes(rIdx) ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-100 text-indigo-700'
                      }`}>
                        {completedRounds.includes(rIdx) && <CheckCircle className="w-3.5 h-3.5" />}
                        Round {rIdx + 1}
                      </div>
                      <div className="h-px flex-1 bg-slate-200" />
                      {rIdx === activeRound && !completedRounds.includes(rIdx) && (
                        <motion.span
                          animate={{ opacity: [1, 0.4, 1] }}
                          transition={{ repeat: Infinity, duration: 1.2 }}
                          className="text-xs text-slate-400"
                        >
                          Deliberating...
                        </motion.span>
                      )}
                    </div>

                    {/* Response cards */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {responses.map((response) => {
                        const team = teamMap[response.teamId];
                        if (!team) return null;
                        const key = `${rIdx}-${response.teamId}`;
                        return (
                          <RoundCard
                            key={key}
                            response={response}
                            teamName={team.name}
                            teamColor={team.color}
                            teamTicker={team.ticker}
                            roundNum={rIdx + 1}
                            scenarioId={SCENARIO_ID}
                            visible={visibleCards.has(key)}
                            streamSummary={rIdx === activeRound}
                          />
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            );
          })}

          {/* Loading indicator for first round */}
          {visibleCards.size === 0 && (
            <div className="flex flex-col items-center justify-center py-20">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                className="w-8 h-8 border-2 border-indigo-200 border-t-indigo-600 rounded-full mb-4"
              />
              <p className="text-sm text-slate-500">AI teams are deliberating...</p>
            </div>
          )}
        </div>

        {/* Market chart sidebar */}
        <div className="w-80 border-l border-slate-200 bg-white p-5 overflow-y-auto">
          <h3 className="text-sm font-semibold text-slate-900 mb-1">Market Share</h3>
          <p className="text-xs text-slate-400 mb-4">Updates after each round</p>
          <MarketShareArea states={marketStates} height={280} />

          <div className="mt-5 space-y-2">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Key Stats</h4>
            {marketStates[marketStates.length - 1].shares.map((s) => (
              <div key={s.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: s.color }} />
                  <span className="text-xs text-slate-600">{s.name}</span>
                </div>
                <span className="text-xs font-semibold text-slate-800">{s.share}%</span>
              </div>
            ))}
          </div>

          {done && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 p-3 bg-indigo-50 rounded-lg border border-indigo-100"
            >
              <p className="text-xs font-semibold text-indigo-700 mb-1">Simulation complete</p>
              <p className="text-xs text-indigo-600">
                You gained 9pp market share over 3 rounds. View the debrief for full analysis.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
