import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type GoalFrequency = 'Daily' | 'Weekly';

export type GoalPeriodKey = string;

export interface Goal {
  id: string;
  title: string;
  description: string;
  category: string;
  progress: number;
  target: number;
  icon: string;
  color: string[];
  frequency: GoalFrequency;
  note?: string;
  createdAt?: number;
  completedAtByPeriod?: Record<GoalPeriodKey, number>;
}

type GoalsStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

type GoalsLastAction =
  | {
      type: 'added' | 'completed' | 'reopened';
      goalId: string;
      message: string;
      ts: number;
    }
  | null;

interface GoalsState {
  goals: Goal[];
  categories: string[];
  status: GoalsStatus;
  error: string | null;
  lastAction: GoalsLastAction;
  historyByDay: Record<string, number>;
}

const pad2 = (n: number) => String(n).padStart(2, '0');

const dayKey = (ms: number) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
};

const startOfWeekMs = (ms: number) => {
  const d = new Date(ms);
  const day = d.getDay();
  const diff = (day + 6) % 7;
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - diff);
  return d.getTime();
};

const weekKey = (ms: number) => {
  const start = startOfWeekMs(ms);
  return `W:${dayKey(start)}`;
};

const currentPeriodKey = (freq: GoalFrequency, ms: number) => (freq === 'Weekly' ? weekKey(ms) : `D:${dayKey(ms)}`);

const isCompletedInPeriod = (goal: Goal, periodKey: GoalPeriodKey) => {
  return Boolean(goal.completedAtByPeriod && goal.completedAtByPeriod[periodKey]);
};

const bumpHistory = (state: GoalsState, ms: number, delta: number) => {
  const k = dayKey(ms);
  const next = Math.max(0, (state.historyByDay[k] ?? 0) + delta);
  state.historyByDay[k] = next;
};

const initialState: GoalsState = {
  goals: [
    {
      id: '1',
      title: 'Daily Meditation',
      description: 'Meditate for 20 minutes',
      category: 'Mindfulness',
      progress: 15,
      target: 20,
      icon: '🧘',
      color: ['#6D28D9', '#4C1D95'],
      frequency: 'Daily',
      note: '',
      createdAt: Date.now(),
      completedAtByPeriod: {},
    },
    {
      id: '2',
      title: 'Hydration Goal',
      description: 'Drink 8 glasses of water',
      category: 'Health',
      progress: 6,
      target: 8,
      icon: '💧',
      color: ['#93C5FD', '#60A5FA'],
      frequency: 'Daily',
      note: '',
      createdAt: Date.now(),
      completedAtByPeriod: {},
    },
    {
      id: '3',
      title: 'Exercise',
      description: 'Workout for 30 minutes',
      category: 'Fitness',
      progress: 20,
      target: 30,
      icon: '💪',
      color: ['#FCA5A5', '#F87171'],
      frequency: 'Weekly',
      note: '',
      createdAt: Date.now(),
      completedAtByPeriod: {},
    },
    {
      id: '4',
      title: 'Gratitude Journal',
      description: 'Write 3 things you are grateful for',
      category: 'Mindfulness',
      progress: 2,
      target: 3,
      icon: '📝',
      color: ['#FDE68A', '#FCD34D'],
      frequency: 'Daily',
      note: '',
      createdAt: Date.now(),
      completedAtByPeriod: {},
    },
  ],
  categories: ['All', 'Mindfulness', 'Health', 'Fitness', 'Nutrition'],
  status: 'idle',
  error: null,
  lastAction: null,
  historyByDay: {},
};

const goalsSlice = createSlice({
  name: 'goals',
  initialState,
  reducers: {
    setGoalsStatus: (state, action: PayloadAction<GoalsStatus>) => {
      state.status = action.payload;
      if (action.payload !== 'failed') state.error = null;
    },
    setGoalsError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.status = action.payload ? 'failed' : state.status;
    },
    clearLastAction: (state) => {
      state.lastAction = null;
    },
    markGoalCompleted: (state, action: PayloadAction<{ id: string; ts?: number }>) => {
      const ts = action.payload.ts ?? Date.now();
      const goal = state.goals.find((g) => g.id === action.payload.id);
      if (!goal) return;
      const pKey = currentPeriodKey(goal.frequency, ts);
      if (isCompletedInPeriod(goal, pKey)) return;

      goal.progress = goal.target;
      if (!goal.completedAtByPeriod) goal.completedAtByPeriod = {};
      goal.completedAtByPeriod[pKey] = ts;
      bumpHistory(state, ts, 1);
      state.lastAction = {
        type: 'completed',
        goalId: goal.id,
        message: 'Goal completed',
        ts,
      };
    },
    undoGoalCompleted: (state, action: PayloadAction<{ id: string; ts?: number }>) => {
      const ts = action.payload.ts ?? Date.now();
      const goal = state.goals.find((g) => g.id === action.payload.id);
      if (!goal) return;
      const pKey = currentPeriodKey(goal.frequency, ts);
      if (!isCompletedInPeriod(goal, pKey)) return;

      if (goal.completedAtByPeriod) delete goal.completedAtByPeriod[pKey];
      goal.progress = 0;
      bumpHistory(state, ts, -1);
      state.lastAction = {
        type: 'reopened',
        goalId: goal.id,
        message: 'Goal reopened',
        ts,
      };
    },
    resetGoalProgressForNewPeriod: (state, action: PayloadAction<{ ts?: number }>) => {
      const ts = action.payload.ts ?? Date.now();
      const dKey = `D:${dayKey(ts)}`;
      const wKey = weekKey(ts);
      state.goals.forEach((g) => {
        const pKey = g.frequency === 'Weekly' ? wKey : dKey;
        if (!isCompletedInPeriod(g, pKey)) {
          g.progress = 0;
        } else {
          g.progress = g.target;
        }
      });
    },
    setGoalFrequency: (state, action: PayloadAction<{ id: string; frequency: GoalFrequency }>) => {
      const goal = state.goals.find((g) => g.id === action.payload.id);
      if (!goal) return;
      goal.frequency = action.payload.frequency;
      if (!goal.completedAtByPeriod) goal.completedAtByPeriod = {};
      goal.progress = 0;
    },
    toggleGoalComplete: (state, action: PayloadAction<{ id: string }>) => {
      const goal = state.goals.find((g) => g.id === action.payload.id);
      if (!goal) return;
      const ts = Date.now();
      const pKey = currentPeriodKey(goal.frequency, ts);
      const wasCompleted = isCompletedInPeriod(goal, pKey) || goal.progress >= goal.target;
      if (wasCompleted) {
        if (goal.completedAtByPeriod && goal.completedAtByPeriod[pKey]) {
          delete goal.completedAtByPeriod[pKey];
          bumpHistory(state, ts, -1);
        }
        goal.progress = 0;
        state.lastAction = {
          type: 'reopened',
          goalId: goal.id,
          message: 'Goal reopened',
          ts,
        };
      } else {
        goal.progress = goal.target;
        if (!goal.completedAtByPeriod) goal.completedAtByPeriod = {};
        goal.completedAtByPeriod[pKey] = ts;
        bumpHistory(state, ts, 1);
        state.lastAction = {
          type: 'completed',
          goalId: goal.id,
          message: 'Goal completed',
          ts,
        };
      }
    },
    updateGoalProgress: (
      state,
      action: PayloadAction<{ id: string; progress: number }>
    ) => {
      const goal = state.goals.find(g => g.id === action.payload.id);
      if (goal) {
        goal.progress = Math.min(action.payload.progress, goal.target);
      }
    },
    addGoal: (state, action: PayloadAction<Goal>) => {
      const now = Date.now();
      const withMeta: Goal = {
        ...action.payload,
        createdAt: action.payload.createdAt ?? now,
        completedAtByPeriod: action.payload.completedAtByPeriod ?? {},
      };
      state.goals.push(withMeta);
      state.lastAction = {
        type: 'added',
        goalId: withMeta.id,
        message: 'Goal added',
        ts: now,
      };
    },



    updateGoal: (
      state,
      action: PayloadAction<{ id: string; patch: Partial<Pick<Goal, 'title' | 'description' | 'category' | 'target' | 'frequency' | 'note'>> }>
    ) => {
      const goal = state.goals.find(g => g.id === action.payload.id);
      if (!goal) return;
      Object.assign(goal, action.payload.patch);
    },

    removeGoal: (state, action: PayloadAction<{ id: string }>) => {
      const idx = state.goals.findIndex(g => g.id === action.payload.id);
      if (idx === -1) return;
      state.goals.splice(idx, 1);
      state.lastAction = {
        type: 'reopened',
        goalId: action.payload.id,
        message: 'Goal removed',
        ts: Date.now(),
      };
    },
  },
});

export const {
  setGoalsStatus,
  setGoalsError,
  clearLastAction,
  markGoalCompleted,
  undoGoalCompleted,
  resetGoalProgressForNewPeriod,
  setGoalFrequency,
  toggleGoalComplete,
  updateGoalProgress,
  addGoal,
  updateGoal,
  removeGoal,
} = goalsSlice.actions;
export default goalsSlice.reducer;