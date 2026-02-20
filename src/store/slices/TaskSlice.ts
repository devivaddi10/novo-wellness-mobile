// src/store/slices/tasksSlice.ts
import { createSlice, PayloadAction, createSelector } from '@reduxjs/toolkit'
import { RootState } from '../Store'

type SkillTabKey = 'memory' | 'focus'
type ResourceTabKey = 'mind' | 'sleep' | 'energy' | 'calm'

export interface Task {
  id: string
  title: string
  skill: SkillTabKey
  difficulty: 'Beginner' | 'Intermediate' | 'Expert'
  minutes: number
  imageUrl: string
  rating: number
  plays: number
}

export interface Resource {
  id: string
  title: string
  description: string
  category: ResourceTabKey
  imageUrl: string
  accent: string
}

interface TasksState {
  stats: {
    questsCompleted: number
    currentLevel: string
    minutesTrained: number
  }
  selectedSkillTab: SkillTabKey
  selectedResourceTab: ResourceTabKey
  tasks: Task[]
  resources: Resource[]
}

const initialState: TasksState = {
  stats: {
    questsCompleted: 96,
    currentLevel: 'Expert',
    minutesTrained: 2,
  },
  selectedSkillTab: 'memory',
  selectedResourceTab: 'mind',
  tasks: [
    {
      id: 't1',
      title: 'Number Memory Challenge',
      skill: 'memory',
      difficulty: 'Beginner',
      minutes: 4,
      rating: 4.8,
      plays: 4200,
      imageUrl:
        'https://images.unsplash.com/photo-1529336953121-ad319a1303ae?w=1200&q=60&auto=format',
    },
    {
      id: 't2',
      title: 'Pattern Detective',
      skill: 'memory',
      difficulty: 'Intermediate',
      minutes: 6,
      rating: 4.6,
      plays: 3680,
      imageUrl:
        'https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?w=1200&q=60&auto=format',
    },
    {
      id: 't3',
      title: 'Word Memory Sprint',
      skill: 'focus',
      difficulty: 'Beginner',
      minutes: 5,
      rating: 4.7,
      plays: 5120,
      imageUrl:
        'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=60&auto=format',
    },
    {
      id: 't4',
      title: 'Sequence Study Builder',
      skill: 'focus',
      difficulty: 'Expert',
      minutes: 8,
      rating: 4.9,
      plays: 2980,
      imageUrl:
        'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=1200&q=60&auto=format',
    },
  ],
  resources: [
    {
      id: 'r1',
      title: 'Stress Management',
      description:
        'Practical techniques to reduce pressure and improve resilience.',
      category: 'mind',
      accent: '#CDEEF0',
      imageUrl:
        'https://images.unsplash.com/photo-1527236438218-d82077ae1f85?w=1200&q=60&auto=format',
    },
    {
      id: 'r2',
      title: 'Sleep & Relaxation',
      description:
        'Bedtime routines and science-backed strategies for deeper sleep.',
      category: 'sleep',
      accent: '#DDE8FF',
      imageUrl:
        'https://images.unsplash.com/photo-1506818144585-21d228a2fd1c?w=1200&q=60&auto=format',
    },
    {
      id: 'r3',
      title: 'Healthy Mind Habits',
      description:
        'Daily cognitive habits to keep your brain energized and sharp.',
      category: 'energy',
      accent: '#D9F6E8',
      imageUrl:
        'https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=1200&q=60&auto=format',
    },
    {
      id: 'r4',
      title: 'Focus & Study Skill',
      description:
        'Evidence-based methods to concentrate better and retain more.',
      category: 'calm',
      accent: '#FFECD6',
      imageUrl:
        'https://images.unsplash.com/photo-1496317899792-9d7dbcd928a1?w=1200&q=60&auto=format',
    },
  ],
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setSelectedSkillTab(state, action: PayloadAction<SkillTabKey>) {
      state.selectedSkillTab = action.payload
    },
    setSelectedResourceTab(state, action: PayloadAction<ResourceTabKey>) {
      state.selectedResourceTab = action.payload
    },
  },
})

export const { setSelectedSkillTab, setSelectedResourceTab } = tasksSlice.actions

// Selectors
export const selectStats = (s: RootState) => s.tasks.stats
export const selectSelectedSkillTab = (s: RootState) => s.tasks.selectedSkillTab
export const selectSelectedResourceTab = (s: RootState) =>
  s.tasks.selectedResourceTab

export const selectTasksForSelectedSkill = createSelector(
  [(state: RootState) => state.tasks.tasks, selectSelectedSkillTab],
  (tasks: Task[], key: SkillTabKey) => tasks.filter((t: Task) => t.skill === key)
)

export const selectResourcesForSelectedCategory = createSelector(
  [(state: RootState) => state.tasks.resources, selectSelectedResourceTab],
  (resources: Resource[], key: ResourceTabKey) => resources.filter((r: Resource) => r.category === key)
)

export default tasksSlice.reducer