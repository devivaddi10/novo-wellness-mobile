import React from 'react'
import { Text } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import CognitiveIntroLayout from '../../../components/CognitiveIntroLayout'
import { Colors } from '../../../theme/colors'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

const StroopIntroScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()

  return (
    <CognitiveIntroLayout
      title="Stroop Test"
      subtitle="Choose the color of the text, not the word itself."
      badge="🎨"
      gradientColors={[Colors.navStart, Colors.navEnd]}
      sections={[
        {
          title: 'How to play',
          backgroundColor: '#E0F7FF',
          items: ['Look at the word', 'Tap the INK color (ignore the word)', 'Answer quickly and accurately'],
        },
        {
          title: 'Example',
          backgroundColor: '#FFF1CC',
          body: (
            <Text style={{ color: '#6B6B74', lineHeight: 19, fontSize: 13 }}>
              If you see the word <Text style={{ fontWeight: '800', color: '#111827' }}>"RED"</Text> written in blue, tap{' '}
              <Text style={{ fontWeight: '800', color: '#111827' }}>"Blue"</Text>.
            </Text>
          ),
        },
        {
          title: 'Session',
          backgroundColor: '#E9FFF2',
          items: ['You will complete 20 trials'],
        },
      ]}
      ctaLabel="Start Test"
      ctaIconName="play"
      onPressCta={() => {
        navigation.navigate('StroopLevel')
      }}
    />
  )
}
export default StroopIntroScreen
