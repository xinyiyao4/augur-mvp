import type { ScenarioTypeOption } from '@/types';

export const scenarioTypes: ScenarioTypeOption[] = [
  {
    type: 'pricing',
    label: 'Pricing Move',
    description: 'We change our price. How does everyone respond?',
    icon: 'DollarSign',
    example:
      "We're cutting Keytruda's price by 20% for hospital systems and introducing a value-based contract for mid-size clinics.",
  },
  {
    type: 'product-launch',
    label: 'Product Launch',
    description: 'We enter a new market. Who follows?',
    icon: 'Rocket',
    example:
      'Launch an oral GLP-1 receptor agonist for obesity at a 25% discount to Wegovy, with direct-to-consumer advertising campaign targeting Type 2 diabetes patients.',
  },
  {
    type: 'acquisition',
    label: 'Acquisition',
    description: 'Someone gets acquired. How does the map shift?',
    icon: 'Building2',
    example:
      'We acquire a mid-size biotech with a first-in-class NASH treatment in Phase 3, valued at $8B. The deal closes in Q3.',
  },
  {
    type: 'market-shock',
    label: 'Market Shock',
    description: 'A regulation changes. How does everyone adapt?',
    icon: 'Zap',
    example:
      'The IRA drug pricing negotiation expands to cover all drugs with >$1B annual revenue within 5 years of launch.',
  },
  {
    type: 'red-team',
    label: 'Red Team',
    description: "What's the worst a competitor could do to us?",
    icon: 'ShieldAlert',
    example:
      'Assume each competitor is trying to maximize damage to our immunology franchise. What moves do they make?',
  },
  {
    type: 'custom',
    label: 'Custom Scenario',
    description: 'Open-ended — describe any strategic situation.',
    icon: 'Pencil',
    example: 'Describe your scenario...',
  },
];

export const defaultScenarioConfig = {
  timeHorizonMonths: 12,
  focusMetrics: ['Market Share', 'Revenue Impact', 'Margin Change'],
};
