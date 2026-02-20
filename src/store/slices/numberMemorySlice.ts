import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../Store'

export type Difficulty = 'easy' | 'medium' | 'hard'
export type Mode = 'forward' | 'backward'

type Config = {
  rounds: number
  minDigits: number
  maxDigits: number
}

const DIFF_CONFIG: Record<Difficulty, Config> = {
  easy: { rounds: 8, minDigits: 3, maxDigits: 6 },
  medium: { rounds: 10, minDigits: 4, maxDigits: 8 },
  hard: { rounds: 12, minDigits: 5, maxDigits: 10 },
}

export interface NumberMemoryState {
  status: 'idle' | 'in_progress' | 'completed'
  difficulty: Difficulty
  mode: Mode
  currentRound: number
  totalRounds: number
  sequence: string
  score: number
  attempts: number
}

const initialState: NumberMemoryState = {
  status: 'idle',
  difficulty: 'easy',
  mode: 'forward',
  currentRound: 0,
  totalRounds: 0,
  sequence: '',
  score: 0,
  attempts: 0,
}

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function generateSequence(minDigits: number, maxDigits: number) {
  const len = randomInt(minDigits, maxDigits)
  let s = ''
  for (let i = 0; i < len; i++) {
    s += randomInt(0, 9).toString()
  }
  return s
}

const numberMemorySlice = createSlice({
  name: 'numberMemory',
  initialState,
  reducers: {
    setMode(state, action: PayloadAction<Mode>) {
      state.mode = action.payload
    },
    setDifficulty(state, action: PayloadAction<Difficulty>) {
      state.difficulty = action.payload
    },
    startChallenge(state, action: PayloadAction<Difficulty | undefined>) {
      const diff = action.payload ?? state.difficulty
      const cfg = DIFF_CONFIG[diff]
      state.status = 'in_progress'
      state.difficulty = diff
      state.mode = state.mode || 'forward'
      state.currentRound = 1
      state.totalRounds = cfg.rounds
      state.score = 0
      state.attempts = 0
      state.sequence = generateSequence(cfg.minDigits, cfg.maxDigits)
    },
    submitAnswer(state, action: PayloadAction<string>) {
      if (state.status !== 'in_progress') return
      const cfg = DIFF_CONFIG[state.difficulty]
      const expected = state.mode === 'backward' ? state.sequence.split('').reverse().join('') : state.sequence
      const normalized = action.payload.trim()
      const correct = normalized === expected
      state.attempts += 1
      if (correct) state.score += 1
      if (state.currentRound < state.totalRounds) {
        state.currentRound += 1
        state.sequence = generateSequence(cfg.minDigits, cfg.maxDigits)
      } else {
        state.status = 'completed'
      }
    },
    exitChallenge() {
      return initialState
    },
  },
})

export const { setMode, setDifficulty, startChallenge, submitAnswer, exitChallenge } = numberMemorySlice.actions

export const selectNumberMemory = (s: RootState) => s.numberMemory
export const selectRoundInfo = (s: RootState) => ({
  round: s.numberMemory.currentRound,
  total: s.numberMemory.totalRounds,
})
export const selectScoreInfo = (s: RootState) => ({
  score: s.numberMemory.score,
  attempts: s.numberMemory.attempts,
})

export default numberMemorySlice.reducer
