import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import BuddySafeScreen, { type BuddySafeTopicId } from '../screens/BuddySafeScreen'
import BuddySafeTopicDetailScreen from '../screens/BuddySafeTopicDetailScreen'
import BuddySafeLearnMoreScreen from '../screens/BuddySafeLearnMoreScreen'
import BuddySafeWebViewScreen from '../screens/BuddySafeViewScreen'

export type BuddySafeStackParamList = {
  BuddySafeHome: undefined
  BuddySafeTopicDetail: { topicId: BuddySafeTopicId }
  BuddySafeLearnMore: { topicId: BuddySafeTopicId }
  BuddySafeWebView: { url: string; title?: string; topicId?: BuddySafeTopicId }
}

const Stack = createNativeStackNavigator<BuddySafeStackParamList>()

export default function BuddySafeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="BuddySafeHome" component={BuddySafeScreen} />
      <Stack.Screen name="BuddySafeTopicDetail" component={BuddySafeTopicDetailScreen} />
      <Stack.Screen name="BuddySafeLearnMore" component={BuddySafeLearnMoreScreen} />
      <Stack.Screen name="BuddySafeWebView" component={BuddySafeWebViewScreen} />
    </Stack.Navigator>
  )
}
