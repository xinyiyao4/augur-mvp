import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import React from 'react';
import {
  ArrowLeft, Search, BarChart2, Lightbulb, Gavel,
  ChevronRight, SkipForward, CheckCircle,
} from 'lucide-react';
import { useWarGameStore } from '@/stores/useWarGameStore';
import { demoRounds } from '@/data/wargame-results';
import { TeamAvatar } from '@/components/teams/TeamAvatar';
import { useStreamingText } from '@/hooks/useStreamingText';
import type { DeliberationStep } from '@/types';

const phaseConfig: Record<DeliberationStep['phase'], {
  icon: React.ElementType;
  label: string;
  tagline: string;
  accent: string;
}> = {
  situation: { icon: Search, label: "Here's what happened", tagline: 'Intelligence gathering', accent: '#3B82F6' },
  options: { icon: Lightbulb, label: 'Here are our options', tagline: 'Strategic analysis', accent: '#F59E0B' },
  decision: { icon: Gavel, label: "Here's what we decided and why", tagline: 'Decision & rationale', accent: '#8B5CF6' },
  expectation: { icon: BarChart2, label: "Here's what we expect", tagline: 'Impact projection', accent: '#10B981' },
};

function StepContent({ text }: { text: string }) {
  const { displayed, isComplete, skip } = useStreamingText(text, 12);

  // Render markdown-lite: bold
  const renderContent = (t: string) => {
    const parts = t.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-semibold text-slate-900">{part.slice(2, -2)}</strong>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <div>
      <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
        {renderContent(displayed)}
        {!isComplete && (
          <span className="inline-block w-0.5 h-4 bg-slate-400 ml-0.5 align-middle animate-pulse" />
        )}
      </p>
      {!isComplete && (
        <button
          onClick={skip}
          className="mt-3 flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-600 transition-colors"
        >
          <SkipForward className="w-3.5 h-3.5" />
          Skip to end
        </button>
      )}
    </div>
  );
}

export default function TeamDeliberation() {
  const { id, teamId, roundNum } = useParams<{ id: string; teamId: string; roundNum: string }>();
  const navigate = useNavigate();
  const { teams } = useWarGameStore();

  const roundIdx = Number(roundNum) - 1;
  const round = demoRounds[roundIdx];
  const team = teams.find(t => t.id === teamId);
  const response = round?.responses.find(r => r.teamId === teamId);

  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const steps = response?.deliberation ?? [];

  // Auto-advance through steps
  useEffect(() => {
    if (activeStep >= steps.length) return;

    const delay = Math.min(steps[activeStep].content.length * 12 + 2000, 12000);
    const timer = setTimeout(() => {
      setCompletedSteps(prev => [...prev, activeStep]);
      if (activeStep < steps.length - 1) {
        setActiveStep(s => s + 1);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [activeStep, steps]);

  const skipAll = () => {
    setCompletedSteps(steps.map((_, i) => i));
    setActiveStep(steps.length - 1);
  };

  if (!team || !response) {
    return (
      <div className="p-8">
        <p className="text-slate-500">Deliberation not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(`/wargame/${id}`)}
              className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to war game
            </button>
            <ChevronRight className="w-4 h-4 text-slate-300" />
            <div className="flex items-center gap-2">
              <TeamAvatar name={team.name} color={team.color} size="sm" />
              <span className="text-sm font-semibold text-slate-900">
                {team.name} · Round {roundNum} Deliberation
              </span>
            </div>
          </div>
          <button
            onClick={skipAll}
            className="flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-slate-600 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <SkipForward className="w-3.5 h-3.5" />
            Skip all
          </button>
        </div>
      </div>

      <div className="flex h-[calc(100vh-65px)]">
        {/* Main deliberation area */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-2xl mx-auto">
            {/* Context banner */}
            <div className="bg-slate-100 rounded-xl p-4 mb-8 border border-slate-200">
              <p className="text-xs text-slate-500 mb-1">Scenario context</p>
              <p className="text-sm text-slate-700 font-medium">
                Launch oral GLP-1 at 25% discount — {team.name}'s internal response session
              </p>
            </div>

            {/* Step-by-step deliberation */}
            <div className="space-y-6">
              {steps.map((step, i) => {
                const config = phaseConfig[step.phase];
                const Icon = config.icon;
                const isActive = i === activeStep;
                const isCompleted = completedSteps.includes(i);
                const isLocked = i > activeStep && !isCompleted;

                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: isLocked ? 0.35 : 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="relative"
                  >
                    {/* Connector line */}
                    {i < steps.length - 1 && (
                      <div
                        className="absolute left-5 top-10 w-0.5 h-full -z-0"
                        style={{ backgroundColor: isCompleted ? config.accent + '40' : '#E2E8F0' }}
                      />
                    )}

                    <div className={`bg-white rounded-xl border overflow-hidden relative z-10 transition-shadow ${
                      isActive ? 'shadow-md' : 'shadow-sm'
                    }`}
                    style={{ borderColor: isActive ? config.accent + '60' : '#E2E8F0' }}
                    >
                      {isActive && (
                        <div className="h-0.5 w-full" style={{ backgroundColor: config.accent }} />
                      )}

                      {/* Step header */}
                      <div
                        className="px-5 py-4 flex items-center gap-3 cursor-pointer"
                        onClick={() => !isLocked && setActiveStep(i)}
                      >
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                          style={{ backgroundColor: config.accent + '15' }}
                        >
                          {isCompleted ? (
                            <CheckCircle className="w-5 h-5" style={{ color: config.accent }} />
                          ) : (
                            <Icon className="w-5 h-5" style={{ color: config.accent }} />
                          )}
                        </div>
                        <div>
                          <div className="text-xs font-medium text-slate-400">{config.tagline}</div>
                          <div className="text-sm font-semibold text-slate-900">{config.label}</div>
                        </div>
                        {isActive && (
                          <motion.div
                            animate={{ opacity: [1, 0.3, 1] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                            className="ml-auto text-xs font-medium px-2 py-1 rounded-full"
                            style={{ backgroundColor: config.accent + '15', color: config.accent }}
                          >
                            Deliberating...
                          </motion.div>
                        )}
                      </div>

                      {/* Content */}
                      <AnimatePresence>
                        {(isActive || isCompleted) && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 pb-5 pt-0 border-t border-slate-100">
                              {isActive ? (
                                <div className="pt-4">
                                  <StepContent text={step.content} />
                                </div>
                              ) : (
                                <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line pt-4">
                                  {step.content.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
                                    part.startsWith('**') && part.endsWith('**')
                                      ? <strong key={j} className="font-semibold text-slate-800">{part.slice(2, -2)}</strong>
                                      : <span key={j}>{part}</span>
                                  )}
                                </p>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar: final response */}
        <div className="w-80 border-l border-slate-200 bg-white p-6 overflow-y-auto">
          <div className="mb-4">
            <TeamAvatar name={team.name} color={team.color} size="lg" />
            <h3 className="text-base font-semibold text-slate-900 mt-3">{team.name}</h3>
            <p className="text-xs text-slate-500">{team.tagline}</p>
          </div>

          <div className="h-px bg-slate-100 mb-4" />

          <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
            Final Response
          </h4>
          <p className="text-sm text-slate-700 leading-relaxed mb-4">{response.summary}</p>

          <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
            Actions Taken
          </h4>
          <div className="space-y-2">
            {response.actions.map((action, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: team.color }} />
                <p className="text-xs text-slate-600">{action}</p>
              </div>
            ))}
          </div>

          <div className="h-px bg-slate-100 my-4" />

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-400">Response confidence</span>
              <span className="font-semibold text-slate-700">{response.confidence}%</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{ width: `${response.confidence}%`, backgroundColor: team.color }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
