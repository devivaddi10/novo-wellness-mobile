import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../Store';

 const toDayKey = (d: Date) => {
   const y = d.getFullYear();
   const m = String(d.getMonth() + 1).padStart(2, '0');
   const day = String(d.getDate()).padStart(2, '0');
   return `${y}-${m}-${day}`;
 };

interface MoodState {
  currentMood: string | null;
  moodHistory: Array<{ mood: string; date: string; note?: string }>;
  selectedDate: string;
}

const initialState: MoodState = {
  currentMood: null,
  moodHistory: [],
  selectedDate: new Date().toISOString(),
};

const moodSlice = createSlice({
  name: 'mood',
  initialState,
  reducers: {
    setMood: (state, action: PayloadAction<{ mood: string; note?: string; dateISO?: string }>) => {
      state.currentMood = action.payload.mood;

      const when = action.payload.dateISO ? new Date(action.payload.dateISO) : new Date();
      const dayKey = toDayKey(when);
      const existingIdx = state.moodHistory.findIndex(e => toDayKey(new Date(e.date)) === dayKey);

      if (existingIdx >= 0) {
        state.moodHistory[existingIdx] = {
          ...state.moodHistory[existingIdx],
          mood: action.payload.mood,
          date: when.toISOString(),
          note: action.payload.note,
        };
      } else {
        state.moodHistory.push({
          mood: action.payload.mood,
          date: when.toISOString(),
          note: action.payload.note,
        });
      }
    },
    setSelectedDate: (state, action: PayloadAction<string>) => {
      state.selectedDate = action.payload;
    },
  },
});

export const { setMood, setSelectedDate } = moodSlice.actions;
export const selectMood = (state: RootState) => state.mood;
export default moodSlice.reducer;