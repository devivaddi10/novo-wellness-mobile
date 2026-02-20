import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../Store'

export type Difficulty = 'easy' | 'medium' | 'hard'

type Config = { rounds: number; lengthRange: [number, number] }

const DIFF_CONFIG: Record<Difficulty, Config> = {
  easy: { rounds: 8, lengthRange: [3, 4] },
  medium: { rounds: 10, lengthRange: [4, 6] },
  hard: { rounds: 12, lengthRange: [6, 8] },
}

const BANK = [
  'Wake', 'Brush', 'Pack', 'Walk', 'Study', 'Snack', 'Play', 'Read', 'Write', 'Draw',
  'Cook', 'Clean', 'Call', 'Code', 'Sleep', 'Water', 'Stretch', 'Plan', 'Review', 'Practice'
]

function randInt(min: number, max: number) { return Math.floor(Math.random() * (max - min + 1)) + min }

function makeSteps(range: [number, number]) {
  const len = randInt(range[0], range[1])
  const out: string[] = []
  for (let i = 0; i < len; i++) out.push(BANK[randInt(0, BANK.length - 1)])
  return out
}

export interface SequenceState {
  status: 'idle' | 'in_progress' | 'completed'
  difficulty: Difficulty
  currentRound: number
  totalRounds: number
  steps: string[]
  score: number
  attempts: number
}

const initialState: SequenceState = {
  status: 'idle',
  difficulty: 'easy',
  currentRound: 0,
  totalRounds: 0,
  steps: [],
  score: 0,
  attempts: 0,
}

const sequenceSlice = createSlice({
  name: 'sequence',
  initialState,
  reducers: {
    setSequenceDifficulty(state, action: PayloadAction<Difficulty>) { state.difficulty = action.payload },
    startSequenceChallenge(state, action: PayloadAction<Difficulty | undefined>) {
      const diff = action.payload ?? state.difficulty
      const cfg = DIFF_CONFIG[diff]
      state.status = 'in_progress'
      state.difficulty = diff
      state.currentRound = 1
      state.totalRounds = cfg.rounds
      state.score = 0
      state.attempts = 0
      state.steps = makeSteps(cfg.lengthRange)
    },
    submitSequenceAnswer(state, action: PayloadAction<string>) {
      if (state.status !== 'in_progress') return
      const expected = state.steps.join(' ').trim().toLowerCase()
      const normalized = action.payload.trim().toLowerCase().replace(/\s+/g, ' ')
      const correct = normalized === expected
      state.attempts += 1
      if (correct) state.score += 1
      const cfg = DIFF_CONFIG[state.difficulty]
      if (state.currentRound < state.totalRounds) {
        state.currentRound += 1
        state.steps = makeSteps(cfg.lengthRange)
      } else {
        state.status = 'completed'
      }
    },
    exitSequenceChallenge() { return initialState },
  },
})

export const { setSequenceDifficulty, startSequenceChallenge, submitSequenceAnswer, exitSequenceChallenge } = sequenceSlice.actions
export const selectSequence = (s: RootState) => s.sequence

export default sequenceSlice.reducer
