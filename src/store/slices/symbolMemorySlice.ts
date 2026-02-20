import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../Store'

export type Difficulty = 'easy' | 'medium' | 'hard'

type Config = {
  rounds: number
  symbolsPerRound: [number, number]
}

const DIFF_CONFIG: Record<Difficulty, Config> = {
  easy: { rounds: 8, symbolsPerRound: [3, 4] },
  medium: { rounds: 10, symbolsPerRound: [4, 6] },
  hard: { rounds: 12, symbolsPerRound: [6, 8] },
}

const SYMBOLS = ['⭐','🎈','🍎','🎲','🎧','🚀','🌟','🍩','⚽','🎵','🧩','🍀','🔥','❄️','🌈','🎮','🪁','🦄','🛸','🎯']

function randInt(min: number, max: number) { return Math.floor(Math.random() * (max - min + 1)) + min }

function makeRound(range: [number, number]) {
  const len = randInt(range[0], range[1])
  const out: string[] = []
  for (let i = 0; i < len; i++) out.push(SYMBOLS[randInt(0, SYMBOLS.length - 1)])
  return out
}

export interface SymbolMemoryState {
  status: 'idle' | 'in_progress' | 'completed'
  difficulty: Difficulty
  currentRound: number
  totalRounds: number
  symbols: string[]
  score: number
  attempts: number
}

const initialState: SymbolMemoryState = {
  status: 'idle',
  difficulty: 'easy',
  currentRound: 0,
  totalRounds: 0,
  symbols: [],
  score: 0,
  attempts: 0,
}

const symbolMemorySlice = createSlice({
  name: 'symbolMemory',
  initialState,
  reducers: {
    setSymbolDifficulty(state, action: PayloadAction<Difficulty>) { state.difficulty = action.payload },
    startSymbolChallenge(state, action: PayloadAction<Difficulty | undefined>) {
      const diff = action.payload ?? state.difficulty
      const cfg = DIFF_CONFIG[diff]
      state.status = 'in_progress'
      state.difficulty = diff
      state.currentRound = 1
      state.totalRounds = cfg.rounds
      state.score = 0
      state.attempts = 0
      state.symbols = makeRound(cfg.symbolsPerRound)
    },
    submitSymbolAnswer(state, action: PayloadAction<string>) {
      if (state.status !== 'in_progress') return
      const expected = state.symbols.join(' ').trim()
      const normalized = action.payload.trim().replace(/\s+/g, ' ')
      const correct = normalized === expected
      state.attempts += 1
      if (correct) state.score += 1
      const cfg = DIFF_CONFIG[state.difficulty]
      if (state.currentRound < state.totalRounds) {
        state.currentRound += 1
        state.symbols = makeRound(cfg.symbolsPerRound)
      } else {
        state.status = 'completed'
      }
    },
    exitSymbolChallenge() { return initialState },
  },
})

export const { setSymbolDifficulty, startSymbolChallenge, submitSymbolAnswer, exitSymbolChallenge } = symbolMemorySlice.actions
export const selectSymbolMemory = (s: RootState) => s.symbolMemory

export default symbolMemorySlice.reducer
