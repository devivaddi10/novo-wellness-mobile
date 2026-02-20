import React from 'react'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import CognitiveIntroLayout from '../../../components/CognitiveIntroLayout'
import { Colors } from '../../../theme/colors'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function EmpathyRolePlayIntroScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()

  return (
    <CognitiveIntroLayout
      title="Empathy Role-play"
      subtitle="Choose compassionate responses in real-life scenarios."
      badge="💬"
      gradientColors={[Colors.navStart, Colors.navEnd]}
      sections={[
        {
          title: 'How to play',
          backgroundColor: '#E9FFF2',
          items: ['Read a scenario', 'Pick the most empathetic response', 'Earn points for supportive choices'],
        },
        {
          title: 'Why this helps',
          backgroundColor: '#FFEAF6',
          body: 'Helps build empathy and communication skills by practicing supportive responses.',
        },
      ]}
      ctaLabel="Choose your challenge level"
      ctaIconName="layers"
      onPressCta={() => navigation.navigate('EmpathyRolePlayLevel')}
    />
  )
}
