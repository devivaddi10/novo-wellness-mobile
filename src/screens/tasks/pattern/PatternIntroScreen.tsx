import React from 'react'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import CognitiveIntroLayout from '../../../components/CognitiveIntroLayout'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function PatternIntroScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()

  return (
    <CognitiveIntroLayout
      title="Pattern Detective"
      subtitle="Find the rule and complete the sequence. 🕵️‍♀️"
      badge="3"
      gradientColors={['#A8E6CF', '#56CCF2']}
      sections={[
        {
          title: 'How to play',
          backgroundColor: '#FFF6DD',
          items: ['Look at the number pattern', 'Figure out the rule (e.g., +2 each time)', 'Type the next number'],
        },
        {
          title: 'Why this helps',
          backgroundColor: '#EEF7E7',
          body: 'Pattern spotting strengthens reasoning skills and supports problem-solving in math and logic.',
        },
      ]}
      ctaLabel="Choose your challenge level"
      ctaIconName="layers"
      onPressCta={() => navigation.navigate('PatternLevel')}
    />
  )
}
