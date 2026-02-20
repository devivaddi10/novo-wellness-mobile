import React from 'react'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import CognitiveIntroLayout from '../../../components/CognitiveIntroLayout'
import { Colors } from '../../../theme/colors'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function CalmBubbleIntroScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()

  return (
    <CognitiveIntroLayout
      title="Calm Bubble Challenge"
      subtitle="Pop bubbles to relax and practice mindful attention."
      badge="🫧"
      gradientColors={[Colors.navStart, Colors.navEnd]}
      sections={[
        {
          title: 'How to play',
          backgroundColor: '#E6FAFF',
          items: ['Start the session', 'Tap “Pop” whenever you feel ready', 'Focus on steady breathing while you play'],
        },
        {
          title: 'Why this helps',
          backgroundColor: '#FFF4D6',
          body: 'Supports calming skills and mindful attention—useful before stressful moments.',
        },
      ]}
      ctaLabel="Choose your challenge level"
      ctaIconName="layers"
      onPressCta={() => navigation.navigate('CalmBubbleLevel')}
    />
  )
}
