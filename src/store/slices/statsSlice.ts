import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

type StatsState = {
  gamesCompleted: number
  currentLevel: "Easy" | "Hard" | "Expert"
  minutesTrained: number
  cluesFound: number
}

const initialState: StatsState = {
  gamesCompleted: 96,
  currentLevel: "Expert",
  minutesTrained: 2,
  cluesFound: 17,
}

const statsSlice = createSlice({
  name: "stats",
  initialState,
  reducers: {
    incrementGames(state, action: PayloadAction<number | undefined>) {
      state.gamesCompleted += action.payload ?? 1
    },
    setLevel(state, action: PayloadAction<StatsState["currentLevel"]>) {
      state.currentLevel = action.payload
    },
    addMinutes(state, action: PayloadAction<number>) {
      state.minutesTrained += action.payload
    },
    setClues(state, action: PayloadAction<number>) {
      state.cluesFound = action.payload
    },
  },
})

export const { incrementGames, setLevel, addMinutes, setClues } = statsSlice.actions
export default statsSlice.reducer
