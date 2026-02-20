import React from 'react'
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Image, Linking } from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import Icon from 'react-native-vector-icons/Ionicons'
import { Colors } from '../../../theme/colors'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import type { ResourcesStackParamList } from '../../../navigation/ResourcesStack'

const buddyBot = require('../../../assets/images/buddybot.png')

type QuickCard = {
  title: string
  sub: string
  icon: string
}

type Disruptor = {
  title: string
  subTitle: string
  icon: string
}

type Technique = {
  title: string
  sub: string
  cta: string
}

type ConnectionChip = {
  title: string
  subTitle: string
  tone: 'green' | 'blue' | 'pink'
}

export default function SleepRelaxationScreen({ navigation }: NativeStackScreenProps<ResourcesStackParamList, 'SleepRelaxation'>) {
  const insets = useSafeAreaInsets()

  const quickCards: QuickCard[] = [
    { title: 'Grow Smarter', sub: 'Memory consolidation happens during sleep.', icon: 'moon-outline' },
    { title: 'Stay Happy', sub: 'Sleep regulates mood and emotional balance.', icon: 'happy-outline' },
    { title: 'Focus Better', sub: 'Improved concentration and learning ability.', icon: 'school-outline' },
    { title: 'Stay Healthy', sub: 'Stronger immune system and physical recovery.', icon: 'fitness-outline' },
  ]

  const disruptors: Disruptor[] = [
    { title: 'Screens before bed', subTitle: 'Blue light disrupts melatonin production.', icon: 'phone-portrait-outline' },
    { title: 'Irregular Schedules', subTitle: 'Inconsistent sleep schedules throw off your body clock.', icon: 'time-outline' },
    { title: 'Caffeine & Late Meals', subTitle: 'Stimulates the brain and makes it harder to fall asleep.', icon: 'cafe-outline' },
    { title: 'Stress', subTitle: 'Worrying keeps your mind active and alert.', icon: 'chatbubble-ellipses-outline' },
    { title: 'Noisy Environment', subTitle: 'Distractions prevent deep, restorative sleep.', icon: 'volume-high-outline' },
  ]

  const techniques = [
    { 
      title: 'Slow Breathing Exercise', 
      sub: 'Follow breathing rhythms to relax your body and mind.', 
      cta: 'Open Breathing Challenge',
      onPress: () => navigation.navigate('BreathingExercise' as never)
    },
    { 
      title: 'Worry Box', 
      sub: 'Put worries in the box and get quick ways to handle them.', 
      cta: 'Open Worry Box',
      onPress: () => navigation.navigate('WorryBox' as any)
    },
  ]

  const chips: ConnectionChip[] = [
    { title: 'School Success',subTitle: 'Rest improves memory and learning.', tone: 'green' },
    { title: 'Stress Management',subTitle: 'Better sleep reduces anxiety and worry.', tone: 'pink' },
    { title: 'Digital Wellness',subTitle: 'Limit screens for deeper rest.', tone: 'blue' },
  ]

  const openExternal = (title: string, url: string) => {
    navigation.navigate('ExternalResource', { title, url })
  }

  const callNumber = (digits: string) => {
    Linking.openURL(`tel:${digits}`).catch(() => {})
  }

  const tone = {
    green: { bg: 'rgba(16, 185, 129, 0.22)', border: 'rgba(16, 185, 129, 0.28)' },
    blue: { bg: 'rgba(78, 155, 255, 0.22)', border: 'rgba(78, 155, 255, 0.28)' },
    pink: { bg: 'rgba(236, 72, 153, 0.22)', border: 'rgba(236, 72, 153, 0.28)' },
  } as const

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      <LinearGradient
        colors={[Colors.primary, Colors.primary]}
        style={[styles.header, { paddingTop: insets.top + 10 }]}
      >
        <View style={styles.headerTopRow}>
          <TouchableOpacity style={styles.backBtn} activeOpacity={0.85} onPress={() => navigation.goBack()}>
            <Icon name="chevron-back" size={20} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Sleep & Relaxation</Text>
          <View style={styles.headerRightSpacer} />
        </View>
        <Text style={styles.headerSubtitle} numberOfLines={2}>
          {'Build better rest with small habits that calm your mind.'}
        </Text>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.page}>
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Why Sleep Matters</Text>
            <Text style={styles.sectionSubtitle}>
              Teens need 8–10 hours of sleep every night to feel their best. Without enough sleep, you might feel tired, forget things, or get upset easily.
            </Text>

            <View style={styles.stack}>
              {quickCards.map((c) => (
                <View key={c.title} style={styles.mobileCard}>
                  <View style={styles.mobileCardHeaderRow}>
                    <View style={styles.mobileIconCircle}>
                      <Icon name={c.icon} size={18} color={Colors.teal} />
                    </View>
                    <View style={styles.mobileCardTextCol}>
                      <Text style={styles.mobileCardTitle} numberOfLines={1}>
                        {c.title}
                      </Text>
                      <Text style={styles.mobileCardBody} numberOfLines={2}>
                        {c.sub}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Common Sleep Disruptors</Text>
            <View style={styles.stack}>
              {disruptors.map((c) => (
                <View key={c.title} style={styles.mobileCard}>
                  <View style={styles.mobileCardHeaderRow}>
                    <View style={[styles.mobileIconCircle, styles.iconCircleBlue]}>
                      <Icon name={c.icon} size={18} color={Colors.blue} />
                    </View>
                    <View style={styles.mobileCardTextCol}>
                      <Text style={styles.mobileCardTitle} numberOfLines={1}>
                        {c.title}
                      </Text>
                      <Text style={styles.mobileCardSubtitle} numberOfLines={2}>
                        {c.subTitle}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Relaxation Techniques Before Bed</Text>
            <View style={styles.stack}>
              {techniques.map((t) => (
                <View key={t.title} style={styles.actionCardMobile}>
                  <View style={styles.actionTopRow}>
                    <View style={styles.actionIconWrap}>
                      <Icon name="sparkles-outline" size={20} color={Colors.purple} />
                    </View>
                    <View style={styles.actionTextCol}>
                      <Text style={styles.actionTitle}>{t.title}</Text>
                      <Text style={styles.actionBody} numberOfLines={3}>{t.sub}</Text>
                    </View>
                  </View>
                  <TouchableOpacity 
                    style={[styles.actionBtn, { backgroundColor: Colors.teal }]} 
                    activeOpacity={0.9} 
                    onPress={t.onPress}
                  >
                    <Text style={styles.actionBtnText}>{t.cta}</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Sleep Tracker</Text>
            <Text style={styles.sectionSubtitle}>Simple tips to build a consistent routine.</Text>
            <View style={styles.bullets}>
              <View style={styles.bulletRow}>
                <Text style={styles.bulletDot}>•</Text>
                <Text style={styles.bulletText}>Keep a consistent sleep and wake time.</Text>
              </View>
              <View style={styles.bulletRow}>
                <Text style={styles.bulletDot}>•</Text>
                <Text style={styles.bulletText}>Screens off 45 minutes before bed.</Text>
              </View>
              <View style={styles.bulletRow}>
                <Text style={styles.bulletDot}>•</Text>
                <Text style={styles.bulletText}>Try slow breathing or gentle stretching.</Text>
              </View>
              <View style={styles.bulletRow}>
                <Text style={styles.bulletDot}>•</Text>
                <Text style={styles.bulletText}>Keep your room cool, quiet, and dark.</Text>
              </View>
            </View>
            <TouchableOpacity 
              style={styles.logBtn} 
              activeOpacity={0.9} 
              onPress={() => navigation.navigate('SleepTracker' as any)}
            >
              <Text style={styles.logBtnText}>Log Sleep</Text>
              <Icon name="arrow-forward" size={16} color="#FFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Sleep Connections</Text>
            <Text style={styles.sectionSubtitle}>
              Sleep isn't just about rest—it's the foundation that connects and strengthens every aspect of your wellbeing.
            </Text>
            <View style={styles.chipsRow}>
              {chips.map((c) => (
                <View key={c.title} style={[styles.chip, { backgroundColor: tone[c.tone].bg, borderColor: tone[c.tone].border }]}>
                  <Text style={styles.chipTitle}>{c.title}</Text>
                  <Text style={styles.chipSubtitle}>{c.subTitle}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>When to Ask for Help</Text>
            <View style={styles.helpGrid}>
              <View style={styles.helpCard}>
                <Text style={styles.helpTitle}>Childline India</Text>
                <Text style={styles.helpBody}>24/7 helpline for children and teenagers</Text>
                <TouchableOpacity style={[styles.helpBtn, { backgroundColor: Colors.blue }]} activeOpacity={0.9} onPress={() => callNumber('1098')}>
                  <Text style={styles.helpBtnText}>Call: 1098</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.helpCard}>
                <Text style={styles.helpTitle}>NIMHANS</Text>
                <Text style={styles.helpBody}>National Institute of Mental Health and Neurosciences</Text>
                <TouchableOpacity style={[styles.helpBtn, { backgroundColor: Colors.green }]} activeOpacity={0.9} onPress={() => callNumber('08046110007')}>
                  <Text style={styles.helpBtnText}>Call: 080-46110007</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View style={{ height: 28 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },

  header: { paddingHorizontal: 16, paddingBottom: 16, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  headerTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
  },
  headerRightSpacer: { width: 36, height: 36 },
  headerTitle: { color: '#FFF', fontSize: 20, fontWeight: '800' },
  headerSubtitle: { marginTop: 6, color: 'rgba(255,255,255,0.92)', fontSize: 13, lineHeight: 18 },

  scrollContent: { padding: 16, paddingBottom: 24, paddingTop: 10 },
  page: { width: '100%' },

  sectionCard: {
    backgroundColor: Colors.card,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 14,
  },
  sectionTitle: { color: Colors.textPrimary, fontSize: 16, fontWeight: '800' },
  sectionSubtitle: { marginTop: 6, color: Colors.textSecondary, fontSize: 13, lineHeight: 18 },

  stack: { marginTop: 12, gap: 12 },
  mobileCard: {
    backgroundColor: Colors.neutral100,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
  },
  mobileCardHeaderRow: { flexDirection: 'row', alignItems: 'flex-start' },
  mobileIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    backgroundColor: 'rgba(57,193,182,0.14)',
  },
  mobileCardTextCol: { flex: 1 },
  mobileCardTitle: { color: Colors.textPrimary, fontSize: 14, fontWeight: '800', lineHeight: 18 },
  mobileCardSubtitle: { marginTop: 2, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },
  mobileCardBody: { marginTop: 6, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },

  actionCardMobile: {
    backgroundColor: Colors.neutral100,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
  },
  actionTopRow: { flexDirection: 'row', alignItems: 'flex-start' },
  actionIconWrap: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', marginRight: 12, backgroundColor: 'rgba(91,33,182,0.12)' },
  actionTextCol: { flex: 1 },
  actionTitle: { color: Colors.textPrimary, fontSize: 14, fontWeight: '800' },
  actionBody: { marginTop: 4, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },
  actionBtn: { marginTop: 10, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 999, alignItems: 'center' },
  actionBtnText: { color: '#FFF', fontSize: 12, fontWeight: '800' },

  chipsRow: { marginTop: 12, flexDirection: 'row', flexWrap: 'wrap' },
  chip: { 
    paddingHorizontal: 14, 
    paddingVertical: 10, 
    borderRadius: 12, 
    borderWidth: 1, 
    marginRight: 10, 
    marginBottom: 10,
    minWidth: 140,
    maxWidth: '100%',
  },
  chipTitle: { 
    color: Colors.textPrimary, 
    fontSize: 12, 
    fontWeight: '800',
    marginBottom: 2,
  },
  chipSubtitle: {
    color: Colors.textSecondary,
    fontSize: 10,
    lineHeight: 14,
  },

  helpGrid: { marginTop: 12 },
  helpCard: { backgroundColor: Colors.neutral100, borderRadius: 16, borderWidth: 1, borderColor: Colors.border, padding: 14, marginBottom: 12 },
  helpTitle: { color: Colors.textPrimary, fontSize: 14, fontWeight: '800' },
  helpBody: { marginTop: 6, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },
  helpBtn: { marginTop: 10, backgroundColor: '#EF4444', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 999, alignSelf: 'flex-start' },
  helpBtnText: { color: '#FFF', fontSize: 12, fontWeight: '800' },

  iconCircleBlue: { backgroundColor: 'rgba(78,155,255,0.14)' },

  bullets: { marginTop: 10 },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 6 },
  bulletDot: { width: 14, color: Colors.textSecondary, lineHeight: 16 },
  bulletText: { flex: 1, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },

  logBtn: { marginTop: 12, backgroundColor: Colors.blue, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 999, alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center' },
  logBtnText: { color: '#FFF', fontSize: 12, fontWeight: '800', marginRight: 8 },
})
