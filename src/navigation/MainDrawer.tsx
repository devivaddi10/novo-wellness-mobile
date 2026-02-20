import React from 'react'
import { createDrawerNavigator, DrawerContentComponentProps } from '@react-navigation/drawer'
import { View } from 'react-native'
import RootTabs from './RootTabs'
import ProfileScreen from '../screens/ProfileScreen'

import SideMenu, { SideMenuItem } from '../components/SideMenu'
import AssessmentsScreen from '../screens/AssessmentsScreen'
import BuddySafeStack from './BuddySafeStack'
import BuddyBotScreen from '../screens/BuddyBotScreen'
import ProgressReportScreen from '../screens/ProgressReportScreen'
import ResourcesScreen from '../screens/resources/ResourcesScreen'
import CognitiveTasksScreen from '../screens/tasks/CognitiveTasksScreen'
import CareerCouncellingScreen from '../components/CareerCouncellingScreen'
import HelpCenterScreen from '../screens/HelpCenterScreen'
import NotificationsScreen from '../screens/NotificationsScreen'
import SettingsScreen from '../screens/SettingsScreen'
import { Alert } from 'react-native'
import FloatingBuddyBot from '../components/FloatingBuddyBot'

const Drawer = createDrawerNavigator()

function DrawerContent(props: DrawerContentComponentProps) {
  const current = props.state.routes[props.state.index]?.name

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: () => {
            // Add your logout logic here
            console.log('User logged out')
          }
        },
      ]
    )
  }

  const items: SideMenuItem[] = [
    { key: 'profile', label: 'Profile', icon: 'person', active: current === 'Profile', onPress: () => props.navigation.navigate('Profile' as never) },
    { key: 'progress', label: 'Progress Tracking', icon: 'progress-report', active: current === 'ProgressReport', onPress: () => props.navigation.navigate('ProgressReport' as never) },
    { key: 'assessments', label: 'Assessments', icon: 'assessments', active: current === 'Assessments', onPress: () => props.navigation.navigate('Assessments' as never) },
    { key: 'Career Counselling', label: 'Career Counselling', icon: 'career-counselling', active: current === 'Career Counselling', onPress: () => props.navigation.navigate('Career Counselling' as never) },
    { key: 'buddy-safe', label: 'Buddy Safe', icon: 'buddy-safe', active: current === 'BuddySafe', onPress: () => props.navigation.navigate('BuddySafe' as never) },
    { key: 'buddy-bot', label: 'Buddy Bot', icon: 'buddy-bot', active: current === 'BuddyBot', onPress: () => props.navigation.navigate('BuddyBot' as never) },
    { key: 'notifications', label: 'Notifications', icon: 'notifications', active: current === 'Notifications', onPress: () => props.navigation.navigate('Notifications' as never) },
    { key: 'settings', label: 'Settings', icon: 'settings', active: current === 'Settings', onPress: () => props.navigation.navigate('Settings' as never) },
    { key: 'help-center', label: 'Help Center', icon: 'help-center', active: current === 'HelpCenter', onPress: () => props.navigation.navigate('HelpCenter' as never) },
    { key: 'logout', label: 'Logout', icon: 'logout', destructive: true, onPress: handleLogout },
  ]

  return (
    <SideMenu
      embedded
      visible={true}
      onClose={() => props.navigation.closeDrawer()}
      header={{ initials: 'MR', name: 'Arjun', phone: 'Class : 2nd' }}
      items={items}
    />
  )
}

export default function MainDrawer() {
  return (
    <View style={{ flex: 1 }}>
      <Drawer.Navigator
        screenOptions={{
          headerShown: false,
          drawerType: 'front',
          overlayColor: 'transparent',
          drawerStyle: { width: '100%', backgroundColor: 'transparent' },
        }}
        drawerContent={DrawerContent}
      >
        <Drawer.Screen name="Tabs" component={RootTabs} />
        <Drawer.Screen name="Profile" component={ProfileScreen} />
        <Drawer.Screen name="BuddySafe" component={BuddySafeStack} />
        <Drawer.Screen name="BuddyBot" component={BuddyBotScreen} />
        <Drawer.Screen name="ProgressReport" component={ProgressReportScreen} />
        <Drawer.Screen name="Assessments" component={AssessmentsScreen} />
        <Drawer.Screen name="Resources" component={ResourcesScreen} />
        <Drawer.Screen name="CognitiveTasks" component={CognitiveTasksScreen} />
        <Drawer.Screen name="Career Counselling" component={CareerCouncellingScreen} />
        <Drawer.Screen name="Notifications" component={NotificationsScreen} />
        <Drawer.Screen name="Settings" component={SettingsScreen} />
        <Drawer.Screen name="HelpCenter" component={HelpCenterScreen} />
      </Drawer.Navigator>
      <FloatingBuddyBot />
    </View>
  )
}
