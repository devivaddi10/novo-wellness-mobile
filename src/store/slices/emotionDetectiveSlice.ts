import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../Store'

export type Difficulty = 'easy' | 'medium' | 'hard'

export type EmotionName =
  | 'Happy'
  | 'Sad'
  | 'Angry'
  | 'Scared'
  | 'Surprised'
  | 'Disgusted'
  | 'Tired'
  | 'Love'
  | 'Thinking'
  | 'Peaceful'

type Question = {
  emoji: string
  correct: EmotionName
  options: string[]
}

export interface EmotionDetectiveState {
  status: 'idle' | 'in_progress' | 'completed'
  difficulty: Difficulty
  currentIndex: number
  totalQuestions: number
  questions: Question[]
  correct: number
  attempts: number
  reactionTimesMs: number[]
  questionStartedAtMs?: number
}

const QUESTIONS: Question[] = [
  { emoji: '😊', correct: 'Happy', options: ['Happy', 'Excited', 'Calm', 'Proud'] },
  { emoji: '😢', correct: 'Sad', options: ['Sad', 'Tired', 'Worried', 'Disappointed'] },
  { emoji: '😠', correct: 'Angry', options: ['Angry', 'Frustrated', 'Annoyed', 'Serious'] },
  { emoji: '😨', correct: 'Scared', options: ['Scared', 'Shocked', 'Nervous', 'Anxious'] },
  { emoji: '😲', correct: 'Surprised', options: ['Surprised', 'Amazed', 'Confused', 'Curious'] },
  { emoji: '🤢', correct: 'Disgusted', options: ['Disgusted', 'Sick', 'Uncomfortable', 'Disappointed'] },
  { emoji: '😴', correct: 'Tired', options: ['Tired', 'Bored', 'Sleepy', 'Relaxed'] },
  { emoji: '😍', correct: 'Love', options: ['Love', 'Happy', 'Excited', 'Admiring'] },
  { emoji: '🤔', correct: 'Thinking', options: ['Thinking', 'Confused', 'Curious', 'Doubtful'] },
  { emoji: '😌', correct: 'Peaceful', options: ['Peaceful', 'Content', 'Calm', 'Satisfied'] },
]

function totalForDifficulty(d: Difficulty) {
  if (d === 'easy') return 6
  if (d === 'medium') return 8
  return 10
}

function buildQuestions(total: number) {
  return QUESTIONS.slice(0, Math.min(total, QUESTIONS.length))
}

export function scorePercent(correct: number, total: number) {
  if (total <= 0) return 0
  return Math.round((correct / total) * 100)
}

const initialState: EmotionDetectiveState = {
  status: 'idle',
  difficulty: 'easy',
  currentIndex: 0,
  totalQuestions: 0,
  questions: [],
  correct: 0,
  attempts: 0,
  reactionTimesMs: [],
}

const emotionDetectiveSlice = createSlice({
  name: 'emotionDetective',
  initialState,
  reducers: {
    setEmotionDetectiveDifficulty(state, action: PayloadAction<Difficulty>) {
      state.difficulty = action.payload
    },
    startEmotionDetective(state, action: PayloadAction<{ difficulty: Difficulty }>) {
      const diff = action.payload.difficulty
      const total = totalForDifficulty(diff)
      state.status = 'in_progress'
      state.difficulty = diff
      state.currentIndex = 0
      state.totalQuestions = total
      state.questions = buildQuestions(total)
      state.correct = 0
      state.attempts = 0
      state.reactionTimesMs = []
      state.questionStartedAtMs = Date.now()
    },
    answerEmotion(state, action: PayloadAction<string>) {
      if (state.status !== 'in_progress') return
      const q = state.questions[state.currentIndex]
      if (!q) return

      const now = Date.now()
      if (typeof state.questionStartedAtMs === 'number') {
        state.reactionTimesMs.push(Math.max(0, now - state.questionStartedAtMs))
      }

      state.attempts += 1
      if (action.payload === q.correct) state.correct += 1

      if (state.currentIndex + 1 < state.totalQuestions) {
        state.currentIndex += 1
        state.questionStartedAtMs = Date.now()
      } else {
        state.status = 'completed'
      }
    },
    exitEmotionDetective() {
      return initialState
    },
  },
})

export const { setEmotionDetectiveDifficulty, startEmotionDetective, answerEmotion, exitEmotionDetective } =
  emotionDetectiveSlice.actions

export const selectEmotionDetective = (s: RootState) => s.emotionDetective

export default emotionDetectiveSlice.reducer
