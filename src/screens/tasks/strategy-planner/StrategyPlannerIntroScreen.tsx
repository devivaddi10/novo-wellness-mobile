import React from 'react'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import CognitiveIntroLayout from '../../../components/CognitiveIntroLayout'
import { Colors } from '../../../theme/colors'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function StrategyPlannerIntroScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()

  return (
    <CognitiveIntroLayout
      title="Strategy Planner"
      subtitle="Solve planning challenges like Tower of Hanoi — and jump into Path Builder."
      badge="🗺️"
      gradientColors={[Colors.navStart, Colors.navEnd]}
      sections={[
        {
          title: 'How to play',
          backgroundColor: '#FFE9DC',
          items: ['Choose Tower of Hanoi or Path Builder', 'Move one disk at a time', 'Never place a larger disk on a smaller one'],
        },
        {
          title: 'Why this helps',
          backgroundColor: '#E6FAFF',
          body: 'Supports planning, decision-making, and flexible thinking in everyday situations.',
        },
      ]}
      ctaLabel="Choose your challenge"
      ctaIconName="layers"
      onPressCta={() => navigation.navigate('StrategyPlannerLevel')}
    />
  )
}
