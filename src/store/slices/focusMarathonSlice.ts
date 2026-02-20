import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../Store'

export type Difficulty = 'easy' | 'medium' | 'expert'

export type FocusMarathonConfig = {
  durationSec: number
  targetSpeedMs: number
  distractionFreqMs: number
  targetSize: number
  label: string
}

export const FOCUS_MARATHON_CONFIG: Record<Difficulty, FocusMarathonConfig> = {
  easy: { durationSec: 60, targetSpeedMs: 3000, distractionFreqMs: 0, targetSize: 60, label: '1 minute' },
  medium: { durationSec: 180, targetSpeedMs: 2000, distractionFreqMs: 30000, targetSize: 45, label: '3 minutes' },
  expert: { durationSec: 300, targetSpeedMs: 1500, distractionFreqMs: 15000, targetSize: 30, label: '5 minutes' },
}

export function getFocusMarathonConfig(difficulty: Difficulty): FocusMarathonConfig {
  return FOCUS_MARATHON_CONFIG[difficulty]
}

export const FOCUS_MARATHON_DISTRACTIONS: string[] = [
  '🔔 New notification!',
  '📞 Incoming call...',
  '💬 Message received',
  '🎵 Music playing',
  '🚗 Traffic noise',
  '👥 People talking',
  '📺 TV in background',
  '🌧️ Rain sounds',
  '⚡ Thunder rumbling',
]

export interface FocusMarathonState {
  status: 'idle' | 'in_progress' | 'paused' | 'completed'
  difficulty: Difficulty
  timeRemainingSec: number
  totalTimeSec: number
  score: number
  hits: number
  misses: number
  distractions: string[]
}

const initialState: FocusMarathonState = {
  status: 'idle',
  difficulty: 'easy',
  timeRemainingSec: 0,
  totalTimeSec: 0,
  score: 0,
  hits: 0,
  misses: 0,
  distractions: [],
}

const focusMarathonSlice = createSlice({
  name: 'focusMarathon',
  initialState,
  reducers: {
    setFocusDifficulty(state, action: PayloadAction<Difficulty>) {
      state.difficulty = action.payload
    },
    startFocusMarathon(state, action: PayloadAction<{ difficulty: Difficulty }>) {
      const diff = action.payload.difficulty
      const cfg = getFocusMarathonConfig(diff)
      state.status = 'in_progress'
      state.difficulty = diff
      state.totalTimeSec = cfg.durationSec
      state.timeRemainingSec = cfg.durationSec
      state.score = 0
      state.hits = 0
      state.misses = 0
      state.distractions = []
    },
    tick(state) {
      if (state.status !== 'in_progress') return
      state.timeRemainingSec = Math.max(0, state.timeRemainingSec - 1)
      if (state.timeRemainingSec <= 0) {
        state.status = 'completed'
      }
    },
    hitTarget(state) {
      if (state.status !== 'in_progress') return
      state.hits += 1
      state.score += 10
    },
    missTarget(state) {
      if (state.status !== 'in_progress') return
      state.misses += 1
      state.score = Math.max(0, state.score - 2)
    },
    addDistraction(state, action: PayloadAction<string>) {
      if (state.status !== 'in_progress') return
      state.distractions.push(action.payload)
    },
    pauseFocusMarathon(state) {
      if (state.status === 'in_progress') state.status = 'paused'
    },
    resumeFocusMarathon(state) {
      if (state.status === 'paused') state.status = 'in_progress'
    },
    exitFocusMarathon() {
      return initialState
    },
  },
})

export const { setFocusDifficulty, startFocusMarathon, tick, hitTarget, missTarget, addDistraction, pauseFocusMarathon, resumeFocusMarathon, exitFocusMarathon } =
  focusMarathonSlice.actions

export const selectFocusMarathon = (s: RootState) => s.focusMarathon

export default focusMarathonSlice.reducer
