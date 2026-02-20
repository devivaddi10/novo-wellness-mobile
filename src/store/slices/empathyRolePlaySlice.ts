import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../Store'

import {
  scenariosByCategory,
  type EmpathyScenario,
  type EmpathyResponse,
} from '../../../cognitive-games/cognitive-games/empathy-scenarios'

export type Difficulty = 'easy' | 'medium' | 'hard'

type EmpathyCategoryKey = keyof typeof scenariosByCategory

function shuffle<T>(arr: T[]) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = a[i]
    a[i] = a[j]
    a[j] = tmp
  }
  return a
}

function scoreForResponseType(t: EmpathyResponse['type']) {
  if (t === 'best') return 2
  if (t === 'good') return 1
  return 0
}

export interface EmpathyRolePlayState {
  status: 'idle' | 'in_progress' | 'completed'
  difficulty: Difficulty
  currentIndex: number
  totalScenarios: number
  scenarios: EmpathyScenario[]
  points: number
  usedQuestionIds: number[]
  selectedResponseText: string
  selectedResponseType?: EmpathyResponse['type']
}

function buildSessionQuestions(usedIds: Set<number>) {
  const categories: EmpathyCategoryKey[] = ['friendship', 'family', 'school', 'online', 'community']
  const selected: EmpathyScenario[] = []

  for (const cat of categories) {
    const all = scenariosByCategory[cat]
    const available = all.filter((s) => !usedIds.has(s.id))
    const pool = available.length > 0 ? available : all
    const picked = pool[Math.floor(Math.random() * pool.length)]
    if (picked) selected.push(picked)
  }

  return shuffle(selected)
}

const initialState: EmpathyRolePlayState = {
  status: 'idle',
  difficulty: 'easy',
  currentIndex: 0,
  totalScenarios: 0,
  scenarios: [],
  points: 0,
  usedQuestionIds: [],
  selectedResponseText: '',
}

const empathyRolePlaySlice = createSlice({
  name: 'empathyRolePlay',
  initialState,
  reducers: {
    setEmpathyDifficulty(state, action: PayloadAction<Difficulty>) {
      state.difficulty = action.payload
    },
    startEmpathyRolePlay(state, action: PayloadAction<Difficulty | undefined>) {
      const diff = action.payload ?? state.difficulty
      const total = 5
      const used = new Set(state.usedQuestionIds)
      state.status = 'in_progress'
      state.difficulty = diff
      state.currentIndex = 0
      state.totalScenarios = total
      state.scenarios = buildSessionQuestions(used)
      state.points = 0
      state.selectedResponseText = ''
      state.selectedResponseType = undefined
    },
    answerEmpathy(state, action: PayloadAction<string>) {
      if (state.status !== 'in_progress') return
      const scenario = state.scenarios[state.currentIndex]
      if (!scenario) return
      const selected = scenario.responses.find((r) => r.text === action.payload)
      if (!selected) return

      state.selectedResponseText = selected.text
      state.selectedResponseType = selected.type
      state.points += scoreForResponseType(selected.type)
      state.usedQuestionIds = Array.from(new Set([...state.usedQuestionIds, scenario.id]))
    },
    nextEmpathyScenario(state) {
      if (state.status !== 'in_progress') return
      if (!state.selectedResponseText) return

      state.selectedResponseText = ''
      state.selectedResponseType = undefined

      if (state.currentIndex + 1 < state.totalScenarios) {
        state.currentIndex += 1
      } else {
        state.status = 'completed'
      }
    },
    exitEmpathyRolePlay() {
      return initialState
    },
  },
})

export const { setEmpathyDifficulty, startEmpathyRolePlay, answerEmpathy, nextEmpathyScenario, exitEmpathyRolePlay } =
  empathyRolePlaySlice.actions

export const selectEmpathyRolePlay = (s: RootState) => s.empathyRolePlay

export default empathyRolePlaySlice.reducer
