import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../Store'

export type Difficulty = 'easy' | 'medium' | 'expert'

type Question = {
  prompt: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface LogicPuzzleState {
  status: 'idle' | 'in_progress' | 'completed'
  difficulty: Difficulty
  phase: 'question' | 'feedback'
  currentIndex: number
  totalQuestions: number
  questions: Question[]
  correct: number
  attempts: number
  reactionTimesMs: number[]
  questionStartedAtMs?: number

  lastSelectedIndex: number | null
  lastWasCorrect: boolean | null
  completedPending: boolean
}

const PUZZLES: Record<Difficulty, Question[]> = {
  easy: [
    {
      prompt: 'If all cats are animals, and Fluffy is a cat, what can we conclude?',
      options: ['Fluffy is an animal', 'All animals are cats', 'Fluffy is not an animal', "We can't conclude anything"],
      correctIndex: 0,
      explanation: 'Since all cats are animals and Fluffy is a cat, Fluffy must be an animal.',
    },
    {
      prompt: 'Tom is taller than Jerry. Jerry is taller than Spike. Who is the shortest?',
      options: ['Tom', 'Jerry', 'Spike', 'They are all the same height'],
      correctIndex: 2,
      explanation: 'If Tom > Jerry > Spike, then Spike is the shortest.',
    },
    {
      prompt: "If it's raining, then the ground is wet. The ground is wet. What can we conclude?",
      options: ['It is raining', 'It is not raining', 'It might be raining', 'The ground is dry'],
      correctIndex: 2,
      explanation: "The ground could be wet for other reasons (sprinkler, etc.), so we can't be certain it's raining.",
    },
  ],
  medium: [
    {
      prompt: 'In a class of 30 students, 18 like pizza, 12 like burgers, and 8 like both. How many like neither?',
      options: ['8', '10', '12', '6'],
      correctIndex: 0,
      explanation: 'Pizza only: 10, Burger only: 4, Both: 8. Total who like either: 22. Neither: 30-22 = 8.',
    },
    {
      prompt: 'Five friends sit in a row. Alice is not next to Bob. Charlie is between Alice and Dave. Bob is at one end. Where is Eve?',
      options: ['Next to Alice', 'Next to Charlie', 'At the other end', 'Between Dave and Bob'],
      correctIndex: 2,
      explanation: "If Bob is at one end and Alice can't be next to him, the arrangement works with Eve at the other end.",
    },
    {
      prompt: 'A bat and ball cost $1.10 total. The bat costs $1 more than the ball. How much does the ball cost?',
      options: ['10 cents', '5 cents', '15 cents', '1 cent'],
      correctIndex: 1,
      explanation: 'If ball = x, then bat = x + $1. So x + (x + $1) = $1.10, meaning 2x = $0.10, so x = $0.05.',
    },
  ],
  expert: [
    {
      prompt: 'Four people need to cross a bridge at night with one flashlight. It takes them 1, 2, 5, and 10 minutes respectively. Only two can cross at once. What is the minimum time?',
      options: ['17 minutes', '19 minutes', '15 minutes', '21 minutes'],
      correctIndex: 0,
      explanation: '1&2 go (2min), 1 returns (1min), 5&10 go (10min), 2 returns (2min), 1&2 go (2min). Total: 17min.',
    },
    {
      prompt: 'You have 12 balls, one weighs different. Using a balance scale only 3 times, how do you find the odd ball?',
      options: ['Impossible with 3 weighings', 'Compare 4 vs 4, then narrow down', 'Compare 6 vs 6 first', 'Weigh them all individually'],
      correctIndex: 1,
      explanation: 'Divide into 3 groups of 4. First weighing tells you which group. Second weighing within that group, third confirms.',
    },
    {
      prompt: "A prisoner can see the hats of two others but not his own. There are 3 white hats and 2 black hats total. If he can't determine his hat color after observing, what color hats do the others wear?",
      options: ['Both white', 'Both black', 'One white, one black', 'Not enough information'],
      correctIndex: 0,
      explanation: "If either wore black, he'd know his was white (since only 2 black total). Since he can't tell, both others wear white.",
    },
  ],
}

function buildQuestions(difficulty: Difficulty) {
  return PUZZLES[difficulty]
}

export function scorePercent(correct: number, total: number) {
  if (total <= 0) return 0
  return Math.round((correct / total) * 100)
}

const initialState: LogicPuzzleState = {
  status: 'idle',
  difficulty: 'easy',
  phase: 'question',
  currentIndex: 0,
  totalQuestions: 0,
  questions: [],
  correct: 0,
  attempts: 0,
  reactionTimesMs: [],

  lastSelectedIndex: null,
  lastWasCorrect: null,
  completedPending: false,
}

const logicPuzzleSlice = createSlice({
  name: 'logicPuzzle',
  initialState,
  reducers: {
    setLogicDifficulty(state, action: PayloadAction<Difficulty>) {
      state.difficulty = action.payload
    },
    startLogicPuzzle(state, action: PayloadAction<{ difficulty: Difficulty }>) {
      const diff = action.payload.difficulty
      const qs = buildQuestions(diff)
      const total = qs.length
      state.status = 'in_progress'
      state.difficulty = diff
      state.phase = 'question'
      state.currentIndex = 0
      state.totalQuestions = total
      state.questions = qs
      state.correct = 0
      state.attempts = 0
      state.reactionTimesMs = []
      state.questionStartedAtMs = Date.now()

      state.lastSelectedIndex = null
      state.lastWasCorrect = null
      state.completedPending = false
    },
    answerLogic(state, action: PayloadAction<number>) {
      if (state.status !== 'in_progress') return
      if (state.phase !== 'question') return
      const q = state.questions[state.currentIndex]
      if (!q) return

      const now = Date.now()
      if (typeof state.questionStartedAtMs === 'number') {
        state.reactionTimesMs.push(Math.max(0, now - state.questionStartedAtMs))
      }

      state.attempts += 1

      const wasCorrect = action.payload === q.correctIndex
      if (wasCorrect) state.correct += 1

      state.lastSelectedIndex = action.payload
      state.lastWasCorrect = wasCorrect
      state.phase = 'feedback'

      state.completedPending = state.currentIndex + 1 >= state.totalQuestions
    },
    advanceLogic(state) {
      if (state.status !== 'in_progress') return
      if (state.phase !== 'feedback') return

      if (state.completedPending) {
        state.status = 'completed'
        return
      }

      state.currentIndex += 1
      state.phase = 'question'
      state.questionStartedAtMs = Date.now()
      state.lastSelectedIndex = null
      state.lastWasCorrect = null
      state.completedPending = false
    },
    exitLogicPuzzle() {
      return initialState
    },
  },
})

export const { setLogicDifficulty, startLogicPuzzle, answerLogic, advanceLogic, exitLogicPuzzle } = logicPuzzleSlice.actions

export const selectLogicPuzzle = (s: RootState) => s.logicPuzzle

export default logicPuzzleSlice.reducer
