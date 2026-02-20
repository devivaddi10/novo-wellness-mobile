import React from 'react'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import CognitiveIntroLayout from '../../../components/CognitiveIntroLayout'
import { Colors } from '../../../theme/colors'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function WordMemoryIntroScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()

  return (
    <CognitiveIntroLayout
      title="Word Memory Sprint"
      subtitle="Memorize and recall sequences of words fast! ⚡"
      badge="2"
      gradientColors={[Colors.navStart, Colors.navEnd]}
      sections={[
        {
          title: 'How to play',
          backgroundColor: '#FFE8EA',
          items: ['Watch a short list of words', 'Memorize them in order', 'Type all words separated by spaces'],
        },
        {
          title: 'Why this helps',
          backgroundColor: '#E8F7FF',
          body: 'Builds vocabulary retention and supports better reading comprehension and note-taking.',
        },
      ]}
      ctaLabel="Choose your challenge level"
      ctaIconName="layers"
      onPressCta={() => navigation.navigate('WordMemoryLevel')}
    />
  )
}
