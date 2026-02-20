import React, { useMemo, useState } from "react"
import { View, Text, StyleSheet, ScrollView, StatusBar, TouchableOpacity } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Colors } from "../../theme/colors"
import { useAppSelector, useAppDispatch, RootState } from "../../store/Store"
import StatsContainer from "../../components/StatsContainer"
import TaskCard from "../../components/TaskCard"
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../navigation/TasksStack'
import { setMode } from '../../store/slices/numberMemorySlice'
import Icon from 'react-native-vector-icons/Ionicons'

const CognitiveTasksScreen = () => {
  const { gamesCompleted, currentLevel, minutesTrained } = useAppSelector((s: RootState) => s.stats)
  const [activeCategory, setActiveCategory] = useState('memory')
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const dispatch = useAppDispatch()


  type TaskItem = {
    id: string
    title: string
    difficulty: string
    duration: string
    points: number
    gradientColors: string[]
    mascot?: string
    imageSource?: any
    description?: string
    route?: keyof TasksStackParamList
    numberMemoryMode?: 'forward' | 'backward'
  }

  const memoryTasks: TaskItem[] = [
    {
      id: '1',
      title: 'Number Memory Challenge',
      difficulty: 'Medium',
      duration: '4-6 min',
      points: 40,
      gradientColors: ['#A8E6CF', '#56CCF2'],
      mascot: '🧮',
      imageSource: require('../../../cognitive task images/11.webp'),
      description: 'Test how many digits you can remember ..',
      route: 'NumberMemoryIntro',
      numberMemoryMode: 'forward',
    },
    {

      id: '2',
      title: 'Pattern Detective',
      difficulty: 'Medium',
      duration: '5-8 min',
      points: 50,
      gradientColors: ['#A8E6CF', '#56CCF2'],
      mascot: '🧩',
      imageSource: require('../../../cognitive task images/12.webp'),
      description: 'Spot and remember patterns in colorful grids as they become more complex.',
      route: 'PatternIntro',
    },
    {
      id: '3',
      title: 'Word Memory Sprint',
      difficulty: 'Medium',
      duration: '5-8 min',
      points: 50,
      gradientColors: ['#A8E6CF', '#56CCF2'],
      mascot: '⚡',
      imageSource: require('../../../cognitive task images/13.webp'),
      description: 'Memorize word lists quickly and recall them before the timer runs out.',
      route: 'WordMemoryIntro',
    },
    {
      id: '4',
      title: 'Sequence Story Builder',
      difficulty: 'Hard',
      duration: '6-10 min',
      points: 60,
      gradientColors: ['#A8E6CF', '#56CCF2'],
      mascot: '✨',
      imageSource: require('../../../cognitive task images/14.webp'),
      description: 'Rebuild a story by placing events back in.',
      route: 'SequenceIntro',
    },
  ]

  const focusTasks: TaskItem[] = [
    {
      id: '1',
      title: 'Colour mind Trick(Stroop test)',
      difficulty: 'Medium',
      duration: '3-4 min',
      points: 40,
      gradientColors: ['#A8E6CF', '#56CCF2'],
      mascot: '🔍',
      imageSource: require('../../../cognitive task images/21.webp'),
      description: 'Identify the color of the text, not the word itself.',
      route: 'StroopIntro',
    },
    {
      id: '2',
      title: 'Lightning reflexes',
      difficulty: 'Medium',
      duration: '3-5 min',
      points: 40,
      gradientColors: ['#A8E6CF', '#56CCF2'],
      mascot: '📚',
      imageSource: require('../../../cognitive task images/22.webp'),
      description: 'React as quickly as possible to visual to test your processing speed.',
      route: 'LightningIntro',
    },
    {
      id: '3',
      title: 'Focus marathon',
      difficulty: 'Hard',
      duration: '5-10 min',
      points: 60,
      gradientColors: ['#A8E6CF', '#56CCF2'],
      mascot: '🎯',
      imageSource: require('../../../cognitive task images/23.webp'),
      description: 'A attention task requiring you to focus on a object for extended periods.',
      route: 'FocusMarathonIntro',
    },
    // Adding back Number Memory Backward for completeness if needed or moving to "Advanced"? 
    // Keeping it simple as per request to match images mostly.
  ]

  const socialTasks: TaskItem[] = [
    {
      id: '1',
      title: ' Emotion Detective',
      difficulty: 'Medium',
      duration: '4-6 min',
      points: 45,
      gradientColors: ['#A8E6CF', '#56CCF2'],
      mascot: '🔍',
      imageSource: require('../../../cognitive task images/31.webp'),
      description: 'Identify emotions from facial expressions and situational cues.',
      route: 'EmotionDetectiveIntro',
    },
    {
      id: '2',
      title: 'Calm bubble challenge',
      difficulty: 'Easy',
      duration: '3-5 min',
      points: 35,
      gradientColors: ['#A8E6CF', '#56CCF2'],
      mascot: '🔍',
      imageSource: require('../../../cognitive task images/32.webp'),
      description: 'Pop bubbles to release stress and practice ...',
      route: 'CalmBubbleIntro',
    },



    {
      id: '3',
      title: 'Mood Dairy Adventure',
      difficulty: 'Medium',
      duration: '5-8 min',
      points: 50,
      gradientColors: ['#A8E6CF', '#56CCF2'],
      mascot: '🔍',
      imageSource: require('../../../cognitive task images/33.webp'),
      description: 'Track and reflect on your daily moods and...',
      route: 'MoodDiaryIntro',
    },
    {
      id: '4',
      title: 'Empathy role-play',
      difficulty: 'Medium',
      duration: '5-8 min',
      points: 45,
      gradientColors: ['#A8E6CF', '#56CCF2'],
      mascot: '🔍',
      imageSource: require('../../../cognitive task images/34.webp'),
      description: 'Step into someone else\'s shoes and choose the compassionate response.',
      route: 'EmpathyRolePlayIntro',
    },
  ]

  const AdvancedTasks: TaskItem[] = [
    {
      id: '1',
      title: ' Multi-task master',
      difficulty: 'Expert',
      duration: '8-12 min',
      points: 100,
      gradientColors: ['#A8E6CF', '#56CCF2'],
      mascot: '',
      imageSource: require('../../../cognitive task images/41.webp'),
      description: 'Manage multiple objectives simultaneously without losing accuracy.',
      route: 'MultiTaskMasterIntro',
    },
    {
      id: '2',
      title: 'logic puzzle Quest',
      difficulty: 'Hard',
      duration: '6-10 min',
      points: 75,
      gradientColors: ['#A8E6CF', '#56CCF2'],
      mascot: '',
      imageSource: require('../../../cognitive task images/42.webp'),
      description: 'Solve complex logical problems to unlock the next stage.',
      route: 'LogicPuzzleIntro',
    },
    {
      id: '3',
      title: 'Spatial puzzle Explorer',
      difficulty: 'Hard',
      duration: '8-10 min',
      points: 80,
      gradientColors: ['#A8E6CF', '#56CCF2'],
      mascot: '',
      imageSource: require('../../../cognitive task images/43.webp'),
      description: 'Navigate through 3D mazes and manipulate .',
      route: 'SpatialPuzzleIntro',
    },
    {
      id: '4',
      title: 'Strategy Planner',
      difficulty: 'Medium',
      duration: '6-8 min',
      points: 75,
      gradientColors: ['#A8E6CF', '#56CCF2'],
      mascot: '',
      imageSource: require('../../../cognitive task images/43.webp'),
      description: 'Plan a sequence of moves to achieve a goal with limited resources.',
      route: 'StrategyPlannerIntro',
    },
    {
      id: '5',
      title: 'Path Builder',
      difficulty: 'Medium',
      duration: '4-8 min',
      points: 80,
      gradientColors: ['#A8E6CF', '#56CCF2'],
      mascot: '',
      imageSource: require('../../../cognitive task images/31.webp'),
      description: 'Plan a route to the goal while avoiding obstacles, then execute your plan.',
      route: 'PathBuilderIntro',
    },
    {
      id: '6',
      title: 'Bloxorz',
      difficulty: 'Hard',
      duration: '3-6 min',
      points: 90,
      gradientColors: ['#A8E6CF', '#56CCF2'],
      mascot: '',
      imageSource: require('../../../cognitive task images/43.webp'),
      description: 'Roll the block to the goal without falling off the tiles.',
      route: 'BloxorzIntro',
    },
  ]

  const displayedTasks = activeCategory === 'memory' ? memoryTasks : activeCategory === 'focus' ? focusTasks : activeCategory === 'advanced' ? AdvancedTasks : socialTasks
  const totalGames = memoryTasks.length + focusTasks.length + socialTasks.length

  const categories = useMemo(
    () => [
      { id: 'memory', label: 'Memory', icon: 'hardware-chip-outline', accent: '#2563EB' },
      { id: 'focus', label: 'Focus', icon: 'eye-outline', accent: '#7C3AED' },
      { id: 'social', label: 'Social', icon: 'people-outline', accent: '#059669' },
      { id: 'advanced', label: 'Advanced', icon: 'rocket-outline', accent: '#EA580C' },
    ],
    []
  )


  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: Colors.headerBackground }]}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" translucent={false} />
      <View style={[styles.headerGrad, { backgroundColor: Colors.headerBackground }]}>
        <Text style={styles.headerTitle}>Cognitive Tasks</Text>
      </View>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled
      >
        {/* Stats Container */}
        <StatsContainer
          gamesCompleted={gamesCompleted}
          currentLevel={currentLevel}
          minutesTrained={minutesTrained}
          totalGames={totalGames}
        />

        {/* Category Tabs – pill style in white card */}
        <View style={styles.tabsOuter}>
          <View style={styles.tabsCard}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.tabsScrollContent}
              bounces={false}
            >
              {categories.map((c) => {
                const active = activeCategory === c.id
                return (
                  <TouchableOpacity
                    key={c.id}
                    activeOpacity={0.82}
                    onPress={() => setActiveCategory(c.id)}
                    style={[
                      styles.tabPill,
                      active
                        ? { backgroundColor: c.accent }
                        : { backgroundColor: 'rgba(15,23,42,0.05)' },
                    ]}
                    accessibilityRole="button"
                  >
                    <Icon
                      name={c.icon}
                      size={14}
                      color={active ? '#fff' : '#64748B'}
                      style={{ marginRight: 5 }}
                    />
                    <Text
                      style={[
                        styles.tabPillText,
                        active
                          ? { color: '#fff', fontWeight: '800' }
                          : { color: '#64748B', fontWeight: '600' },
                      ]}
                    >
                      {c.label}
                    </Text>
                  </TouchableOpacity>
                )
              })}
            </ScrollView>
          </View>
        </View>

        {/* Task Grid */}
        <View style={styles.taskGrid}>
          {displayedTasks.map((task) => {
            const onPress = task.route
              ? () => {
                const route = task.route
                if (!route) return
                if (route === 'NumberMemoryIntro') {
                  dispatch(setMode(task.numberMemoryMode || 'forward'))
                }
                navigation.navigate(route as never)
              }
              : undefined
            return (
              <View key={task.id} style={styles.taskCardWrapper}>
                <TaskCard
                  title={task.title}
                  difficulty={task.difficulty}
                  duration={task.duration}
                  points={task.points}
                  gradientColors={task.gradientColors}
                  mascot={task.mascot}
                  imageSource={task.imageSource}
                  onPress={onPress}
                />
              </View>
            )
          })}
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  headerGrad: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: '700' },
  scrollView: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingBottom: 12,
  },
  tabsOuter: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  tabsCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: 'rgba(17,24,39,0.07)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 4,
  },
  tabsScrollContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 4,
  },
  tabPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 999,
  },
  tabPillText: {
    fontSize: 13,
    includeFontPadding: false,
  },
  taskGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 10,
    gap: 12,
  },
  taskCardWrapper: {
    width: '48%',
    marginBottom: 12,
  },
  bottomSpacer: { height: 120 },
})
export default CognitiveTasksScreen