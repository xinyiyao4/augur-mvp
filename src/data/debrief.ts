import type { DebriefData } from '@/types';

export const demoDebrief: DebriefData = {
  scenarioId: 'demo-001',
  narrativeSummary: `We tested an aggressive market entry — launching an oral GLP-1 receptor agonist at a 25% discount to existing treatments, supported by a direct-to-consumer advertising campaign — against four AI competitor teams calibrated to Pfizer, Novartis, Roche, and AbbVie.

The results reveal a market that fragments rather than aligns. Pfizer responded with rapid price matching and patient vouchers before pivoting to a digital health ecosystem (a costly $680M response in the first two rounds). Novartis refused to engage on price entirely, instead deploying value-based outcomes contracts and accelerating their next-generation pipeline — a strategy that positions them as the long-term winner. Roche played the longest game: no pricing response, but a companion diagnostic platform that 30 health systems adopted, creating structural advantages no pricing strategy can replicate. AbbVie built a contracting fortress that achieved 95% patient retention but attracted FTC scrutiny.

Net result after 12 months: you gain approximately 9 percentage points of market share (18% → 27%), making you the #2 player. But the win comes at a cost — industry margins are compressed by 8-12% in the affected segment, and two competitors (Novartis and Roche) are building next-generation advantages that could overturn the current landscape within 18-24 months. The pricing strategy succeeded tactically but may have accelerated strategic responses that create larger long-term threats.`,

  keyInsights: [
    'Your 25% price discount gains 9pp market share in 12 months, but triggers an industry-wide strategic reset that compresses margins for all players.',
    "Pfizer is your most dangerous short-term threat — their speed of response (3 weeks) and willingness to spend ($680M) means they'll match any pricing move aggressively before finding their own path.",
    "Novartis's refusal to compete on price is the most strategically significant response. Their next-gen pipeline + value-based contracts position them to leapfrog the current competitive dynamic entirely.",
    "Roche's diagnostic platform is a sleeper threat. By month 12, their companion diagnostic covers 25% of the market — creating an ecosystem advantage that no pricing strategy can address.",
    "AbbVie's contracting fortress is effective (95% retention) but legally fragile. Their FTC exposure could force restructuring that opens up market access for you.",
  ],

  riskFactors: [
    { label: 'Pfizer reaction speed', low: -1.2, base: 0, high: 3.5 },
    { label: 'Novartis next-gen pipeline success', low: -4.0, base: 0, high: 2.0 },
    { label: 'Roche diagnostic adoption rate', low: -2.5, base: 0, high: 1.5 },
    { label: 'AbbVie contracting coverage', low: -3.0, base: 0, high: 1.0 },
    { label: 'DTC campaign effectiveness', low: -2.0, base: 0, high: 4.5 },
    { label: 'Regulatory environment (IRA expansion)', low: -3.5, base: 0, high: 2.0 },
  ],

  recommendations: [
    'Prepare a contingency plan for Pfizer escalation — their digital health pivot signals they\'re moving beyond price, which could make them a more formidable long-term competitor.',
    'Monitor Novartis Phase 3 readouts closely. If their next-gen data holds, consider accelerating your own pipeline or pursuing a licensing deal before they capture the next-generation market.',
    'Evaluate Roche diagnostic partnership opportunity. If you can\'t beat the precision medicine trend, consider integrating your drug into Roche\'s diagnostic ecosystem rather than competing against it.',
    'Track AbbVie FTC proceedings. If their exclusive contracting practices are curtailed, it opens a significant market access window — be ready to deploy immediately.',
  ],

  scoreboard: [
    {
      teamId: 'pfizer',
      threatScore: 82,
      trend: 'down',
      keyAction: 'Pivoted from price war to digital health ecosystem — evolving but weakened by $680M in reactive spending',
    },
    {
      teamId: 'novartis',
      threatScore: 88,
      trend: 'up',
      keyAction: 'Next-gen pipeline + FDA Fast Track creates highest long-term threat — watching and building while others fight',
    },
    {
      teamId: 'roche',
      threatScore: 75,
      trend: 'up',
      keyAction: 'Diagnostic platform moat is quietly becoming the most defensible position in the market',
    },
    {
      teamId: 'abbvie',
      threatScore: 65,
      trend: 'down',
      keyAction: 'Contracting fortress is holding but FTC inquiry introduces strategic uncertainty — shifting to acquisition mode',
    },
  ],
};
