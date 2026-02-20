import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../Store'

export type Difficulty = 'easy' | 'medium' | 'hard'

type Config = { rounds: number; stepRange: [number, number]; lengthRange: [number, number] }

const DIFF_CONFIG: Record<Difficulty, Config> = {
  easy: { rounds: 8, stepRange: [1, 3], lengthRange: [3, 4] },
  medium: { rounds: 10, stepRange: [2, 5], lengthRange: [4, 5] },
  hard: { rounds: 12, stepRange: [3, 7], lengthRange: [5, 6] },
}

function randInt(min: number, max: number) { return Math.floor(Math.random() * (max - min + 1)) + min }

function makePattern(cfg: Config) {
  const len = randInt(cfg.lengthRange[0], cfg.lengthRange[1])
  const start = randInt(1, 12)
  const step = randInt(cfg.stepRange[0], cfg.stepRange[1])
  const seq: number[] = []
  for (let i = 0; i < len; i++) seq.push(start + i * step)
  const expected = start + len * step
  return { seq, expected }
}

export interface PatternState {
  status: 'idle' | 'in_progress' | 'completed'
  difficulty: Difficulty
  currentRound: number
  totalRounds: number
  sequence: number[]
  expectedNext: number
  score: number
  attempts: number
}

const initialState: PatternState = {
  status: 'idle',
  difficulty: 'easy',
  currentRound: 0,
  totalRounds: 0,
  sequence: [],
  expectedNext: 0,
  score: 0,
  attempts: 0,
}

const patternSlice = createSlice({
  name: 'pattern',
  initialState,
  reducers: {
    setPatternDifficulty(state, action: PayloadAction<Difficulty>) { state.difficulty = action.payload },
    startPatternChallenge(state, action: PayloadAction<Difficulty | undefined>) {
      const diff = action.payload ?? state.difficulty
      const cfg = DIFF_CONFIG[diff]
      state.status = 'in_progress'
      state.difficulty = diff
      state.currentRound = 1
      state.totalRounds = cfg.rounds
      state.score = 0
      state.attempts = 0
      const { seq, expected } = makePattern(cfg)
      state.sequence = seq
      state.expectedNext = expected
    },
    submitPatternAnswer(state, action: PayloadAction<string>) {
      if (state.status !== 'in_progress') return
      const guess = Number(action.payload.trim())
      const correct = !Number.isNaN(guess) && guess === state.expectedNext
      state.attempts += 1
      if (correct) state.score += 1
      const cfg = DIFF_CONFIG[state.difficulty]
      if (state.currentRound < state.totalRounds) {
        state.currentRound += 1
        const { seq, expected } = makePattern(cfg)
        state.sequence = seq
        state.expectedNext = expected
      } else {
        state.status = 'completed'
      }
    },
    exitPatternChallenge() { return initialState },
  },
})

export const { setPatternDifficulty, startPatternChallenge, submitPatternAnswer, exitPatternChallenge } = patternSlice.actions
export const selectPattern = (s: RootState) => s.pattern

export default patternSlice.reducer
