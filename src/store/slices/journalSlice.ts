import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface JournalEntry {
  id: string;
  prompt: string;
  content: string;
  date: string;
  mood?: string;
}

interface JournalState {
  entries: JournalEntry[];
  prompts: string[];
}

const initialState: JournalState = {
  entries: [],
  prompts: [
    'What are you grateful for today?',
    'Describe a moment that made you smile',
    'What challenge did you overcome?',
    'How did you practice self-care today?',
  ],
};

const journalSlice = createSlice({
  name: 'journal',
  initialState,
  reducers: {
    addEntry: (state, action: PayloadAction<JournalEntry>) => {
      state.entries.unshift(action.payload);
    },
    deleteEntry: (state, action: PayloadAction<string>) => {
      state.entries = state.entries.filter(e => e.id !== action.payload);
    },
  },
});

export const { addEntry, deleteEntry } = journalSlice.actions;
export default journalSlice.reducer;