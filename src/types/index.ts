export interface CompetitorTeam {
  id: string;
  name: string;
  ticker: string;
  logo?: string;
  color: string;
  tagline: string;
  overview: string;
  personality: PersonalityProfile;
  readiness: number;
  keyFacts: KeyFact[];
  recentMoves: string[];
  dataSources: string[];
}

export interface PersonalityProfile {
  reactionSpeed: number;
  priceAggression: number;
  expansionAppetite: number;
  buildVsBuy: number;
  innovationVsExecution: number;
  riskTolerance: number;
}

export const TRAIT_LABELS: Record<keyof PersonalityProfile, string> = {
  reactionSpeed: 'Reaction Speed',
  priceAggression: 'Price Aggression',
  expansionAppetite: 'Expansion Appetite',
  buildVsBuy: 'Build vs. Buy',
  innovationVsExecution: 'Innovation vs. Execution',
  riskTolerance: 'Risk Tolerance',
};

export const TRAIT_DESCRIPTIONS: Record<keyof PersonalityProfile, [string, string]> = {
  reactionSpeed: ['Slow responder', 'Fast reactor'],
  priceAggression: ['Price protector', 'Aggressive on price'],
  expansionAppetite: ['Deepens current', 'Chases adjacent'],
  buildVsBuy: ['Builds in-house', 'Acquires'],
  innovationVsExecution: ['Execution-led', 'Innovation-led'],
  riskTolerance: ['Safe plays', 'Bold bets'],
};

export interface KeyFact {
  label: string;
  value: string;
}

export type ScenarioType =
  | 'pricing'
  | 'product-launch'
  | 'acquisition'
  | 'market-shock'
  | 'red-team'
  | 'custom';

export interface ScenarioTypeOption {
  type: ScenarioType;
  label: string;
  description: string;
  icon: string;
  example: string;
}

export interface Scenario {
  id: string;
  type: ScenarioType;
  title: string;
  description: string;
  moveDescription: string;
  selectedTeamIds: string[];
  timeHorizonMonths: number;
  focusMetrics: string[];
  status: 'draft' | 'running' | 'completed';
  rounds: Round[];
  createdAt: string;
}

export interface Round {
  number: number;
  responses: TeamResponse[];
  marketState: MarketState;
}

export interface TeamResponse {
  teamId: string;
  summary: string;
  fullResponse: string;
  deliberation: DeliberationStep[];
  sentiment: 'aggressive' | 'defensive' | 'neutral' | 'opportunistic';
  confidence: number;
  actions: string[];
}

export interface DeliberationStep {
  phase: 'situation' | 'options' | 'decision' | 'expectation';
  title: string;
  content: string;
}

export interface MarketState {
  shares: MarketShare[];
}

export interface MarketShare {
  name: string;
  share: number;
  color: string;
}

export interface DebriefData {
  scenarioId: string;
  narrativeSummary: string;
  keyInsights: string[];
  riskFactors: RiskFactor[];
  recommendations: string[];
  scoreboard: ScoreboardEntry[];
}

export interface RiskFactor {
  label: string;
  low: number;
  base: number;
  high: number;
}

export interface ScoreboardEntry {
  teamId: string;
  threatScore: number;
  trend: 'up' | 'down' | 'stable';
  keyAction: string;
}
