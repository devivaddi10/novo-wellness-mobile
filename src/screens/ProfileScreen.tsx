import React, { useState } from "react"
import { SafeAreaView } from 'react-native-safe-area-context'
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
} from "react-native"
import { useNavigation } from '@react-navigation/native'
import LinearGradient from 'react-native-linear-gradient'

import SideMenu, { SideMenuItem } from "../components/SideMenu"

const AVATAR = require("../assets/images/profile image.jpg")

const MENU_ITEMS: SideMenuItem[] = [
  { key: 'profile', label: 'Profile', icon: 'person' },
  { key: 'travel', label: 'Travel track', icon: 'travel' },
  { key: 'progress-report', label: 'Progress report', icon: 'progress-report' },
  { key: 'fee-status', label: 'Fee Status', icon: 'fee-status' },
  { key: 'syllabus', label: 'Syllabus', icon: 'syllabus' },
  { key: 'holidays', label: 'Holidays', icon: 'holidays' },
  { key: 'co-curricular', label: 'Co- curricular activities', icon: 'co-curricular' },
  { key: 'gallery', label: 'Gallery', icon: 'gallery' },
  { key: 'downloads', label: 'Downloads', icon: 'downloads' },
  { key: 'logout', label: 'Logout', icon: 'logout', destructive: true },
]

const ProfileScreen: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigation = useNavigation()

  const closeMenu = () => setMenuOpen(false)

  const statsData = [
    { icon: '🎯', label: 'Attendance', value: '95%', bgColor: '#EDE9FE', iconColor: '#7C3AED' },
    { icon: '📚', label: 'Assignments', value: '42/45', bgColor: '#E0E7FF', iconColor: '#6366F1' },
    { icon: '⭐', label: 'Grade', value: 'A+', bgColor: '#DDD6FE', iconColor: '#8B5CF6' },
    { icon: '🏆', label: 'Rank', value: '#3', bgColor: '#F3E8FF', iconColor: '#A855F7' },
  ]

  const achievements = [
    { icon: '🥇', title: 'Top Performer', subtitle: 'Academic Excellence 2024' },
    { icon: '🎨', title: 'Creative Award', subtitle: 'Art Competition Winner' },
    { icon: '⚽', title: 'Sports Champion', subtitle: 'Inter-school Tournament' },
  ]

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent={true} />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Modern Header */}
        <LinearGradient
          colors={['#6B21A8', '#7C3AED', '#8B5CF6']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.headerSection}
        >
          <View style={styles.headerDecoration} />
          
          {/* Back Button */}
          <TouchableOpacity 
            accessibilityLabel="Go back" 
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>

          {/* Profile Avatar & Info */}
          <View style={styles.profileHeader}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatarGlow} />
              <Image source={AVATAR} style={styles.avatarLarge} resizeMode="cover" />
              <View style={styles.verifiedBadge}>
                <Text style={styles.verifiedIcon}>✓</Text>
              </View>
            </View>
            <Text style={styles.profileName}>Arjun</Text>
            <View style={styles.idBadge}>
              <Text style={styles.idText}>ID: 753789</Text>
            </View>
            <Text style={styles.profileRole}>Student • Class 7-D</Text>
          </View>

          {/* Stats Row */}
          <View style={styles.statsContainer}>
            {statsData.map((stat, index) => (
              <View key={index} style={styles.statItem}>
                <Text style={styles.statIcon}>{stat.icon}</Text>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </LinearGradient>

        {/* Content Section */}
        <View style={styles.contentSection}>
          {/* Quick Actions */}
          <View style={styles.quickActionsCard}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionsGrid}>
              <TouchableOpacity 
                style={[styles.actionButton, styles.actionButton1]}
                onPress={() => navigation.navigate('Profile' as never)}
              >
                <Text style={styles.actionIcon}>📝</Text>
                <Text style={styles.actionText}>Edit Profile</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.actionButton, styles.actionButton2]}
                onPress={() => navigation.navigate('ProgressReport' as never)}
              >
                <Text style={styles.actionIcon}>📊</Text>
                <Text style={styles.actionText}>View Report</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.actionButton, styles.actionButton3]}
                onPress={() => navigation.navigate('Assessments' as never)}
              >
                <Text style={styles.actionIcon}>🎓</Text>
                <Text style={styles.actionText}>Certificates</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.actionButton, styles.actionButton4]}
                onPress={() => navigation.navigate('Settings' as never)}
              >
                <Text style={styles.actionIcon}>⚙️</Text>
                <Text style={styles.actionText}>Settings</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Achievements */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>🏆 Achievements</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Assessments' as never)}>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
            {achievements.map((achievement, index) => (
              <View key={index}>
                <TouchableOpacity 
                  style={styles.achievementItem}
                  onPress={() => navigation.navigate('Assessments' as never)}
                  activeOpacity={0.7}
                >
                  <View style={styles.achievementIcon}>
                    <Text style={styles.achievementEmoji}>{achievement.icon}</Text>
                  </View>
                  <View style={styles.achievementInfo}>
                    <Text style={styles.achievementTitle}>{achievement.title}</Text>
                    <Text style={styles.achievementSubtitle}>{achievement.subtitle}</Text>
                  </View>
                  <View style={styles.achievementArrow}>
                    <Text style={styles.arrowIcon}>›</Text>
                  </View>
                </TouchableOpacity>
                {index < achievements.length - 1 && <View style={styles.divider} />}
              </View>
            ))}
          </View>

          {/* Personal Information */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>📋 Personal Information</Text>
            <View style={styles.infoGrid}>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Date of Birth</Text>
                <Text style={styles.infoValue}>21/07/2003</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Roll Number</Text>
                <Text style={styles.infoValue}>7564539</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Type</Text>
                <Text style={styles.infoValue}>Day Scholar</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Phone</Text>
                <Text style={styles.infoValue}>8988277234</Text>
              </View>
            </View>
          </View>

          {/* Emergency Contacts */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>🚨 Emergency Contacts</Text>
            <View style={styles.contactCard}>
              <View style={styles.contactHeader}>
                <View style={styles.contactAvatar}>
                  <Text style={styles.contactAvatarText}>GM</Text>
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactName}>Sravan</Text>
                  <Text style={styles.contactRelation}>Mother</Text>
                </View>
                <TouchableOpacity style={styles.callButton}>
                  <Text style={styles.callIcon}>📞</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.contactPhone}>+91 9912077456</Text>
            </View>
            
            <View style={[styles.contactCard, styles.contactCardMargin]}>
              <View style={styles.contactHeader}>
                <View style={[styles.contactAvatar, styles.contactAvatarBlue]}>
                  <Text style={[styles.contactAvatarText, styles.contactAvatarTextBlue]}>SM</Text>
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactName}>Vathsal</Text>
                  <Text style={styles.contactRelation}>Father</Text>
                </View>
                <TouchableOpacity style={styles.callButton}>
                  <Text style={styles.callIcon}>📞</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.contactPhone}>+91 8790423358</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <SideMenu
        visible={menuOpen}
        onClose={closeMenu}
        header={{ initials: 'MR', name: 'Manoj Reddy', phone: 'Class : 2nd' }}
        items={MENU_ITEMS}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { 
    flex: 1, 
    backgroundColor: '#F9FAFB' 
  },
  container: { 
    paddingBottom: 32 
  },
  headerSection: {
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 0,
    paddingBottom: 32,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    overflow: 'hidden',
    position: 'relative',
  },
  headerDecoration: {
    position: 'absolute',
    top: -100,
    right: -100,
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'android' ? (StatusBar.currentHeight || 20) + 12 : 12,
    left: 16,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  backIcon: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: '700',
    marginBottom: 10
  },
  profileHeader: {
    alignItems: 'center',
    paddingTop: 70,
    
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatarGlow: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: 'rgba(255,255,255,0.3)',
    top: -5,
    left: -5,
  },
  avatarLarge: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 5,
    borderColor: '#FFFFFF',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#10B981',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedIcon: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  profileName: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  idBadge: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 8,
  },
  idText: {
    color: '#7C3AED',
    fontSize: 13,
    fontWeight: '700',
  },
  profileRole: {
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 24,
    marginTop: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 36,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 17,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  contentSection: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  quickActionsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 18,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: '48%',
    marginBottom: 14,
    borderRadius: 18,
    padding: 18,
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  actionButton1: {
    backgroundColor: '#EDE9FE',
  },
  actionButton2: {
    backgroundColor: '#E0E7FF',
  },
  actionButton3: {
    backgroundColor: '#DDD6FE',
  },
  actionButton4: {
    backgroundColor: '#F3E8FF',
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 18,
  },
  viewAllText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8B5CF6',
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F3E8FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  achievementEmoji: {
    fontSize: 24,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 2,
  },
  achievementSubtitle: {
    fontSize: 13,
    color: '#6B7280',
  },
  achievementArrow: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowIcon: {
    fontSize: 24,
    color: '#D1D5DB',
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  infoItem: {
    width: '48%',
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2937',
  },
  contactCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    padding: 14,
  },
  contactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  contactAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  contactAvatarText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#DC2626',
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 2,
  },
  contactRelation: {
    fontSize: 13,
    color: '#6B7280',
  },
  callButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  callIcon: {
    fontSize: 18,
  },
  contactPhone: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3B82F6',
    marginLeft: 60,
  },
  contactCardMargin: {
    marginTop: 12,
  },
  contactAvatarBlue: {
    backgroundColor: '#DBEAFE',
  },
  contactAvatarTextBlue: {
    color: '#1E40AF',
  },
})

export default ProfileScreen
