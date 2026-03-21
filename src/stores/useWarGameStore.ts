import { create } from 'zustand';
import type { ScenarioType, Scenario, CompetitorTeam } from '@/types';
import { teams } from '@/data/teams';
import { demoRounds } from '@/data/wargame-results';
import { DEMO_SCENARIO_ID } from '@/lib/constants';

interface WarGameState {
  teams: CompetitorTeam[];

  // Scenario building
  scenarioType: ScenarioType | null;
  moveDescription: string;
  selectedTeamIds: string[];
  timeHorizonMonths: number;

  // Simulation
  activeScenario: Scenario | null;
  currentRound: number;
  simulationStatus: 'idle' | 'configuring' | 'running' | 'paused' | 'completed';
  revealedRounds: number;

  // Actions
  setScenarioType: (type: ScenarioType) => void;
  setMoveDescription: (desc: string) => void;
  toggleTeam: (teamId: string) => void;
  selectAllTeams: () => void;
  setTimeHorizon: (months: number) => void;
  launchSimulation: () => void;
  advanceRound: () => void;
  completeSimulation: () => void;
  reset: () => void;
}

export const useWarGameStore = create<WarGameState>((set, get) => ({
  teams,

  scenarioType: null,
  moveDescription: '',
  selectedTeamIds: [],
  timeHorizonMonths: 12,

  activeScenario: null,
  currentRound: 0,
  simulationStatus: 'idle',
  revealedRounds: 0,

  setScenarioType: (type) => set({ scenarioType: type }),
  setMoveDescription: (desc) => set({ moveDescription: desc }),

  toggleTeam: (teamId) =>
    set((state) => ({
      selectedTeamIds: state.selectedTeamIds.includes(teamId)
        ? state.selectedTeamIds.filter((id) => id !== teamId)
        : [...state.selectedTeamIds, teamId],
    })),

  selectAllTeams: () =>
    set((state) => ({
      selectedTeamIds: state.teams.map((t) => t.id),
    })),

  setTimeHorizon: (months) => set({ timeHorizonMonths: months }),

  launchSimulation: () => {
    const state = get();
    const scenario: Scenario = {
      id: DEMO_SCENARIO_ID,
      type: state.scenarioType || 'product-launch',
      title: 'GLP-1 Market Entry — 25% Price Discount',
      description: state.moveDescription,
      moveDescription: state.moveDescription,
      selectedTeamIds: state.selectedTeamIds,
      timeHorizonMonths: state.timeHorizonMonths,
      focusMetrics: ['Market Share', 'Revenue Impact', 'Margin Change'],
      status: 'running',
      rounds: demoRounds,
      createdAt: new Date().toISOString(),
    };
    set({
      activeScenario: scenario,
      simulationStatus: 'running',
      currentRound: 0,
      revealedRounds: 0,
    });
  },

  advanceRound: () =>
    set((state) => ({
      currentRound: state.currentRound + 1,
      revealedRounds: state.revealedRounds + 1,
    })),

  completeSimulation: () =>
    set((state) => ({
      simulationStatus: 'completed',
      activeScenario: state.activeScenario
        ? { ...state.activeScenario, status: 'completed' }
        : null,
    })),

  reset: () =>
    set({
      scenarioType: null,
      moveDescription: '',
      selectedTeamIds: [],
      timeHorizonMonths: 12,
      activeScenario: null,
      currentRound: 0,
      simulationStatus: 'idle',
      revealedRounds: 0,
    }),
}));
