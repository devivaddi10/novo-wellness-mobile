import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { RootState } from "../Store"

type DailyMood = {
  day: string
  value: number
}

type ActionTile = {
  id: string
  title: string
  subtitle: string
  accent: "primary" | "accent" | "neutral"
}

type DailyGoal = {
  id: string
  icon: string
  title: string
  progress: number
  target: number
}

type Assessment = {
  id: string
  title: string
  schedule: string
  timeEstimate: string
  ctaLabel: string
}

type GoalHighlight = {
  id: string
  title: string
  description: string
  accent: "success" | "info"
}

interface WellnessState {
  greeting: string
  userName: string
  avatarUrl: string
  overallWellbeing: number
  weeklyProgress: number
  dailyProgressData: number[]
  dailyGoals: DailyGoal[]
  streaks: {
    sessions: number
    studyDays: number
    mindfulMinutes: number
  }
  actions: ActionTile[]
  nextAssessment: Assessment
  weeklyMood: DailyMood[]
  goalHighlights: GoalHighlight[]
  lastAssessmentArchetype?: string | null
}

const initialState: WellnessState = {
  greeting: "Good Afternoon",
  userName: "friend",
  avatarUrl: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=200",
  overallWellbeing: 0.75,
  weeklyProgress: 0.65,
  dailyProgressData: [65, 70, 45, 80, 60, 75, 85],
  dailyGoals: [
    {
      id: "1",
      icon: "🏃",
      title: "Morning Run",
      progress: 2.5,
      target: 5,
    },
    {
      id: "2",
      icon: "📚",
      title: "Reading",
      progress: 15,
      target: 30,
    },
    {
      id: "3",
      icon: "💧",
      title: "Water Intake",
      progress: 6,
      target: 8,
    },
  ],
  streaks: {
    sessions: 12,
    studyDays: 7,
    mindfulMinutes: 45,
  },
  actions: [
    {
      id: "assessment",
      title: "Take Assessment",
      subtitle: "Track your current mood",
      accent: "primary",
    },
    {
      id: "support",
      title: "Get Support",
      subtitle: "Chat with a mentor",
      accent: "accent",
    },
    {
      id: "resources",
      title: "Resources",
      subtitle: "Curated for you",
      accent: "neutral",
    },
    {
      id: "breathing",
      title: "Breathing Guide",
      subtitle: "5-min calm session",
      accent: "primary",
    },
  ],
  nextAssessment: {
    id: "weekly-check",
    title: "Weekly Mental Health Check",
    schedule: "Saturday 4:30 PM • 5 min",
    timeEstimate: "5 min",
    ctaLabel: "Reschedule Assessment",
  },
  weeklyMood: [
    { day: "Mon", value: 8 },
    { day: "Tue", value: 7 },
    { day: "Wed", value: 9 },
    { day: "Thu", value: 6 },
    { day: "Fri", value: 8 },
    { day: "Sat", value: 7 },
    { day: "Sun", value: 8 },
  ],
  goalHighlights: [
    {
      id: "mood",
      title: "Mood Improvement",
      description: "15% increase from last week",
      accent: "success",
    },
    {
      id: "goal",
      title: "Weekly Goal",
      description: "45 sessions completed",
      accent: "info",
    },
  ],
  lastAssessmentArchetype: null,
}
const wellnessSlice = createSlice({
  name: "wellness",
  initialState,
  reducers: {
    setLastAssessmentArchetype: (state, action: PayloadAction<string | null>) => {
      state.lastAssessmentArchetype = action.payload
    },
  },
})

export const selectWellness = (state: RootState) => state.wellness;

export const { setLastAssessmentArchetype } = wellnessSlice.actions

export default wellnessSlice.reducer;
