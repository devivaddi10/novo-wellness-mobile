import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../Store'

export type StroopColorKey = 'red' | 'blue' | 'green' | 'yellow' | 'purple' | 'orange'

const COLOR_HEX: Record<StroopColorKey, string> = {
  red: '#EF4444',
  blue: '#3B82F6',
  green: '#10B981',
  yellow: '#F59E0B',
  purple: '#A855F7',
  orange: '#F97316',
}

type Trial = {
  word: StroopColorKey
  ink: StroopColorKey
}

function randomIndex(max: number) {
  return Math.floor(Math.random() * max)
}

const COLORS: StroopColorKey[] = ['red', 'blue', 'green', 'yellow']

export type StroopLevelConfig = {
  id: number
  name: string
  trials: number
  timePerTrialSec: number
  colors: StroopColorKey[]
  congruentRatio: number
}

export const STROOP_LEVELS: StroopLevelConfig[] = [
  { id: 1, name: 'Color Basics', trials: 10, timePerTrialSec: 8, colors: ['red', 'blue', 'green', 'yellow'], congruentRatio: 0.5 },
  { id: 2, name: 'Speed Starter', trials: 15, timePerTrialSec: 6, colors: ['red', 'blue', 'green', 'yellow'], congruentRatio: 0.4 },
  { id: 3, name: 'Mix & Match', trials: 15, timePerTrialSec: 5, colors: ['red', 'blue', 'green', 'yellow', 'purple', 'orange'], congruentRatio: 0.3 },
  { id: 4, name: 'Race the Clock', trials: 18, timePerTrialSec: 4, colors: ['red', 'blue', 'green', 'yellow', 'purple', 'orange'], congruentRatio: 0.3 },
  { id: 5, name: 'Flip Focus', trials: 20, timePerTrialSec: 4, colors: ['red', 'blue', 'green', 'yellow', 'purple'], congruentRatio: 0.25 },
  { id: 6, name: 'Mind Flip', trials: 20, timePerTrialSec: 3.5, colors: ['red', 'blue', 'green', 'yellow', 'purple', 'orange'], congruentRatio: 0.2 },
  { id: 7, name: 'Focus Storm', trials: 22, timePerTrialSec: 3, colors: ['red', 'blue', 'green', 'yellow', 'purple', 'orange'], congruentRatio: 0.2 },
  { id: 8, name: 'Color Recall', trials: 20, timePerTrialSec: 3, colors: ['red', 'blue', 'green', 'yellow', 'purple', 'orange'], congruentRatio: 0.15 },
  { id: 9, name: 'The Hidden Hue', trials: 22, timePerTrialSec: 2.8, colors: ['red', 'blue', 'green', 'yellow', 'purple', 'orange'], congruentRatio: 0.15 },
  { id: 10, name: 'Ultimate Challenge', trials: 25, timePerTrialSec: 2.5, colors: ['red', 'blue', 'green', 'yellow', 'purple', 'orange'], congruentRatio: 0.1 },
]

export function getStroopLevel(levelId: number): StroopLevelConfig {
  return STROOP_LEVELS.find((l) => l.id === levelId) ?? STROOP_LEVELS[0]
}

function makeTrial(level: StroopLevelConfig): Trial {
  const pool = level.colors
  const ink = pool[randomIndex(pool.length)]
  const congruent = Math.random() < level.congruentRatio
  const word = congruent ? ink : pool.filter((c) => c !== ink)[randomIndex(Math.max(1, pool.length - 1))]
  return { word, ink }
}

export interface StroopState {
  status: 'idle' | 'in_progress' | 'completed'
  levelId: number
  levelName: string
  totalTrials: number
  trialIndex: number
  currentTrial: Trial | null
  correct: number
  incorrect: number
  reactionTimesMs: number[]
  startedAtMs: number | null
  trialStartedAtMs: number | null
}

const initialState: StroopState = {
  status: 'idle',
  levelId: 1,
  levelName: 'Color Basics',
  totalTrials: 20,
  trialIndex: 0,
  currentTrial: null,
  correct: 0,
  incorrect: 0,
  reactionTimesMs: [],
  startedAtMs: null,
  trialStartedAtMs: null,
}

const stroopSlice = createSlice({
  name: 'stroop',
  initialState,
  reducers: {
    startStroop(state, action: PayloadAction<{ levelId: number }>) {
      const level = getStroopLevel(action.payload.levelId)
      const total = level.trials
      state.status = 'in_progress'
      state.levelId = level.id
      state.levelName = level.name
      state.totalTrials = total
      state.trialIndex = 1
      state.currentTrial = makeTrial(level)
      state.correct = 0
      state.incorrect = 0
      state.reactionTimesMs = []
      state.startedAtMs = Date.now()
      state.trialStartedAtMs = Date.now()
    },
    answerStroop(state, action: PayloadAction<StroopColorKey>) {
      if (state.status !== 'in_progress' || !state.currentTrial) return

      const now = Date.now()
      if (typeof state.trialStartedAtMs === 'number') {
        state.reactionTimesMs.push(Math.max(0, now - state.trialStartedAtMs))
      }

      const correct = action.payload === state.currentTrial.ink
      if (correct) state.correct += 1
      else state.incorrect += 1

      if (state.trialIndex < state.totalTrials) {
        const level = getStroopLevel(state.levelId)
        state.trialIndex += 1
        state.currentTrial = makeTrial(level)
        state.trialStartedAtMs = Date.now()
      } else {
        state.status = 'completed'
      }
    },
    timeoutStroop(state) {
      if (state.status !== 'in_progress' || !state.currentTrial) return

      const now = Date.now()
      if (typeof state.trialStartedAtMs === 'number') {
        state.reactionTimesMs.push(Math.max(0, now - state.trialStartedAtMs))
      }

      state.incorrect += 1

      if (state.trialIndex < state.totalTrials) {
        const level = getStroopLevel(state.levelId)
        state.trialIndex += 1
        state.currentTrial = makeTrial(level)
        state.trialStartedAtMs = Date.now()
      } else {
        state.status = 'completed'
      }
    },
    endStroop(state) {
      if (state.status === 'in_progress') state.status = 'completed'
    },
    exitStroop() {
      return initialState
    },
  },
})

export const { startStroop, answerStroop, timeoutStroop, endStroop, exitStroop } = stroopSlice.actions

export const selectStroop = (s: RootState) => s.stroop
export const selectColorHex = (key: StroopColorKey) => COLOR_HEX[key]

export default stroopSlice.reducer
