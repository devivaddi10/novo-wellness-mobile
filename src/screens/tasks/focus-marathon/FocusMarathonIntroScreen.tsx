import React from 'react'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import CognitiveIntroLayout from '../../../components/CognitiveIntroLayout'
import { Colors } from '../../../theme/colors'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function FocusMarathonIntroScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()

  return (
    <CognitiveIntroLayout
      title="Focus Marathon"
      subtitle="Test sustained attention by tracking a moving target for longer and longer."
      badge="🎯"
      gradientColors={[Colors.navStart, Colors.navEnd]}
      sections={[
        {
          title: 'How to play',
          backgroundColor: '#F4FFD6',
          items: [
            'Tap the moving target circle',
            'Avoid misses (tapping outside the target)',
            'Ignore distractions on higher levels',
          ],
        },
        {
          title: 'Why this helps',
          backgroundColor: '#E8EEFF',
          body: 'Sustained attention practice supports better focus during reading, studying, and exams.',
        },
      ]}
      ctaLabel="Choose your challenge level"
      ctaIconName="layers"
      onPressCta={() => navigation.navigate('FocusMarathonLevel')}
    />
  )
}
