import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../Store'

export type Difficulty = 'easy' | 'medium' | 'hard'

type ColorKey = 'red' | 'green' | 'blue' | 'yellow'

type Round = {
  colorPrompt: string
  correctColor: ColorKey
  a: number
  b: number
  correctSum: number
  colorOptions: ColorKey[]
  sumOptions: number[]
}

export interface MultiTaskMasterState {
  status: 'idle' | 'in_progress' | 'completed'
  difficulty: Difficulty
  currentIndex: number
  totalRounds: number
  rounds: Round[]
  selectedColor?: ColorKey
  selectedSum?: number
  correct: number
  attempts: number
  reactionTimesMs: number[]
  roundStartedAtMs?: number
}

const COLORS: Record<ColorKey, string> = {
  red: 'Red',
  green: 'Green',
  blue: 'Blue',
  yellow: 'Yellow',
}

function totalForDifficulty(d: Difficulty) {
  if (d === 'easy') return 6
  if (d === 'medium') return 8
  return 10
}

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function shuffle<T>(arr: T[]) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function makeSumOptions(correct: number) {
  const opts = new Set<number>()
  opts.add(correct)
  while (opts.size < 4) {
    const delta = randomInt(-3, 3)
    const v = Math.max(0, correct + delta)
    opts.add(v)
  }
  return shuffle(Array.from(opts))
}

function buildRounds(total: number): Round[] {
  const colorKeys: ColorKey[] = ['red', 'green', 'blue', 'yellow']
  const out: Round[] = []
  for (let i = 0; i < total; i++) {
    const correctColor = colorKeys[randomInt(0, colorKeys.length - 1)]
    const a = randomInt(1, 9)
    const b = randomInt(1, 9)
    const correctSum = a + b
    out.push({
      colorPrompt: COLORS[correctColor],
      correctColor,
      a,
      b,
      correctSum,
      colorOptions: shuffle(colorKeys),
      sumOptions: makeSumOptions(correctSum),
    })
  }
  return out
}

const initialState: MultiTaskMasterState = {
  status: 'idle',
  difficulty: 'easy',
  currentIndex: 0,
  totalRounds: 0,
  rounds: [],
  correct: 0,
  attempts: 0,
  reactionTimesMs: [],
}

const multiTaskMasterSlice = createSlice({
  name: 'multiTaskMaster',
  initialState,
  reducers: {
    setMultiTaskDifficulty(state, action: PayloadAction<Difficulty>) {
      state.difficulty = action.payload
    },
    startMultiTask(state, action: PayloadAction<Difficulty | undefined>) {
      const diff = action.payload ?? state.difficulty
      const total = totalForDifficulty(diff)
      state.status = 'in_progress'
      state.difficulty = diff
      state.currentIndex = 0
      state.totalRounds = total
      state.rounds = buildRounds(total)
      state.selectedColor = undefined
      state.selectedSum = undefined
      state.correct = 0
      state.attempts = 0
      state.reactionTimesMs = []
      state.roundStartedAtMs = Date.now()
    },
    selectColor(state, action: PayloadAction<ColorKey>) {
      if (state.status !== 'in_progress') return
      state.selectedColor = action.payload
    },
    selectSum(state, action: PayloadAction<number>) {
      if (state.status !== 'in_progress') return
      state.selectedSum = action.payload
    },
    submitMultiTaskAnswer(state) {
      if (state.status !== 'in_progress') return
      const r = state.rounds[state.currentIndex]
      if (!r) return
      if (typeof state.selectedColor === 'undefined' || typeof state.selectedSum === 'undefined') return

      const now = Date.now()
      if (typeof state.roundStartedAtMs === 'number') {
        state.reactionTimesMs.push(Math.max(0, now - state.roundStartedAtMs))
      }

      state.attempts += 1
      const ok = state.selectedColor === r.correctColor && state.selectedSum === r.correctSum
      if (ok) state.correct += 1

      if (state.currentIndex + 1 < state.totalRounds) {
        state.currentIndex += 1
        state.selectedColor = undefined
        state.selectedSum = undefined
        state.roundStartedAtMs = Date.now()
      } else {
        state.status = 'completed'
      }
    },
    exitMultiTask() {
      return initialState
    },
  },
})

export const {
  setMultiTaskDifficulty,
  startMultiTask,
  selectColor,
  selectSum,
  submitMultiTaskAnswer,
  exitMultiTask,
} = multiTaskMasterSlice.actions

export const selectMultiTaskMaster = (s: RootState) => s.multiTaskMaster

export default multiTaskMasterSlice.reducer
