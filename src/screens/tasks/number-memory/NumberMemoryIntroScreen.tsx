import React from 'react'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import CognitiveIntroLayout from '../../../components/CognitiveIntroLayout'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function NumberMemoryIntroScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()

  return (
    <CognitiveIntroLayout
      title="Number Memory Challenge"
      subtitle="Test your memory power with number sequences! 🧠"
      badge="1"
      gradientColors={['#A8E6CF', '#56CCF2']}
      sections={[
        {
          title: 'How to play',
          backgroundColor: '#E4FBF8',
          items: [
            'Watch the numbers appear on screen',
            'Memorize the sequence in order',
            'Type the numbers back when prompted',
            'Later rounds may require BACKWARD entry',
          ],
        },
        {
          title: 'Why this helps',
          backgroundColor: '#FFF4E8',
          body: 'Strong number memory helps with mental math, remembering formulas, and following multi-step instructions in school!',
        },
      ]}
      ctaLabel="Choose your challenge level"
      ctaIconName="layers"
      onPressCta={() => navigation.navigate('NumberMemoryLevel')}
    />
  )
}
