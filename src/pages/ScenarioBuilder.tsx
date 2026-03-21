import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import {
  DollarSign,
  Rocket,
  Building2,
  Zap,
  ShieldAlert,
  Pencil,
  ChevronRight,
  ChevronLeft,
  Swords,
  Check,
} from 'lucide-react';
import { useWarGameStore } from '@/stores/useWarGameStore';
import { scenarioTypes } from '@/data/scenarios';
import { TeamCard } from '@/components/teams/TeamCard';
import type { ScenarioType } from '@/types';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  DollarSign,
  Rocket,
  Building2,
  Zap,
  ShieldAlert,
  Pencil,
};

const STEPS = ['Choose type', 'Describe your move', 'Select teams', 'Review & launch'];

const TIME_HORIZONS = [3, 6, 12, 24];
const FOCUS_METRICS = ['Market Share', 'Revenue Impact', 'Margin Change', 'Patient Volume', 'Pipeline Value'];

export default function ScenarioBuilder() {
  const navigate = useNavigate();
  const {
    scenarioType, setScenarioType,
    moveDescription, setMoveDescription,
    selectedTeamIds, toggleTeam, selectAllTeams,
    timeHorizonMonths, setTimeHorizon,
    teams, launchSimulation,
  } = useWarGameStore();

  const [step, setStep] = useState(0);
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>(['Market Share', 'Revenue Impact', 'Margin Change']);
  const [launching, setLaunching] = useState(false);

  const canAdvance = () => {
    if (step === 0) return !!scenarioType;
    if (step === 1) return moveDescription.trim().length > 10;
    if (step === 2) return selectedTeamIds.length >= 1;
    return true;
  };

  const handleLaunch = () => {
    setLaunching(true);
    launchSimulation();
    setTimeout(() => navigate('/wargame/demo-001'), 1200);
  };

  const exampleText = scenarioTypes.find(s => s.type === scenarioType)?.example || '';

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-8 py-5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900">New War Game</h1>
            <p className="text-sm text-slate-500 mt-0.5">Set up your scenario and launch the simulation</p>
          </div>
          {/* Step indicator */}
          <div className="flex items-center gap-2">
            {STEPS.map((label, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  i === step
                    ? 'bg-indigo-100 text-indigo-700'
                    : i < step
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-slate-100 text-slate-400'
                }`}>
                  {i < step ? <Check className="w-3 h-3" /> : <span>{i + 1}</span>}
                  <span className="hidden lg:inline">{label}</span>
                </div>
                {i < STEPS.length - 1 && <ChevronRight className="w-3 h-3 text-slate-300" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-8">
        <AnimatePresence mode="wait">
          {/* Step 0: Choose type */}
          {step === 0 && (
            <motion.div
              key="step0"
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <h2 className="text-lg font-semibold text-slate-900 mb-1">What are we testing today?</h2>
              <p className="text-sm text-slate-500 mb-6">Choose the type of strategic move you want to war-game.</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {scenarioTypes.map((scenario) => {
                  const Icon = iconMap[scenario.icon];
                  const isSelected = scenarioType === scenario.type;
                  return (
                    <motion.button
                      key={scenario.type}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setScenarioType(scenario.type as ScenarioType)}
                      className={`p-5 rounded-xl border-2 text-left transition-all ${
                        isSelected
                          ? 'border-indigo-500 bg-indigo-50 shadow-md'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
                      }`}
                    >
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${
                        isSelected ? 'bg-indigo-600' : 'bg-slate-100'
                      }`}>
                        <Icon className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-slate-500'}`} />
                      </div>
                      <div className={`font-semibold text-sm mb-1 ${isSelected ? 'text-indigo-700' : 'text-slate-800'}`}>
                        {scenario.label}
                      </div>
                      <div className="text-xs text-slate-500">{scenario.description}</div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Step 1: Describe move */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <h2 className="text-lg font-semibold text-slate-900 mb-1">Describe your move</h2>
              <p className="text-sm text-slate-500 mb-6">
                Tell the room what your company is about to do. The more detail you give, the more realistic the role-play.
              </p>
              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Your strategic move
                </label>
                <textarea
                  className="w-full border border-slate-200 rounded-lg p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                  rows={6}
                  placeholder={exampleText || 'Describe the strategic move you want to simulate...'}
                  value={moveDescription}
                  onChange={(e) => setMoveDescription(e.target.value)}
                />
                {!moveDescription && exampleText && (
                  <button
                    onClick={() => setMoveDescription(exampleText)}
                    className="mt-2 text-xs text-indigo-600 hover:text-indigo-700 font-medium"
                  >
                    Use example →
                  </button>
                )}
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-slate-400">{moveDescription.length} characters</span>
                  <div className="flex items-center gap-1.5">
                    <div className={`h-1.5 w-16 rounded-full ${moveDescription.length > 50 ? 'bg-emerald-400' : 'bg-slate-200'}`} />
                    <div className={`h-1.5 w-16 rounded-full ${moveDescription.length > 150 ? 'bg-emerald-400' : 'bg-slate-200'}`} />
                    <div className={`h-1.5 w-16 rounded-full ${moveDescription.length > 300 ? 'bg-emerald-400' : 'bg-slate-200'}`} />
                    <span className="text-xs text-slate-400 ml-1">
                      {moveDescription.length > 300 ? 'Detailed — great realism' : moveDescription.length > 150 ? 'Good' : moveDescription.length > 50 ? 'Basic' : 'Add more detail'}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 2: Pick teams */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <div className="flex items-center justify-between mb-1">
                <h2 className="text-lg font-semibold text-slate-900">Which teams are in the room?</h2>
                <button
                  onClick={selectAllTeams}
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-700"
                >
                  Select all
                </button>
              </div>
              <p className="text-sm text-slate-500 mb-6">
                Select the AI competitor teams to include in this exercise. 3–4 teams recommended.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {teams.map((team) => (
                  <TeamCard
                    key={team.id}
                    team={team}
                    selectable
                    selected={selectedTeamIds.includes(team.id)}
                    onSelect={toggleTeam}
                    compact
                  />
                ))}
              </div>
              {selectedTeamIds.length > 0 && (
                <p className="mt-4 text-sm text-slate-500">
                  {selectedTeamIds.length} team{selectedTeamIds.length !== 1 ? 's' : ''} selected
                </p>
              )}
            </motion.div>
          )}

          {/* Step 3: Review & launch */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <h2 className="text-lg font-semibold text-slate-900 mb-1">Review & launch</h2>
              <p className="text-sm text-slate-500 mb-6">Confirm your war game setup before launching the simulation.</p>

              <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5 mb-6">
                {/* Scenario type */}
                <div className="flex items-start gap-4 pb-5 border-b border-slate-100">
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center shrink-0">
                    <Swords className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-0.5">Scenario type</div>
                    <div className="text-sm font-semibold text-slate-800">
                      {scenarioTypes.find(s => s.type === scenarioType)?.label}
                    </div>
                  </div>
                </div>

                {/* Move */}
                <div className="pb-5 border-b border-slate-100">
                  <div className="text-xs text-slate-400 mb-1">Your strategic move</div>
                  <p className="text-sm text-slate-700 leading-relaxed">{moveDescription}</p>
                </div>

                {/* Teams */}
                <div className="pb-5 border-b border-slate-100">
                  <div className="text-xs text-slate-400 mb-2">Teams in the room</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedTeamIds.map(id => {
                      const team = teams.find(t => t.id === id);
                      if (!team) return null;
                      return (
                        <span
                          key={id}
                          className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-white"
                          style={{ backgroundColor: team.color }}
                        >
                          {team.name}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Settings */}
                <div>
                  <div className="text-xs text-slate-400 mb-3">Exercise settings</div>
                  <div className="flex flex-wrap gap-6">
                    <div>
                      <div className="text-xs text-slate-400 mb-1.5">Time horizon</div>
                      <div className="flex gap-2">
                        {TIME_HORIZONS.map(m => (
                          <button
                            key={m}
                            onClick={() => setTimeHorizon(m)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                              timeHorizonMonths === m
                                ? 'bg-indigo-100 text-indigo-700 border border-indigo-300'
                                : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                            }`}
                          >
                            {m}mo
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 mb-1.5">Measure</div>
                      <div className="flex flex-wrap gap-2">
                        {FOCUS_METRICS.map(m => (
                          <button
                            key={m}
                            onClick={() => setSelectedMetrics(prev =>
                              prev.includes(m) ? prev.filter(x => x !== m) : [...prev, m]
                            )}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                              selectedMetrics.includes(m)
                                ? 'bg-indigo-100 text-indigo-700 border border-indigo-300'
                                : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                            }`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 mb-6 text-sm text-slate-600">
                <strong className="text-slate-800">Summary: </strong>
                {scenarioTypes.find(s => s.type === scenarioType)?.label} scenario ·{' '}
                {selectedTeamIds.length} AI teams · {timeHorizonMonths} month horizon · 3 rounds ·{' '}
                <span className="text-slate-400">~2 min</span>
              </div>

              {/* Launch button */}
              <motion.button
                whileHover={!launching ? { scale: 1.02 } : undefined}
                whileTap={!launching ? { scale: 0.98 } : undefined}
                onClick={handleLaunch}
                disabled={launching}
                className="w-full py-4 rounded-xl text-white font-bold text-base shadow-lg transition-all flex items-center justify-center gap-3 relative overflow-hidden"
                style={{ backgroundColor: launching ? '#818CF8' : '#6366F1' }}
              >
                {launching ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Launching war game...
                  </>
                ) : (
                  <>
                    <Swords className="w-5 h-5" />
                    Start the War Game
                  </>
                )}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <button
            onClick={() => step > 0 ? setStep(s => s - 1) : navigate('/war-room')}
            className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            {step === 0 ? 'Back to War Room' : 'Back'}
          </button>
          {step < STEPS.length - 1 && (
            <motion.button
              whileHover={canAdvance() ? { scale: 1.02 } : undefined}
              onClick={() => canAdvance() && setStep(s => s + 1)}
              disabled={!canAdvance()}
              className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                canAdvance()
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              Continue
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
}
