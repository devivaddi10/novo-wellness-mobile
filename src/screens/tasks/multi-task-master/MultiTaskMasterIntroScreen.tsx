import React from 'react'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import CognitiveIntroLayout from '../../../components/CognitiveIntroLayout'
import { Colors } from '../../../theme/colors'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function MultiTaskMasterIntroScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()

  return (
    <CognitiveIntroLayout
      title="Multi-task Master"
      subtitle="Manage two tasks at once: color matching and quick math."
      badge="🧠"
      gradientColors={[Colors.navStart, Colors.navEnd]}
      sections={[
        {
          title: 'How to play',
          backgroundColor: '#FFE3EA',
          items: ['Pick the correct color choice', 'Solve the math problem', 'Submit when both answers are selected'],
        },
        {
          title: 'Why this helps',
          backgroundColor: '#E8F7FF',
          body: 'Trains task-switching and working memory—skills needed for complex problem solving.',
        },
      ]}
      ctaLabel="Choose your challenge level"
      ctaIconName="layers"
      onPressCta={() => navigation.navigate('MultiTaskMasterLevel')}
    />
  )
}
