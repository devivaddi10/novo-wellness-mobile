import React from 'react'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import CognitiveIntroLayout from '../../../components/CognitiveIntroLayout'
import { Colors } from '../../../theme/colors'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function LogicPuzzleIntroScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()

  return (
    <CognitiveIntroLayout
      title="Logic Puzzle Quest"
      subtitle="Solve quick logic and pattern questions."
      badge="🧩"
      gradientColors={[Colors.navStart, Colors.navEnd]}
      sections={[
        {
          title: 'How to play',
          backgroundColor: '#EFFFF2',
          items: ['Read the puzzle', 'Choose the best answer', 'Try to be fast and accurate'],
        },
        {
          title: 'Why this helps',
          backgroundColor: '#FFF4E8',
          body: 'Strengthens logical reasoning and improves focus when solving problems.',
        },
      ]}
      ctaLabel="Choose your challenge level"
      ctaIconName="layers"
      onPressCta={() => navigation.navigate('LogicPuzzleLevel')}
    />
  )
}
