import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Search, CheckCircle, ChevronRight } from 'lucide-react';
import { useSimulatedProgress } from '@/hooks/useSimulatedProgress';
import { TeamAvatar } from '@/components/teams/TeamAvatar';
import { PersonalityRadar } from '@/components/charts/PersonalityRadar';

const SUGGESTIONS = [
  { name: 'Merck & Co.', ticker: 'MRK', color: '#009A44' },
  { name: 'Eli Lilly', ticker: 'LLY', color: '#D52B1E' },
  { name: 'Bristol Myers Squibb', ticker: 'BMY', color: '#003A79' },
  { name: 'Johnson & Johnson', ticker: 'JNJ', color: '#CC0000' },
  { name: 'AstraZeneca', ticker: 'AZN', color: '#003865' },
];

const RESEARCH_STEPS = [
  { label: 'Fetching SEC 10-K filings...', duration: 900 },
  { label: 'Processing earnings call transcripts...', duration: 1100 },
  { label: 'Mapping patent portfolio...', duration: 800 },
  { label: 'Analyzing pricing history...', duration: 1000 },
  { label: 'Profiling leadership team...', duration: 700 },
  { label: 'Extracting strategic priorities...', duration: 900 },
  { label: 'Building personality model...', duration: 1200 },
  { label: 'Calibrating behavioral fingerprint...', duration: 600 },
];

const MOCK_RESULT = {
  name: 'Eli Lilly',
  ticker: 'LLY',
  color: '#D52B1E',
  tagline: 'The GLP-1 Titan',
  readiness: 73,
  personality: {
    reactionSpeed: 70,
    priceAggression: 60,
    expansionAppetite: 85,
    buildVsBuy: 55,
    innovationVsExecution: 78,
    riskTolerance: 72,
  },
  highlights: [
    'Mounjaro and Zepbound dominate the GLP-1 market with combined $18B revenue',
    'Aggressive DTC advertising spend — $2.1B in 2024',
    'Rapid pipeline expansion into new indications (NASH, heart failure)',
    'Premium pricing strategy with selective rebating',
  ],
};

type Phase = 'search' | 'researching' | 'result';

function ResearchProgress({ onDone }: { onDone: () => void }) {
  const [currentStep, setCurrentStep] = useState(0);
  const totalDuration = RESEARCH_STEPS.reduce((sum, s) => sum + s.duration, 0);
  const { progress } = useSimulatedProgress(totalDuration);

  // Advance steps based on progress
  const elapsed = (progress / 100) * totalDuration;
  let acc = 0;
  let visibleStep = 0;
  for (let i = 0; i < RESEARCH_STEPS.length; i++) {
    acc += RESEARCH_STEPS[i].duration;
    if (elapsed >= acc) visibleStep = i + 1;
    else { visibleStep = i; break; }
  }

  if (progress >= 100 && currentStep !== RESEARCH_STEPS.length) {
    setCurrentStep(RESEARCH_STEPS.length);
    setTimeout(onDone, 600);
  }

  return (
    <div className="max-w-md mx-auto py-12">
      <div className="text-center mb-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
          className="w-14 h-14 rounded-full border-4 border-indigo-100 border-t-indigo-600 mx-auto mb-4"
        />
        <h3 className="text-lg font-semibold text-slate-900">Researching Eli Lilly</h3>
        <p className="text-sm text-slate-500 mt-1">Building your AI competitor team...</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 mb-5">
        <div className="flex justify-between text-xs text-slate-500 mb-2">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden mb-5">
          <motion.div
            className="h-full bg-indigo-600 rounded-full"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        <div className="space-y-2.5">
          {RESEARCH_STEPS.map((step, i) => {
            const done = i < visibleStep;
            const active = i === visibleStep;
            return (
              <div key={i} className={`flex items-center gap-3 transition-opacity ${i > visibleStep + 1 ? 'opacity-30' : ''}`}>
                <div className="shrink-0">
                  {done ? (
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                  ) : active ? (
                    <motion.div
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ repeat: Infinity, duration: 1 }}
                      className="w-4 h-4 rounded-full border-2 border-indigo-500"
                    />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-slate-200" />
                  )}
                </div>
                <span className={`text-xs ${done ? 'text-slate-400' : active ? 'text-slate-900 font-medium' : 'text-slate-300'}`}>
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ResearchResult({ onAdd }: { onAdd: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto py-8"
    >
      <div className="flex items-center gap-2 text-emerald-600 mb-6">
        <CheckCircle className="w-5 h-5" />
        <span className="text-sm font-semibold">Research complete — AI team ready</span>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden mb-5">
        <div className="h-1.5 w-full" style={{ backgroundColor: MOCK_RESULT.color }} />
        <div className="p-6">
          <div className="flex items-start gap-5">
            <TeamAvatar name={MOCK_RESULT.name} color={MOCK_RESULT.color} size="lg" />
            <div className="flex-1">
              <h3 className="text-lg font-bold text-slate-900">{MOCK_RESULT.name}</h3>
              <p className="text-xs text-slate-400">{MOCK_RESULT.ticker} · {MOCK_RESULT.readiness}% calibrated</p>
              <p className="text-sm text-slate-600 mt-1 italic">{MOCK_RESULT.tagline}</p>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {MOCK_RESULT.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: MOCK_RESULT.color }} />
                    <p className="text-xs text-slate-600">{h}</p>
                  </div>
                ))}
              </div>
            </div>
            <PersonalityRadar
              personality={MOCK_RESULT.personality}
              color={MOCK_RESULT.color}
              size={160}
              showLabels={false}
            />
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onAdd}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold text-sm"
          style={{ backgroundColor: MOCK_RESULT.color }}
        >
          Add {MOCK_RESULT.name} to arena
          <ChevronRight className="w-4 h-4" />
        </motion.button>
      </div>
    </motion.div>
  );
}

export default function AddCompetitor() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>('search');
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filtered = SUGGESTIONS.filter(s =>
    s.name.toLowerCase().includes(query.toLowerCase()) ||
    s.ticker.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200 px-8 py-4">
        <button
          onClick={() => navigate('/war-room')}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to War Room
        </button>
      </div>

      <div className="p-8">
        <AnimatePresence mode="wait">
          {phase === 'search' && (
            <motion.div
              key="search"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="max-w-lg mx-auto pt-12"
            >
              <h1 className="text-2xl font-bold text-slate-900 text-center mb-2">Add a competitor team</h1>
              <p className="text-slate-500 text-sm text-center mb-8">
                Search for a pharma company. Our AI will study them and build a competitive personality profile.
              </p>

              <div className="relative">
                <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-transparent transition-all">
                  <Search className="w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search by company name or ticker..."
                    className="flex-1 text-sm text-slate-900 placeholder:text-slate-400 outline-none"
                    value={query}
                    onChange={e => { setQuery(e.target.value); setShowSuggestions(true); }}
                    onFocus={() => setShowSuggestions(true)}
                    autoFocus
                  />
                </div>

                <AnimatePresence>
                  {showSuggestions && filtered.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden z-10"
                    >
                      {filtered.map(s => (
                        <button
                          key={s.ticker}
                          onClick={() => { setQuery(s.name); setShowSuggestions(false); setPhase('researching'); }}
                          className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors text-left"
                        >
                          <TeamAvatar name={s.name} color={s.color} size="sm" />
                          <div>
                            <div className="text-sm font-medium text-slate-900">{s.name}</div>
                            <div className="text-xs text-slate-400">{s.ticker}</div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-300 ml-auto" />
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {phase === 'researching' && (
            <motion.div
              key="researching"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ResearchProgress onDone={() => setPhase('result')} />
            </motion.div>
          )}

          {phase === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ResearchResult onAdd={() => navigate('/war-room')} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
