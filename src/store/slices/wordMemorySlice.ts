import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../Store'

export interface WordMemoryState {
  status: 'idle' | 'in_progress' | 'completed'
  phase: 'countdown' | 'display' | 'recall'
  levelId: number
  mode: GameMode
  category: Category
  countdown: number
  sequence: string[]
  displayIdx: number
  recallTimeSec: number | null
  targetWordCount: number
  startedAtMs: number | null
  lastSummary?: WordMemorySummary
}

export type GameMode = 'classic' | 'speed' | 'chain' | 'ordered' | 'picture'
export type Category = 'general' | 'science' | 'geography' | 'history' | 'math' | 'literature'

export type WordMemoryLevel = {
  id: number
  wordCount: number
  displayTime: number
  name: string
  baseXP: number
}

export const WORD_MEMORY_LEVELS: WordMemoryLevel[] = [
  { id: 1, wordCount: 3, displayTime: 2500, name: 'Memory Rookie', baseXP: 50 },
  { id: 2, wordCount: 4, displayTime: 2300, name: 'Word Explorer', baseXP: 60 },
  { id: 3, wordCount: 5, displayTime: 2000, name: 'Memory Sprint', baseXP: 70 },
  { id: 4, wordCount: 6, displayTime: 2000, name: 'Recall Master', baseXP: 80 },
  { id: 5, wordCount: 7, displayTime: 1500, name: 'Focus Champion', baseXP: 90 },
  { id: 6, wordCount: 8, displayTime: 1500, name: 'Memory Elite', baseXP: 100 },
  { id: 7, wordCount: 9, displayTime: 1000, name: 'Recall Genius', baseXP: 120 },
  { id: 8, wordCount: 10, displayTime: 1000, name: 'Word Master', baseXP: 140 },
]

export const WORD_MEMORY_MODE_CONFIG: Record<
  GameMode,
  { label: string; unlockLevel: number; multiplier: number }
> = {
  classic: { label: 'Classic', unlockLevel: 1, multiplier: 1.0 },
  speed: { label: 'Speed Round', unlockLevel: 3, multiplier: 1.5 },
  chain: { label: 'Chain Memory', unlockLevel: 4, multiplier: 1.3 },
  ordered: { label: 'Mixed Up', unlockLevel: 5, multiplier: 1.2 },
  picture: { label: 'Picture Clues', unlockLevel: 6, multiplier: 1.1 },
}

export const WORD_MEMORY_CATEGORIES: Record<Category, { name: string; words: string[] }> = {
  general: {
    name: 'General Vocabulary',
    words: [
      'apple',
      'river',
      'dream',
      'mountain',
      'sunset',
      'garden',
      'ocean',
      'forest',
      'thunder',
      'crystal',
      'meadow',
      'whisper',
      'shadow',
      'breeze',
      'horizon',
      'valley',
      'storm',
      'flower',
      'mirror',
      'candle',
    ],
  },
  science: {
    name: 'Science Terms',
    words: [
      'molecule',
      'gravity',
      'ecosystem',
      'electron',
      'photon',
      'nucleus',
      'catalyst',
      'organism',
      'membrane',
      'compound',
      'element',
      'reaction',
      'energy',
      'matter',
      'plasma',
      'atom',
      'cell',
      'protein',
      'enzyme',
      'carbon',
    ],
  },
  geography: {
    name: 'Geography',
    words: [
      'continent',
      'delta',
      'glacier',
      'plateau',
      'canyon',
      'peninsula',
      'archipelago',
      'tundra',
      'savanna',
      'fjord',
      'lagoon',
      'estuary',
      'valley',
      'summit',
      'basin',
      'desert',
      'island',
      'mountain',
      'river',
      'ocean',
    ],
  },
  history: {
    name: 'History',
    words: [
      'revolution',
      'empire',
      'civilization',
      'dynasty',
      'conquest',
      'treaty',
      'renaissance',
      'monarchy',
      'republic',
      'colony',
      'alliance',
      'rebellion',
      'reform',
      'legacy',
      'heritage',
      'kingdom',
      'battle',
      'victory',
      'culture',
      'ancient',
    ],
  },
  math: {
    name: 'Math Concepts',
    words: [
      'fraction',
      'geometry',
      'theorem',
      'equation',
      'variable',
      'integer',
      'polygon',
      'radius',
      'diameter',
      'tangent',
      'coefficient',
      'exponent',
      'logarithm',
      'matrix',
      'vector',
      'angle',
      'circle',
      'square',
      'triangle',
      'formula',
    ],
  },
  literature: {
    name: 'Literature Words',
    words: [
      'metaphor',
      'narrative',
      'poem',
      'sonnet',
      'prose',
      'verse',
      'stanza',
      'rhyme',
      'alliteration',
      'imagery',
      'symbolism',
      'theme',
      'character',
      'plot',
      'dialogue',
      'story',
      'novel',
      'author',
      'chapter',
      'fiction',
    ],
  },
}

const MIXED_WORD_BANK: string[] = Array.from(
  new Set(Object.values(WORD_MEMORY_CATEGORIES).flatMap((c) => c.words))
)

export type WordMemorySummary = {
  levelId: number
  levelName: string
  totalWords: number
  correct: number
  accuracyPct: number
  timeMs: number
  points: number
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}

function getStars(pct: number) {
  if (pct >= 90) return 3
  if (pct >= 70) return 2
  if (pct >= 50) return 1
  return 0
}

function shuffled<T>(arr: T[]) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function getLevel(levelId: number) {
  return WORD_MEMORY_LEVELS.find((l) => l.id === levelId) ?? WORD_MEMORY_LEVELS[0]
}

export function getDisplayTimeMs(levelId: number, mode: GameMode) {
  if (mode === 'speed') return 500
  return getLevel(levelId).displayTime
}

export function getTargetWordCount(levelId: number, mode: GameMode) {
  const lv = getLevel(levelId)
  if (mode === 'speed') return 15
  if (mode === 'chain') return clamp(lv.wordCount, 5, 10)
  return lv.wordCount
}

function makeSequence(category: Category, count: number) {
  return shuffled(MIXED_WORD_BANK).slice(0, count)
}

const initialState: WordMemoryState = {
  status: 'idle',
  phase: 'countdown',
  levelId: 1,
  mode: 'classic',
  category: 'general',
  countdown: 3,
  sequence: [],
  displayIdx: 0,
  recallTimeSec: null,
  targetWordCount: 3,
  startedAtMs: null,
}

const wordMemorySlice = createSlice({
  name: 'wordMemory',
  initialState,
  reducers: {
    setWordMemorySelection(
      state,
      action: PayloadAction<{ levelId: number; mode: GameMode; category: Category }>
    ) {
      state.levelId = action.payload.levelId
      state.mode = action.payload.mode
      state.category = action.payload.category
      state.targetWordCount = getTargetWordCount(action.payload.levelId, action.payload.mode)
    },
    startWordMemory(
      state,
      action: PayloadAction<{ levelId: number; mode: GameMode; category: Category; startedAtMs: number }>
    ) {
      state.status = 'in_progress'
      state.phase = 'countdown'
      state.levelId = action.payload.levelId
      state.mode = action.payload.mode
      state.category = action.payload.category
      state.countdown = 3
      state.displayIdx = 0
      state.recallTimeSec = null
      state.startedAtMs = action.payload.startedAtMs
      state.targetWordCount = getTargetWordCount(action.payload.levelId, action.payload.mode)
      const initialCount = state.mode === 'chain' ? 3 : state.targetWordCount
      state.sequence = makeSequence(state.category, initialCount)
      state.lastSummary = undefined
    },
    tickWordMemoryCountdown(state) {
      if (state.status !== 'in_progress' || state.phase !== 'countdown') return
      if (state.countdown > 0) state.countdown -= 1
      if (state.countdown <= 0) {
        state.phase = 'display'
        state.displayIdx = 0
      }
    },
    advanceWordMemoryDisplay(state) {
      if (state.status !== 'in_progress' || state.phase !== 'display') return
      if (state.displayIdx < state.sequence.length) state.displayIdx += 1
      if (state.displayIdx >= state.sequence.length) {
        state.phase = 'recall'
        if (state.mode === 'chain') state.recallTimeSec = null
        else if (state.mode === 'ordered' || state.mode === 'picture') state.recallTimeSec = 999
        else if (state.mode === 'speed') state.recallTimeSec = 45
        else state.recallTimeSec = 60
      }
    },
    tickWordMemoryRecall(state) {
      if (state.status !== 'in_progress' || state.phase !== 'recall') return
      if (state.recallTimeSec == null) return
      if (state.recallTimeSec > 0) state.recallTimeSec -= 1
    },
    submitWordMemoryAnswer(
      state,
      action: PayloadAction<{ answer: string; timeMs: number }>
    ) {
      if (state.status !== 'in_progress' || state.phase !== 'recall') return
      const expected = state.sequence.map((w) => w.toLowerCase())
      const normalized = action.payload.answer.trim().toLowerCase().replace(/\s+/g, ' ')
      const parts = normalized ? normalized.split(' ') : []

      let hits = 0
      if (state.mode === 'ordered' || state.mode === 'picture' || state.mode === 'chain') {
        for (let i = 0; i < expected.length; i++) {
          if ((parts[i] ?? '').trim() && parts[i] === expected[i]) hits += 1
        }
      } else {
        const uniq = Array.from(new Set(parts.filter(Boolean)))
        const expSet = new Set(expected)
        for (const w of uniq) if (expSet.has(w)) hits += 1
      }

      const total = expected.length
      const pct = total > 0 ? Math.round((hits / total) * 100) : 0

      if (state.mode === 'chain' && hits === total && total < state.targetWordCount) {
        const bank = MIXED_WORD_BANK
        const used = new Set(state.sequence)
        const remaining = bank.filter((w: string) => !used.has(w))
        const next = remaining.length
          ? remaining[Math.floor(Math.random() * remaining.length)]
          : bank[Math.floor(Math.random() * bank.length)]
        state.sequence = [...state.sequence, next]
        state.displayIdx = 0
        state.phase = 'display'
        state.recallTimeSec = null
        return
      }

      const lv = getLevel(state.levelId)
      const stars = getStars(pct)
      const base = lv.baseXP
      const mult = WORD_MEMORY_MODE_CONFIG[state.mode].multiplier
      const points = Math.round(base * mult) + stars * 10
      state.status = 'completed'
      state.phase = 'recall'
      state.lastSummary = {
        levelId: lv.id,
        levelName: lv.name,
        totalWords: total,
        correct: hits,
        accuracyPct: pct,
        timeMs: action.payload.timeMs,
        points,
      }
    },
    exitWordMemory() {
      return initialState
    },
  },
})

export const {
  setWordMemorySelection,
  startWordMemory,
  tickWordMemoryCountdown,
  advanceWordMemoryDisplay,
  tickWordMemoryRecall,
  exitWordMemory,
} = wordMemorySlice.actions

export const submitWordMemoryAnswer = wordMemorySlice.actions.submitWordMemoryAnswer

export const submitWordMemoryAttempt = submitWordMemoryAnswer

export const selectWordMemory = (s: RootState) => s.wordMemory
export const selectWordMemoryLevel = (s: RootState) => getLevel(s.wordMemory.levelId)

export default wordMemorySlice.reducer
