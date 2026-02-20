import { configureStore } from "@reduxjs/toolkit"
import { useDispatch, useSelector, type TypedUseSelectorHook } from "react-redux"
import authReducer from "./slices/authSlice"
import wellnessReducer from "./slices/wellnessSlice"
import moodReducer from './slices/moodSlice';
import journalReducer from './slices/journalSlice';
import goalsReducer from './slices/goalSlice';
import achievementsReducer from './slices/achivementsSlice';
import tasksReducer from './slices/TaskSlice';
import statsReducer from "./slices/statsSlice"
import numberMemoryReducer from './slices/numberMemorySlice'
import wordMemoryReducer from './slices/wordMemorySlice'
import patternReducer from './slices/patternSlice'
import sequenceReducer from './slices/sequenceSlice'
import symbolMemoryReducer from './slices/symbolMemorySlice'
import stroopReducer from './slices/stroopSlice'
import lightningReflexReducer from './slices/lightningReflexSlice'
import focusMarathonReducer from './slices/focusMarathonSlice'
import emotionDetectiveReducer from './slices/emotionDetectiveSlice'
import calmBubbleReducer from './slices/calmBubbleSlice'
import moodDiaryReducer from './slices/moodDiarySlice'
import empathyRolePlayReducer from './slices/empathyRolePlaySlice'
import multiTaskMasterReducer from './slices/multiTaskMasterSlice'
import logicPuzzleReducer from './slices/logicPuzzleSlice'
import spatialPuzzleReducer from './slices/spatialPuzzleSlice'
import strategyPlannerReducer from './slices/strategyPlannerSlice'
import pathBuilderReducer from './slices/pathBuilderSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    
    wellness: wellnessReducer,
    mood: moodReducer,
    journal: journalReducer,
    goals: goalsReducer,
    achievements: achievementsReducer,
    tasks: tasksReducer,
    stats: statsReducer,
    numberMemory: numberMemoryReducer,
    wordMemory: wordMemoryReducer,
    pattern: patternReducer,
    sequence: sequenceReducer,
    symbolMemory: symbolMemoryReducer,
    stroop: stroopReducer,
    lightningReflex: lightningReflexReducer,
    focusMarathon: focusMarathonReducer,
    emotionDetective: emotionDetectiveReducer,
    calmBubble: calmBubbleReducer,
    moodDiary: moodDiaryReducer,
    empathyRolePlay: empathyRolePlayReducer,
    multiTaskMaster: multiTaskMasterReducer,
    logicPuzzle: logicPuzzleReducer,
    spatialPuzzle: spatialPuzzleReducer,
    strategyPlanner: strategyPlannerReducer,
    pathBuilder: pathBuilderReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // These checks are great for catching mistakes but can be slow in dev when actions/state are large.
      // Disable them in development to remove the 128ms warnings; production already disables them.
      immutableCheck: __DEV__ ? false : undefined,
      serializableCheck: __DEV__
        ? false
        : {
            ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
          },
    }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

// Typed hooks for Redux
export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
