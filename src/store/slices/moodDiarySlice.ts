import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../Store'

export type Difficulty = 'easy' | 'medium' | 'hard'

export interface MoodDiaryState {
  status: 'idle' | 'in_progress' | 'completed'
  difficulty: Difficulty
  currentIndex: number
  totalQuestions: number
  questionIds: number[]
  selectedEmotionId: string
  note: string
  entries: Array<{ questionId: number; emotionId: string; note?: string }>
  usedQuestionIds: number[]
}

type EmotionOption = { id: string; label: string; emoji: string }

export const MOOD_TRACKER_EMOTIONS: EmotionOption[] = [
  { id: 'happy', label: 'Happy', emoji: '😊' },
  { id: 'sad', label: 'Sad', emoji: '😢' },
  { id: 'angry', label: 'Angry', emoji: '😠' },
  { id: 'anxious', label: 'Anxious', emoji: '😰' },
  { id: 'excited', label: 'Excited', emoji: '🤩' },
  { id: 'calm', label: 'Calm', emoji: '😌' },
  { id: 'frustrated', label: 'Frustrated', emoji: '😤' },
  { id: 'grateful', label: 'Grateful', emoji: '🙏' },
]

type Question = { id: number; text: string }

const QUESTIONS: Question[] = [
  { id: 1, text: 'You helped a classmate clean up — how did that feel?' },
  { id: 2, text: 'A teacher praised your hard work in class today — how did that moment feel?' },
  { id: 3, text: 'You got irritated easily today — how did that feel inside?' },
  { id: 4, text: 'The teacher gave you a sticker — how was that for you?' },
  { id: 5, text: 'You stayed focused through a tough lesson — how did that feel inside?' },
  { id: 6, text: 'You completed something difficult — what was that like for you?' },
  { id: 7, text: 'You forgot your lunch — how was that situation for you?' },
  { id: 8, text: 'Someone misunderstood your words — how was that experience?' },
  { id: 9, text: 'You practiced deep breathing — how did that feel in your body?' },
  { id: 10, text: 'A parent said “I’m proud of you” — how did that feel?' },
  { id: 11, text: 'The school bus was noisy — how did that make you feel?' },
  { id: 12, text: 'A friend didn’t keep a promise — how was that for you?' },
  { id: 13, text: 'You stayed up late studying — how did the next day feel?' },
  { id: 14, text: 'You forgot an answer during a test — how did that feel inside?' },
  { id: 15, text: 'You played outside in the fresh air — how was that experience?' },
]

function buildSessionQuestions(usedIds: Set<number>, total: number) {
  const pool = QUESTIONS.filter((q) => !usedIds.has(q.id))
  const source = pool.length >= total ? pool : QUESTIONS
  const picked: number[] = []

  while (picked.length < total && picked.length < source.length) {
    const q = source[Math.floor(Math.random() * source.length)]
    if (!q) break
    if (picked.includes(q.id)) continue
    picked.push(q.id)
  }

  return picked
}

export function getMoodTrackerQuestionText(questionId: number) {
  return QUESTIONS.find((q) => q.id === questionId)?.text ?? 'How did that feel?'
}

const initialState: MoodDiaryState = {
  status: 'idle',
  difficulty: 'easy',
  currentIndex: 0,
  totalQuestions: 0,
  questionIds: [],
  selectedEmotionId: '',
  note: '',
  entries: [],
  usedQuestionIds: [],
}

const moodDiarySlice = createSlice({
  name: 'moodDiary',
  initialState,
  reducers: {
    setMoodDiaryDifficulty(state, action: PayloadAction<Difficulty>) {
      state.difficulty = action.payload
    },
    startMoodDiary(state, action: PayloadAction<Difficulty | undefined>) {
      const diff = action.payload ?? state.difficulty
      const total = 5
      const used = new Set(state.usedQuestionIds)

      state.status = 'in_progress'
      state.difficulty = diff
      state.currentIndex = 0
      state.totalQuestions = total
      state.questionIds = buildSessionQuestions(used, total)
      state.selectedEmotionId = ''
      state.note = ''
      state.entries = []
    },
    setMoodEmotion(state, action: PayloadAction<string>) {
      state.selectedEmotionId = action.payload
    },
    setMoodNote(state, action: PayloadAction<string>) {
      state.note = action.payload
    },
    nextMoodStep(state) {
      if (state.status !== 'in_progress') return

      const qid = state.questionIds[state.currentIndex]
      if (!qid) return
      if (!state.selectedEmotionId) return

      const note = state.note.trim() ? state.note.trim() : undefined
      state.entries.push({ questionId: qid, emotionId: state.selectedEmotionId, note })
      state.usedQuestionIds = Array.from(new Set([...state.usedQuestionIds, qid]))

      state.selectedEmotionId = ''
      state.note = ''

      if (state.currentIndex + 1 < state.totalQuestions) {
        state.currentIndex += 1
      } else {
        state.status = 'completed'
      }
    },
    exitMoodDiary() {
      return initialState
    },
  },
})

export const {
  setMoodDiaryDifficulty,
  startMoodDiary,
  setMoodEmotion,
  setMoodNote,
  nextMoodStep,
  exitMoodDiary,
} = moodDiarySlice.actions

export const selectMoodDiary = (s: RootState) => s.moodDiary

export default moodDiarySlice.reducer
