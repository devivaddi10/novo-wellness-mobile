import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../Store'

export type Difficulty = 'easy' | 'medium' | 'hard'

type Config = {
  gridSize: number
  obstacles: number
  timeLimitSec: number
}

const DIFF_CONFIG: Record<Difficulty, Config> = {
  easy: { gridSize: 4, obstacles: 2, timeLimitSec: 90 },
  medium: { gridSize: 6, obstacles: 5, timeLimitSec: 120 },
  hard: { gridSize: 8, obstacles: 8, timeLimitSec: 180 },
}

export interface PathBuilderState {
  status: 'idle' | 'in_progress' | 'completed'
  difficulty: Difficulty
  gridSize: number
  obstacles: number
  timeLimitSec: number
  timeLeftSec: number
  score: number
  rounds: number
  successes: number
}

const initialState: PathBuilderState = {
  status: 'idle',
  difficulty: 'easy',
  gridSize: DIFF_CONFIG.easy.gridSize,
  obstacles: DIFF_CONFIG.easy.obstacles,
  timeLimitSec: DIFF_CONFIG.easy.timeLimitSec,
  timeLeftSec: DIFF_CONFIG.easy.timeLimitSec,
  score: 0,
  rounds: 0,
  successes: 0,
}

const pathBuilderSlice = createSlice({
  name: 'pathBuilder',
  initialState,
  reducers: {
    setPathBuilderDifficulty(state, action: PayloadAction<Difficulty>) {
      const diff = action.payload
      const cfg = DIFF_CONFIG[diff]
      state.difficulty = diff
      state.gridSize = cfg.gridSize
      state.obstacles = cfg.obstacles
      state.timeLimitSec = cfg.timeLimitSec
      state.timeLeftSec = cfg.timeLimitSec
    },
    startPathBuilder(state, action: PayloadAction<Difficulty | undefined>) {
      const diff = action.payload ?? state.difficulty
      const cfg = DIFF_CONFIG[diff]
      state.status = 'in_progress'
      state.difficulty = diff
      state.gridSize = cfg.gridSize
      state.obstacles = cfg.obstacles
      state.timeLimitSec = cfg.timeLimitSec
      state.timeLeftSec = cfg.timeLimitSec
      state.score = 0
      state.rounds = 0
      state.successes = 0
    },
    tickPathBuilder(state) {
      if (state.status !== 'in_progress') return
      state.timeLeftSec = Math.max(0, state.timeLeftSec - 1)
      if (state.timeLeftSec <= 0) {
        state.status = 'completed'
      }
    },
    recordPathBuilderRound(state, action: PayloadAction<{ points: number; success: boolean }>) {
      if (state.status !== 'in_progress') return
      state.rounds += 1
      state.score += action.payload.points
      if (action.payload.success) state.successes += 1
    },
    exitPathBuilder() {
      return initialState
    },
  },
})

export const {
  setPathBuilderDifficulty,
  startPathBuilder,
  tickPathBuilder,
  recordPathBuilderRound,
  exitPathBuilder,
} = pathBuilderSlice.actions

export const selectPathBuilder = (s: RootState) => s.pathBuilder

export default pathBuilderSlice.reducer
