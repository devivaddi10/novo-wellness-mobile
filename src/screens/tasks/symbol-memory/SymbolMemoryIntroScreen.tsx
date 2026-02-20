import React from 'react'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import CognitiveIntroLayout from '../../../components/CognitiveIntroLayout'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function SymbolMemoryIntroScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()

  return (
    <CognitiveIntroLayout
      title="Symbol Memory Flash"
      subtitle="Memorize fun emoji symbols and recall them in order! ✨"
      badge="5"
      gradientColors={['#FF2E88', '#003D5B']}
      sections={[
        {
          title: 'How to play',
          backgroundColor: '#FFE1F0',
          items: ['Watch a quick sequence of symbols', 'Memorize them in order', 'Type the symbols separated by spaces'],
        },
        {
          title: 'Why this helps',
          backgroundColor: '#E6FFF9',
          body: 'Strengthens visual working memory and quick recall under time pressure.',
        },
      ]}
      ctaLabel="Choose your challenge level"
      ctaIconName="layers"
      onPressCta={() => navigation.navigate('SymbolMemoryLevel')}
    />
  )
}
