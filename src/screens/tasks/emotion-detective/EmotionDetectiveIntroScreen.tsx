import React from 'react'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import CognitiveIntroLayout from '../../../components/CognitiveIntroLayout'
import { Colors } from '../../../theme/colors'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function EmotionDetectiveIntroScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()

  return (
    <CognitiveIntroLayout
      title="Emotion Detective"
      subtitle="Spot the emotion and build social awareness."
      badge="🤝"
      gradientColors={[Colors.navStart, Colors.navEnd]}
      sections={[
        {
          title: 'How to play',
          backgroundColor: '#FFE3EC',
          items: ['Read a short situation', 'Choose the emotion that matches', 'Try to answer quickly and accurately'],
        },
        {
          title: 'Why this helps',
          backgroundColor: '#E6F7FF',
          body: 'Builds emotional recognition and supports stronger communication and relationships.',
        },
      ]}
      ctaLabel="Choose your challenge level"
      ctaIconName="layers"
      onPressCta={() => navigation.navigate('EmotionDetectiveLevel')}
    />
  )
}
