import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../Store'

export type Difficulty = 'easy' | 'medium' | 'expert'

export type Tower = {
  id: 1 | 2 | 3
  disks: number[]
}

export type PuzzleConfig = {
  disks: number
  minMoves: number
  timeLimitSec: number
}

export type StrategyPlannerSummary = {
  difficulty: Difficulty
  totalPuzzles: number
  puzzlesSolved: number
  totalScore: number
  totalMoves: number
  totalTimeSec: number
}

export const PUZZLE_CONFIGS: Record<Difficulty, PuzzleConfig[]> = {
  easy: [
    { disks: 3, minMoves: 7, timeLimitSec: 120 },
    { disks: 4, minMoves: 15, timeLimitSec: 180 },
    { disks: 5, minMoves: 31, timeLimitSec: 240 },
  ],
  medium: [
    { disks: 4, minMoves: 15, timeLimitSec: 150 },
    { disks: 5, minMoves: 31, timeLimitSec: 200 },
    { disks: 6, minMoves: 63, timeLimitSec: 300 },
  ],
  expert: [
    { disks: 5, minMoves: 31, timeLimitSec: 180 },
    { disks: 6, minMoves: 63, timeLimitSec: 240 },
    { disks: 7, minMoves: 127, timeLimitSec: 360 },
  ],
}

function initTowers(disks: number): Tower[] {
  return [
    { id: 1, disks: Array.from({ length: disks }, (_, i) => disks - i) },
    { id: 2, disks: [] },
    { id: 3, disks: [] },
  ]
}

function canMoveDisk(from: Tower, to: Tower): boolean {
  if (from.disks.length === 0) return false
  if (to.disks.length === 0) return true
  return from.disks[from.disks.length - 1] < to.disks[to.disks.length - 1]
}

function scorePuzzle(config: PuzzleConfig, moves: number, timeLeftSec: number): number {
  const safeMoves = Math.max(1, moves)
  const efficiency = Math.max(0, (config.minMoves / safeMoves) * 100)
  const timeBonus = Math.max(0, (timeLeftSec / config.timeLimitSec) * 50)
  return Math.round(efficiency + timeBonus)
}

const initialState: StrategyPlannerState = {
  status: 'idle',
  difficulty: 'easy',
  puzzleIndex: 0,
  towers: initTowers(PUZZLE_CONFIGS.easy[0].disks),
  selectedTowerId: null,
  moves: 0,
  timeLeftSec: PUZZLE_CONFIGS.easy[0].timeLimitSec,
  puzzleComplete: false,
  totalScore: 0,
  puzzlesSolved: 0,
  totalMoves: 0,
  totalTimeSec: 0,
  lastSummary: null,
}

export interface StrategyPlannerState {
  status: 'idle' | 'in_progress' | 'completed'
  difficulty: Difficulty
  puzzleIndex: number
  towers: Tower[]
  selectedTowerId: 1 | 2 | 3 | null
  moves: number
  timeLeftSec: number
  puzzleComplete: boolean
  totalScore: number
  puzzlesSolved: number
  totalMoves: number
  totalTimeSec: number
  lastSummary: StrategyPlannerSummary | null
}

const strategyPlannerSlice = createSlice({
  name: 'strategyPlanner',
  initialState,
  reducers: {
    setStrategyDifficulty(state, action: PayloadAction<Difficulty>) {
      state.difficulty = action.payload
    },
    startStrategyPlanner(state, action: PayloadAction<{ difficulty: Difficulty }>) {
      const diff = action.payload.difficulty
      const cfg = PUZZLE_CONFIGS[diff][0]
      state.status = 'in_progress'
      state.difficulty = diff
      state.puzzleIndex = 0
      state.towers = initTowers(cfg.disks)
      state.selectedTowerId = null
      state.moves = 0
      state.timeLeftSec = cfg.timeLimitSec
      state.puzzleComplete = false
      state.totalScore = 0
      state.puzzlesSolved = 0
      state.totalMoves = 0
      state.totalTimeSec = 0
      state.lastSummary = null
    },
    tickStrategyPlanner(state) {
      if (state.status !== 'in_progress') return
      if (state.puzzleComplete) return
      state.totalTimeSec += 1
      state.timeLeftSec = Math.max(0, state.timeLeftSec - 1)
      if (state.timeLeftSec === 0) {
        const totalPuzzles = PUZZLE_CONFIGS[state.difficulty].length
        state.lastSummary = {
          difficulty: state.difficulty,
          totalPuzzles,
          puzzlesSolved: state.puzzlesSolved,
          totalScore: state.totalScore,
          totalMoves: state.totalMoves + state.moves,
          totalTimeSec: state.totalTimeSec,
        }
        state.status = 'completed'
      }
    },
    selectTower(state, action: PayloadAction<1 | 2 | 3>) {
      if (state.status !== 'in_progress') return
      if (state.puzzleComplete) return
      const clickedId = action.payload
      const clickedTower = state.towers.find((t) => t.id === clickedId)
      if (!clickedTower) return

      if (state.selectedTowerId == null) {
        if (clickedTower.disks.length > 0) state.selectedTowerId = clickedId
        return
      }

      if (state.selectedTowerId === clickedId) {
        state.selectedTowerId = null
        return
      }

      const from = state.towers.find((t) => t.id === state.selectedTowerId)
      const to = clickedTower
      if (!from || !to) return
      if (!canMoveDisk(from, to)) return

      const nextTowers: Tower[] = state.towers.map((t) => ({ ...t, disks: [...t.disks] })) as Tower[]
      const fromT = nextTowers.find((t) => t.id === state.selectedTowerId)!
      const toT = nextTowers.find((t) => t.id === clickedId)!
      const disk = fromT.disks.pop()!
      toT.disks.push(disk)
      state.towers = nextTowers
      state.moves += 1
      state.selectedTowerId = null

      const config = PUZZLE_CONFIGS[state.difficulty][state.puzzleIndex]
      const target = state.towers.find((t) => t.id === 3)
      if (target && target.disks.length === config.disks) {
        const points = scorePuzzle(config, state.moves, state.timeLeftSec)
        state.totalScore += points
        state.puzzlesSolved += 1
        state.puzzleComplete = true
      }
    },
    resetPuzzle(state) {
      if (state.status !== 'in_progress') return
      const cfg = PUZZLE_CONFIGS[state.difficulty][state.puzzleIndex]
      state.towers = initTowers(cfg.disks)
      state.selectedTowerId = null
      state.moves = 0
      state.timeLeftSec = cfg.timeLimitSec
      state.puzzleComplete = false
    },
    nextPuzzle(state) {
      if (state.status !== 'in_progress') return
      const configs = PUZZLE_CONFIGS[state.difficulty]
      const cfg = configs[state.puzzleIndex]
      state.totalMoves += state.moves

      if (state.puzzleIndex < configs.length - 1) {
        state.puzzleIndex += 1
        const nextCfg = configs[state.puzzleIndex]
        state.towers = initTowers(nextCfg.disks)
        state.selectedTowerId = null
        state.moves = 0
        state.timeLeftSec = nextCfg.timeLimitSec
        state.puzzleComplete = false
      } else {
        state.lastSummary = {
          difficulty: state.difficulty,
          totalPuzzles: configs.length,
          puzzlesSolved: state.puzzlesSolved,
          totalScore: state.totalScore,
          totalMoves: state.totalMoves,
          totalTimeSec: state.totalTimeSec,
        }
        state.status = 'completed'
      }
    },
    exitStrategyPlanner() {
      return initialState
    },
  },
})

export const {
  setStrategyDifficulty,
  startStrategyPlanner,
  tickStrategyPlanner,
  selectTower,
  resetPuzzle,
  nextPuzzle,
  exitStrategyPlanner,
} = strategyPlannerSlice.actions

export const selectStrategyPlanner = (s: RootState) => s.strategyPlanner

export default strategyPlannerSlice.reducer
