import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router';
import type { TeamResponse } from '@/types';
import { TeamAvatar } from '@/components/teams/TeamAvatar';
import { StreamingText } from './StreamingText';
import { cn } from '@/lib/utils';

interface RoundCardProps {
  response: TeamResponse;
  teamName: string;
  teamColor: string;
  teamTicker: string;
  roundNum: number;
  scenarioId: string;
  visible: boolean;
  streamSummary?: boolean;
}

const sentimentConfig = {
  aggressive: { label: 'Aggressive', bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' },
  defensive: { label: 'Defensive', bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
  neutral: { label: 'Neutral', bg: 'bg-slate-100', text: 'text-slate-600', dot: 'bg-slate-400' },
  opportunistic: { label: 'Opportunistic', bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
};

export function RoundCard({
  response, teamName, teamColor, teamTicker, roundNum, scenarioId, visible, streamSummary = true,
}: RoundCardProps) {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);
  const sentiment = sentimentConfig[response.sentiment];

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-sm transition-shadow"
    >
      {/* Accent bar */}
      <div className="h-0.5 w-full" style={{ backgroundColor: teamColor }} />

      <div className="p-4">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5">
            <TeamAvatar name={teamName} color={teamColor} size="sm" />
            <div>
              <div className="text-sm font-semibold text-slate-900">{teamName}</div>
              <div className="text-xs text-slate-400">{teamTicker} · Round {roundNum}</div>
            </div>
          </div>
          <div className={cn('flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium', sentiment.bg, sentiment.text)}>
            <div className={cn('w-1.5 h-1.5 rounded-full', sentiment.dot)} />
            {sentiment.label}
          </div>
        </div>

        {/* Confidence bar */}
        <div className="mb-3">
          <div className="flex justify-between text-xs text-slate-400 mb-1">
            <span>Response confidence</span>
            <span>{response.confidence}%</span>
          </div>
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: teamColor }}
              initial={{ width: 0 }}
              animate={{ width: `${response.confidence}%` }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </div>
        </div>

        {/* Summary */}
        <p className="text-sm text-slate-700 leading-relaxed mb-3">
          {streamSummary ? (
            <StreamingText text={response.summary} speed={15} />
          ) : (
            response.summary
          )}
        </p>

        {/* Actions */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="pt-3 border-t border-slate-100 space-y-1 mb-3">
                {response.actions.map((action, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: teamColor }} />
                    {action}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer actions */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <button
            onClick={() => setExpanded(e => !e)}
            className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-700 transition-colors"
          >
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            {expanded ? 'Less' : 'Actions'}
          </button>
          <button
            onClick={() => navigate(`/wargame/${scenarioId}/team/${response.teamId}/round/${roundNum}`)}
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors text-white"
            style={{ backgroundColor: teamColor }}
          >
            <ExternalLink className="w-3 h-3" />
            View deliberation
          </button>
        </div>
      </div>
    </motion.div>
  );
}
