import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../Store'

export type Difficulty = 'easy' | 'medium' | 'hard'
export type Phase = 'ready' | 'waiting' | 'go'

export type LightState = 'yellow' | 'green' | 'red'

export type RoundResult = {
  lightColor: LightState
  clicked: boolean
  reactionTime: number | null
  points: number
}

type Config = { trials: number }

const DIFF_CONFIG: Record<Difficulty, Config> = {
  easy: { trials: 10 },
  medium: { trials: 15 },
  hard: { trials: 20 },
}

export interface LightningReflexState {
  status: 'idle' | 'in_progress' | 'completed'
  difficulty: Difficulty
  totalTrials: number
  trialIndex: number
  phase: Phase
  signalShownAtMs: number | null
  reactionTimesMs: number[]
  falseStarts: number
  totalScore: number
  roundResults: RoundResult[]
  lastReactionTime: number | null
}

const initialState: LightningReflexState = {
  status: 'idle',
  difficulty: 'easy',
  totalTrials: 0,
  trialIndex: 0,
  phase: 'ready',
  signalShownAtMs: null,
  reactionTimesMs: [],
  falseStarts: 0,
  totalScore: 0,
  roundResults: [],
  lastReactionTime: null,
}

const lightningReflexSlice = createSlice({
  name: 'lightningReflex',
  initialState,
  reducers: {
    setLightningDifficulty(state, action: PayloadAction<Difficulty>) {
      state.difficulty = action.payload
    },
    startLightning(state, action: PayloadAction<Difficulty | undefined>) {
      const diff = action.payload ?? state.difficulty
      const cfg = DIFF_CONFIG[diff]
      state.status = 'in_progress'
      state.difficulty = diff
      state.totalTrials = cfg.trials
      state.trialIndex = 1
      state.phase = 'ready'
      state.signalShownAtMs = null
      state.reactionTimesMs = []
      state.falseStarts = 0
      state.totalScore = 0
      state.roundResults = []
      state.lastReactionTime = null
    },
    setLightningSessionResults(
      state,
      action: PayloadAction<{ totalScore: number; roundResults: RoundResult[]; lastReactionTime: number | null }>,
    ) {
      state.totalScore = action.payload.totalScore
      state.roundResults = action.payload.roundResults
      state.lastReactionTime = action.payload.lastReactionTime

      state.reactionTimesMs = action.payload.roundResults
        .filter((r) => r.lightColor === 'green' && r.clicked && typeof r.reactionTime === 'number')
        .map((r) => r.reactionTime as number)

      state.falseStarts = action.payload.roundResults.filter((r) => r.lightColor === 'red' && r.clicked).length
      state.status = 'completed'
    },
    beginTrial(state) {
      if (state.status !== 'in_progress') return
      state.phase = 'waiting'
      state.signalShownAtMs = null
    },
    signalGo(state) {
      if (state.status !== 'in_progress') return
      state.phase = 'go'
      state.signalShownAtMs = Date.now()
    },
    tap(state) {
      if (state.status !== 'in_progress') return

      if (state.phase !== 'go' || typeof state.signalShownAtMs !== 'number') {
        state.falseStarts += 1
        state.phase = 'ready'
        state.signalShownAtMs = null
        return
      }

      const rt = Math.max(0, Date.now() - state.signalShownAtMs)
      state.reactionTimesMs.push(rt)

      if (state.trialIndex < state.totalTrials) {
        state.trialIndex += 1
        state.phase = 'ready'
        state.signalShownAtMs = null
      } else {
        state.status = 'completed'
        state.phase = 'ready'
        state.signalShownAtMs = null
      }
    },
    exitLightning() {
      return initialState
    },
  },
})

export const {
  setLightningDifficulty,
  startLightning,
  setLightningSessionResults,
  beginTrial,
  signalGo,
  tap,
  exitLightning,
} = lightningReflexSlice.actions

export const selectLightningReflex = (s: RootState) => s.lightningReflex

export default lightningReflexSlice.reducer
