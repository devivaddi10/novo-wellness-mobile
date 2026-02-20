import React, { useState } from 'react'
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import { useNavigation } from '@react-navigation/native'
import { Colors } from '../theme/colors'

// Move SettingItem component outside to avoid re-creation on every render
const SettingItem = ({ 
  icon, 
  title, 
  subtitle, 
  hasSwitch, 
  value, 
  onValueChange, 
  onPress 
}: {
  icon: string
  title: string
  subtitle?: string
  hasSwitch?: boolean
  value?: boolean
  onValueChange?: (value: boolean) => void
  onPress?: () => void
}) => {
  return (
    <TouchableOpacity 
      style={styles.settingItem} 
      onPress={onPress}
      disabled={hasSwitch}
      activeOpacity={0.7}
    >
      <View style={styles.settingLeft}>
        <View style={styles.settingIconWrapper}>
          <Text style={styles.settingIcon}>{icon}</Text>
        </View>
        <View style={styles.settingTextWrapper}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {hasSwitch ? (
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: '#D1D5DB', true: '#A78BFA' }}
          thumbColor={value ? '#7C3AED' : '#F3F4F6'}
        />
      ) : (
        <Text style={styles.chevron}>›</Text>
      )}
    </TouchableOpacity>
  )
}

const SettingsScreen = () => {
  const navigation = useNavigation()
  const [darkMode, setDarkMode] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(true)

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <LinearGradient
        colors={[ Colors.primaryLavenderDeep]}
        style={styles.header}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.placeholder} />
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Appearance Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          <View style={styles.sectionCard}>
            <SettingItem
              icon="🌙"
              title="Dark Mode"
              subtitle="Switch between light and dark theme"
              hasSwitch
              value={darkMode}
              onValueChange={setDarkMode}
            />
          </View>
        </View>

        {/* Notifications Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <View style={styles.sectionCard}>
            <SettingItem
              icon="🔔"
              title="Push Notifications"
              subtitle="Receive push notifications"
              hasSwitch
              value={notifications}
              onValueChange={setNotifications}
            />
            <View style={styles.divider} />
            <SettingItem
              icon="📧"
              title="Email Notifications"
              subtitle="Receive email updates"
              hasSwitch
              value={emailNotifications}
              onValueChange={setEmailNotifications}
            />
            <View style={styles.divider} />
            <SettingItem
              icon="🔊"
              title="Sound"
              subtitle="Enable notification sounds"
              hasSwitch
              value={soundEnabled}
              onValueChange={setSoundEnabled}
            />
          </View>
        </View>

        {/* Account Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.sectionCard}>
            <SettingItem
              icon="👤"
              title="Edit Profile"
              subtitle="Update your personal information"
              onPress={() => console.log('Edit Profile')}
            />
            <View style={styles.divider} />
            <SettingItem
              icon="🔒"
              title="Privacy & Security"
              subtitle="Manage your privacy settings"
              onPress={() => console.log('Privacy')}
            />
            <View style={styles.divider} />
            <SettingItem
              icon="🔑"
              title="Change Password"
              subtitle="Update your password"
              onPress={() => console.log('Change Password')}
            />
          </View>
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          <View style={styles.sectionCard}>
            <SettingItem
              icon="💬"
              title="Help Center"
              subtitle="Get help and support"
              onPress={() => console.log('Help Center')}
            />
            <View style={styles.divider} />
            <SettingItem
              icon="📝"
              title="Terms & Conditions"
              subtitle="Read our terms"
              onPress={() => console.log('Terms')}
            />
            <View style={styles.divider} />
            <SettingItem
              icon="ℹ️"
              title="About"
              subtitle="App version 1.0.0"
              onPress={() => console.log('About')}
            />
          </View>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 8,
    marginLeft: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  settingIcon: {
    fontSize: 20,
  },
  settingTextWrapper: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 13,
    color: '#6B7280',
  },
  chevron: {
    fontSize: 24,
    color: '#9CA3AF',
    marginLeft: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginLeft: 68,
  },
  bottomPadding: {
    height: 40,
  },
})

export default SettingsScreen
