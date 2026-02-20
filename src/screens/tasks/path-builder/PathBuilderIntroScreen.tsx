import React from 'react'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import CognitiveIntroLayout from '../../../components/CognitiveIntroLayout'
import { Colors } from '../../../theme/colors'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function PathBuilderIntroScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()

  return (
    <CognitiveIntroLayout
      title="Path Builder"
      subtitle="Plan a path, then run it. Train planning and working memory."
      badge="🧭"
      gradientColors={[Colors.navStart, Colors.navEnd]}
      sections={[
        {
          title: 'How to play',
          backgroundColor: '#E0F2FE',
          items: [
            'Pick a difficulty level',
            'Plan moves to reach the goal',
            'Avoid obstacles and walls',
            'Execute your plan and see if it works',
          ],
        },
        {
          title: 'Why this helps',
          backgroundColor: '#EEF2FF',
          body: 'Planning ahead, holding steps in mind, and adjusting after mistakes helps build executive function skills.',
        },
      ]}
      ctaLabel="Choose your challenge level"
      ctaIconName="layers"
      onPressCta={() => navigation.navigate('PathBuilderLevel')}
    />
  )
}
