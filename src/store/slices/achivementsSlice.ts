import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type BadgeCategory = 'Assessment' | 'Mood' | 'Journal' | 'Goals' | 'Engagement' | 'Learning';
export type BadgeMetric =
  | 'assessments'
  | 'moods'
  | 'journals'
  | 'goals_completed'
  | 'goals_total'
  | 'resource';

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: BadgeCategory;
  requirementText: string;
  metric: BadgeMetric;
  target: number;
  earned: boolean;
  earnedDate?: string;
}

export interface AchievementsState {
  badges: Badge[];
  totalPoints: number;
  level: number;
}

type StatsPayload = {
  assessments: number;
  moods: number;
  journals: number;
  goalsCompleted: number;
  goalsTotal: number;
};

const badgeCatalog: Omit<Badge, 'earned' | 'earnedDate'>[] = [
  {
    id: 'first_assessment',
    title: 'First Steps',
    description: 'Completed your first mental health assessment',
    icon: 'star-outline',
    category: 'Assessment',
    requirementText: 'Complete 1 assessment',
    metric: 'assessments',
    target: 1,
  },
  {
    id: 'assessment_streak_7',
    title: 'Consistent Checker',
    description: 'Completed assessments for 7 consecutive days',
    icon: 'calendar-outline',
    category: 'Assessment',
    requirementText: '7-day assessment streak',
    metric: 'assessments',
    target: 7,
  },
  {
    id: 'mood_tracker_week',
    title: 'Mood Master',
    description: 'Tracked your mood for 7 consecutive days',
    icon: 'happy-outline',
    category: 'Mood',
    requirementText: 'Track mood for 7 days',
    metric: 'moods',
    target: 7,
  },
  {
    id: 'first_journal',
    title: 'First Reflection',
    description: 'Wrote your first journal entry',
    icon: 'book-outline',
    category: 'Journal',
    requirementText: 'Write 1 journal entry',
    metric: 'journals',
    target: 1,
  },
  {
    id: 'journal_writer',
    title: 'Thoughtful Writer',
    description: 'Written 10 journal entries',
    icon: 'document-text-outline',
    category: 'Journal',
    requirementText: 'Write 10 journal entries',
    metric: 'journals',
    target: 10,
  },
  {
    id: 'journal_master',
    title: 'Journal Master',
    description: 'Written 25 journal entries',
    icon: 'library-outline',
    category: 'Journal',
    requirementText: 'Write 25 journal entries',
    metric: 'journals',
    target: 25,
  },
  {
    id: 'goal_achiever',
    title: 'Goal Getter',
    description: 'Completed your first wellness goal',
    icon: 'flag-outline',
    category: 'Goals',
    requirementText: 'Complete 1 wellness goal',
    metric: 'goals_completed',
    target: 1,
  },
  {
    id: 'wellness_warrior',
    title: 'Wellness Warrior',
    description: 'Used the platform for 30 consecutive days',
    icon: 'trophy-outline',
    category: 'Engagement',
    requirementText: '30-day platform streak',
    metric: 'resource',
    target: 30,
  },
  {
    id: 'resource_explorer',
    title: 'Resource Explorer',
    description: 'Explored all available resources',
    icon: 'compass-outline',
    category: 'Learning',
    requirementText: 'Visit all resource sections',
    metric: 'resource',
    target: 1,
  },
  {
    id: 'hydration-hero',
    title: 'Hydration Hero',
    description: '7-day hydration streak',
    icon: 'water-outline',
    category: 'Learning',
    requirementText: '7-day hydration streak',
    metric: 'resource',
    target: 7,
  },
  {
    id: 'first_exercise',
    title: 'First Exercise',
    description: 'Logged your first exercise session',
    icon: 'barbell-outline',
    category: 'Engagement',
    requirementText: 'Log 1 exercise session',
    metric: 'resource',
    target: 1,
  },
  {
    id: 'active_achiever',
    title: 'Active Achiever',
    description: 'Stayed active for 7 days',
    icon: 'walk-outline',
    category: 'Engagement',
    requirementText: '7-day activity streak',
    metric: 'resource',
    target: 7,
  },
  {
    id: 'hydration_starter',
    title: 'Hydration Starter',
    description: 'Tracked hydration for the first time',
    icon: 'water-outline',
    category: 'Learning',
    requirementText: 'Log hydration once',
    metric: 'resource',
    target: 1,
  },
  {
    id: 'first_sleep_log',
    title: 'First Sleep Log',
    description: 'Logged your first sleep entry',
    icon: 'moon-outline',
    category: 'Learning',
    requirementText: 'Log sleep once',
    metric: 'resource',
    target: 1,
  },
  {
    id: 'sleep_champion',
    title: 'Sleep Champion',
    description: 'Tracked sleep for 7 days',
    icon: 'bed-outline',
    category: 'Learning',
    requirementText: 'Track sleep for 7 days',
    metric: 'resource',
    target: 7,
  },
  {
    id: 'first_affirmation',
    title: 'First Affirmation',
    description: 'Completed your first affirmation',
    icon: 'heart-outline',
    category: 'Learning',
    requirementText: 'Complete 1 affirmation',
    metric: 'resource',
    target: 1,
  },
  {
    id: 'affirmation_streak_7',
    title: 'Self-Talk Streaker',
    description: '7-day Positive Self-Talk streak',
    icon: 'chatbubble-ellipses-outline',
    category: 'Learning',
    requirementText: '7-day self-talk streak',
    metric: 'resource',
    target: 7,
  },
  {
    id: 'first_gratitude',
    title: 'First Gratitude',
    description: 'Logged your first Gratitude practice',
    icon: 'sparkles-outline',
    category: 'Learning',
    requirementText: 'Complete gratitude once',
    metric: 'resource',
    target: 1,
  },
  {
    id: 'gratitude_guru',
    title: 'Gratitude Guru',
    description: '7-day Gratitude practice streak',
    icon: 'leaf-outline',
    category: 'Learning',
    requirementText: '7-day gratitude streak',
    metric: 'resource',
    target: 7,
  },
  {
    id: 'first_reframe',
    title: 'First Reframe',
    description: 'Completed Thought Reframing once',
    icon: 'refresh-outline',
    category: 'Learning',
    requirementText: 'Complete reframing once',
    metric: 'resource',
    target: 1,
  },
  {
    id: 'reframing_pro',
    title: 'Reframing Pro',
    description: '7-day Thought Reframing streak',
    icon: 'repeat-outline',
    category: 'Learning',
    requirementText: '7-day reframing streak',
    metric: 'resource',
    target: 7,
  },
  {
    id: 'consistency_star',
    title: 'Consistency Star',
    description: 'Completed a 4-week Growth Journal streak',
    icon: 'calendar-clear-outline',
    category: 'Journal',
    requirementText: '4-week Growth Journal streak',
    metric: 'journals',
    target: 28,
  },
];

const initialState: AchievementsState = {
  badges: badgeCatalog.map((b) => ({ ...b, earned: false })),
  totalPoints: 0,
  level: 1,
};

const getCurrentForBadge = (badge: Badge, stats: StatsPayload) => {
  switch (badge.metric) {
    case 'assessments':
      return stats.assessments;
    case 'moods':
      return stats.moods;
    case 'journals':
      return stats.journals;
    case 'goals_completed':
      return stats.goalsCompleted;
    case 'goals_total':
      return stats.goalsTotal;
    case 'resource':
    default:
      return 0;
  }
};

const achievementsSlice = createSlice({
  name: 'achievements',
  initialState,
  reducers: {
    recomputeBadges: (state, action: PayloadAction<StatsPayload>) => {
      const stats = action.payload;
      let earnedCount = 0;

      state.badges.forEach((badge) => {
        const current = getCurrentForBadge(badge, stats);
        const shouldEarn = badge.target > 0 ? current >= badge.target : false;
        if (shouldEarn && !badge.earned) {
          badge.earned = true;
          badge.earnedDate = new Date().toISOString();
        }
        if (badge.earned) earnedCount += 1;
      });

      state.totalPoints = earnedCount * 50;
      state.level = Math.floor(state.totalPoints / 100) + 1;
    },
    unlockBadge: (state, action: PayloadAction<string>) => {
      const badge = state.badges.find((b) => b.id === action.payload);
      if (badge && !badge.earned) {
        badge.earned = true;
        badge.earnedDate = new Date().toISOString();
        state.totalPoints += 50;
        state.level = Math.floor(state.totalPoints / 100) + 1;
      }
    },
  },
});

export const { recomputeBadges, unlockBadge } = achievementsSlice.actions;
export default achievementsSlice.reducer;