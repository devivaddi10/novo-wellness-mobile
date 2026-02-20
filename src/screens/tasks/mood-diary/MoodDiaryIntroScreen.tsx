import React from 'react'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import CognitiveIntroLayout from '../../../components/CognitiveIntroLayout'
import { Colors } from '../../../theme/colors'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function MoodDiaryIntroScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()

  return (
    <CognitiveIntroLayout
      title="Mood Tracker"
      subtitle="Notice your emotions and build awareness through quick check-ins."
      badge="📓"
      gradientColors={[Colors.navStart, Colors.navEnd]}
      sections={[
        {
          title: 'How it works',
          backgroundColor: '#FFF3D6',
          items: ['Answer 5 quick prompts', 'Choose the emotion that fits best', 'Optional: add a short note'],
        },
        {
          title: 'Why this helps',
          backgroundColor: '#EAF4FF',
          body: 'Helps you notice patterns over time and practice naming your feelings.',
        },
      ]}
      ctaLabel="Choose your challenge level"
      ctaIconName="layers"
      onPressCta={() => navigation.navigate('MoodDiaryLevel')}
    />
  )
}
