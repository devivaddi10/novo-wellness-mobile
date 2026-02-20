import React from 'react'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import CognitiveIntroLayout from '../../../components/CognitiveIntroLayout'
import { Colors } from '../../../theme/colors'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function BloxorzIntroScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>() 

  return (
    <CognitiveIntroLayout
      title="Bloxorz"
      subtitle="Roll the block to the goal without falling. Train spatial reasoning and planning."
      badge="🧱"
      gradientColors={[Colors.navStart, Colors.navEnd]}
      sections={[
        {
          title: 'How to play',
          backgroundColor: '#E0F2FE',
          items: ['Use the controls to roll the block', 'Stay on the tiles', 'Reach the goal tile while standing upright'],
        },
        {
          title: 'Why this helps',
          backgroundColor: '#EEF2FF',
          body: 'Encourages planning ahead, mental rotation, and flexible problem-solving.',
        },
      ]}
      ctaLabel="Choose a stage"
      ctaIconName="layers"
      onPressCta={() => navigation.navigate('BloxorzLevel')}
    />
  )
}
