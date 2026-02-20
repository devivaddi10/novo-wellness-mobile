import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../Store'

export type Difficulty = 'easy' | 'medium' | 'hard'

export interface CalmBubbleState {
  status: 'idle' | 'in_progress' | 'completed'
  difficulty: Difficulty
  durationSec: number
  elapsedSec: number
  bubblesPopped: number
  startedAtMs?: number
}

function durationForDifficulty(d: Difficulty) {
  if (d === 'easy') return 60
  if (d === 'medium') return 120
  return 180
}

const initialState: CalmBubbleState = {
  status: 'idle',
  difficulty: 'easy',
  durationSec: 60,
  elapsedSec: 0,
  bubblesPopped: 0,
}

const calmBubbleSlice = createSlice({
  name: 'calmBubble',
  initialState,
  reducers: {
    setCalmBubbleDifficulty(state, action: PayloadAction<Difficulty>) {
      state.difficulty = action.payload
      state.durationSec = durationForDifficulty(action.payload)
    },
    startCalmBubble(state, action: PayloadAction<Difficulty | undefined>) {
      const diff = action.payload ?? state.difficulty
      state.status = 'in_progress'
      state.difficulty = diff
      state.durationSec = durationForDifficulty(diff)
      state.elapsedSec = 0
      state.bubblesPopped = 0
      state.startedAtMs = Date.now()
    },
    tickCalmBubble(state) {
      if (state.status !== 'in_progress') return
      state.elapsedSec += 1
      if (state.elapsedSec >= state.durationSec) {
        state.status = 'completed'
      }
    },
    popBubble(state) {
      if (state.status !== 'in_progress') return
      state.bubblesPopped += 1
    },
    exitCalmBubble() {
      return initialState
    },
  },
})

export const { setCalmBubbleDifficulty, startCalmBubble, tickCalmBubble, popBubble, exitCalmBubble } =
  calmBubbleSlice.actions

export const selectCalmBubble = (s: RootState) => s.calmBubble

export default calmBubbleSlice.reducer
