import React from 'react'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import CognitiveIntroLayout from '../../../components/CognitiveIntroLayout'
import { Colors } from '../../../theme/colors'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function LightningIntroScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()

  return (
    <CognitiveIntroLayout
      title="Lightning Reflexes"
      subtitle="Tap fast on green, stay still on red — train speed and self-control."
      badge="⚡"
      gradientColors={[Colors.navStart, Colors.navEnd]}
      sections={[
        {
          title: 'How to play',
          backgroundColor: '#FFE7D6',
          items: [
            'Tap start, then watch the light',
            'Yellow means get ready',
            'Green means tap as fast as you can',
            'Red means don’t tap — waiting earns points',
          ],
        },
        {
          title: 'Why this helps',
          backgroundColor: '#E8FFFA',
          body: 'Reaction time and focus training supports faster decision-making and improved attention.',
        },
      ]}
      ctaLabel="Choose your challenge level"
      ctaIconName="layers"
      onPressCta={() => navigation.navigate('LightningLevel')}
    />
  )
}
