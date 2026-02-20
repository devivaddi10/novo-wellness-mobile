import React from 'react'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import CognitiveIntroLayout from '../../../components/CognitiveIntroLayout'
import { Colors } from '../../../theme/colors'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function SequenceIntroScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  return (
    <CognitiveIntroLayout
      title="Sequence Story Builder"
      subtitle="Memorize steps in a story and type them back in order. 📚"
      badge="4"
      gradientColors={[Colors.navStart, Colors.navEnd]}
      sections={[
        {
          title: 'How to play',
          backgroundColor: '#E7FBF2',
          items: ['A short list of actions will appear', 'Memorize the order', 'Type the actions separated by spaces'],
        },
        {
          title: 'Why this helps',
          backgroundColor: '#E9F1FF',
          body: 'Sequencing supports planning, storytelling, and following multi-step instructions.',
        },
      ]}
      ctaLabel="Choose your challenge level"
      ctaIconName="layers"
      onPressCta={() => navigation.navigate('SequenceLevel')}
    />
  )
}
