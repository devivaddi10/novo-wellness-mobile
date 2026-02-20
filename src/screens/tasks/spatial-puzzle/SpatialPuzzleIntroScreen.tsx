import React from 'react'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import CognitiveIntroLayout from '../../../components/CognitiveIntroLayout'
import { Colors } from '../../../theme/colors'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function SpatialPuzzleIntroScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()

  return (
    <CognitiveIntroLayout
      title="Spatial Puzzle Explorer"
      subtitle="Solve grid puzzles by rotating and placing pieces to match the target pattern."
      badge="🧭"
      gradientColors={[Colors.navStart, Colors.navEnd]}
      sections={[
        {
          title: 'How to play',
          backgroundColor: '#EEFFF3',
          items: ['Pick a level and a target pattern', 'Select a piece and rotate it if needed', 'Tap the grid to place pieces (mistakes add up)'],
        },
        {
          title: 'Why this helps',
          backgroundColor: '#EAF4FF',
          body: 'Improves spatial reasoning and mental rotation—skills used in STEM and everyday navigation.',
        },
      ]}
      ctaLabel="Choose your challenge level"
      ctaIconName="layers"
      onPressCta={() => navigation.navigate('SpatialPuzzleLevel')}
    />
  )
}
