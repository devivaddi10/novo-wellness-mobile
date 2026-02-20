import React from 'react'
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Linking, Image } from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import Icon from 'react-native-vector-icons/Ionicons'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { Colors } from '../../../theme/colors'
import type { ResourcesStackParamList } from '../../../navigation/ResourcesStack'

type Tone = 'blue' | 'purple' | 'green' | 'orange'

type Card = {
  title: string
  body: string
  icon: string
  tone: Tone
  cta?: string
  onPress?: () => void
}
const buddyBot = require('../../../assets/images/buddybot.png')

const toneBg: Record<Tone, any> = {
  blue: { backgroundColor: 'rgba(78,155,255,0.14)', borderColor: 'rgba(78,155,255,0.22)' },
  purple: { backgroundColor: Colors.purpleSoft, borderColor: 'rgba(76, 29, 149, 0.14)' },
  green: { backgroundColor: 'rgba(76,195,138,0.14)', borderColor: 'rgba(76,195,138,0.22)' },
  orange: { backgroundColor: Colors.orangeSoft, borderColor: 'rgba(236,168,97,0.25)' },
}

const toneText: Record<Tone, string> = {
  blue: Colors.blue,
  purple: Colors.primaryLavenderDeep,
  green: Colors.green,
  orange: Colors.orange,
}

const toneButton: Record<Tone, string> = {
  blue: Colors.blue,
  purple: Colors.purple,
  green: Colors.green,
  orange: Colors.orange,
}

export default function HealthyMindHabitsScreen({ navigation }: NativeStackScreenProps<ResourcesStackParamList, 'HealthyMindHabits'>) {
  const insets = useSafeAreaInsets()

  const whyCards: Card[] = [
    {
      title: 'Exam stress',
      body: 'Positive thoughts can help you stay calm instead of panicking.',
      icon: 'calendar-number-outline',
      tone: 'blue',
    },
    {
      title: 'Friendship issues',
      body: 'Reframing thoughts can remind you that one fight doesn\'t mean you\'re alone.',
      icon: 'people-outline',
      tone: 'green',
    },
    {
      title: 'Feeling down',
      body: 'Gratitude can lift your mood by focusing on what\'s good in your life.',
      icon: 'heart-outline',
      tone: 'orange',
    },
    {
      title: 'Overwhelmed',
      body: 'A quick focus reset can clear your mind and help you tackle tasks one at a time.',
      icon: 'leaf-outline',
      tone: 'purple',
    },
  ]

  const practices: Card[] = [
    {
      title: 'Positive Self-Talk',
      body: 'Speak to yourself kindly, like you would to a best friend. It builds confidence and reduces worry.',
      icon: 'chatbubble-ellipses-outline',
      tone: 'purple',
      cta: 'Try It Yourself',
      onPress: () => navigation.navigate('PositiveSelfTalk'),
    },
    {
      title: 'Gratitude Practice',
      body: 'Notice and appreciate good things, big or small. Focusing on positives helps you feel happier.',
      icon: 'heart-outline',
      tone: 'green',
      cta: 'Try It Yourself',
      onPress: () => navigation.navigate('GratitudeJournal'),
    },
    {
      title: 'Thought Reframing',
      body: 'Change negative thoughts into kinder, more helpful ones. See problems as chances to grow.',
      icon: 'bulb-outline',
      tone: 'blue',
      cta: 'Try It Yourself',
      onPress: () => navigation.navigate('ThoughtReframing'),
    },
    {
      title: 'Focus Reset',
      body: 'Bring your wandering mind back with a 30-second focus exercise. Track the moving dot to center your attention.',
      icon: 'locate-outline',
      tone: 'orange',
      cta: 'Try It Yourself',
      onPress: () => navigation.navigate('FocusReset'),
    },
  ]

  const safetyCards: Card[] = [
    {
      title: 'Family Support',
      body: 'Share your feelings during family meals or evening walks. Your parents and siblings care about you.',
      icon: 'home-outline',
      tone: 'blue',
    },
    {
      title: 'School Resources',
      body: 'Teachers and counselors are there to help. Talk to them during breaks or after class.',
      icon: 'school-outline',
      tone: 'purple',
    },
    {
      title: 'Stay Connected',
      body: 'Join school festivals, cultural events, or group activities. Being with friends helps you feel better.',
      icon: 'people-outline',
      tone: 'green',
    },
  ]

  const openExternal = (title: string) => {
    // Handle the action without navigating to an external URL
    console.log(`Action triggered: ${title}`)
  }

  const callNumber = (digits: string) => {
    Linking.openURL(`tel:${digits}`).catch(() => {})
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      <LinearGradient colors={[Colors.primary, Colors.primary]} style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <View style={styles.headerTopRow}>
          <TouchableOpacity style={styles.backBtn} activeOpacity={0.85} onPress={() => navigation.goBack()}>
            <Icon name="chevron-back" size={20} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Healthy Mind Habits</Text>
          <View style={styles.headerRightSpacer} />
        </View>
        <Text style={styles.headerSubtitle} numberOfLines={2}>
          {'Small habits that build confidence, calmness, and emotional strength.'}
        </Text>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.sectionHeaderLeft}>
              <Text style={styles.sectionTitle}>Why It Matters</Text>
              <Text style={styles.sectionSubtitle}>
                The way you think affects how you feel and act every day. Healthy mind habits, like talking kindly to yourself or noticing good things, help you feel stronger, happier, and ready to face challenges.
              </Text>
            </View>
            <Image source={buddyBot} style={styles.sectionMascot} resizeMode="contain" />
          </View>

          <View style={styles.stack}>
            {whyCards.map((c) => (
              <View key={c.title} style={styles.mobileCard}>
                <View style={styles.mobileCardHeaderRow}>
                  <View style={[styles.mobileIconCircle, toneBg[c.tone]]}>
                    <Icon name={c.icon} size={18} color={toneText[c.tone]} />
                  </View>
                  <View style={styles.mobileCardTextCol}>
                    <Text style={styles.mobileCardTitle} numberOfLines={1}>{c.title}</Text>
                    <Text style={styles.mobileCardBody} numberOfLines={2}>{c.body}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Key Healthy Mind Practices</Text>
          <View style={styles.stack}>
            {practices.map((c) => (
              <View key={c.title} style={styles.actionCardMobile}>
                <View style={styles.actionTopRow}>
                  <View style={[styles.actionIconWrap, toneBg[c.tone]]}>
                    <Icon name={c.icon} size={20} color={toneText[c.tone]} />
                  </View>
                  <View style={styles.actionTextCol}>
                    <Text style={styles.actionTitle}>{c.title}</Text>
                    <Text style={styles.actionBody} numberOfLines={3}>{c.body}</Text>
                  </View>
                </View>
                {!!c.cta && (
                  <TouchableOpacity
                    style={[styles.actionButton, { backgroundColor: toneButton[c.tone] }]}
                    onPress={c.onPress || (() => openExternal(c.title))}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.actionBtnText}>{c.cta}</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Mind Connections</Text>
          <Text style={styles.sectionSubtitle}>
            These areas support each other—building one habit can improve the others too.
          </Text>
          <View style={styles.chipsRow}>
            <TouchableOpacity style={styles.moreChip} activeOpacity={0.9} onPress={() => navigation.navigate('StressManagement')}>
              <Text style={styles.moreChipText}>Stress Management</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.moreChip} activeOpacity={0.9} onPress={() => navigation.navigate('PeerSupportSharing')}>
              <Text style={styles.moreChipText}>Peer Support</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Safety & Accessibility</Text>
          <Text style={styles.sectionSubtitle}>
            Having a bad day or negative thoughts is normal—everyone feels that way sometimes. These habits can help you handle them better, but they're not a fix for everything.
           
           If sad or worried thoughts last a long time, or make it hard to study, sleep, or enjoy things like family time or school festivals, talk to a parent, teacher, or counselor. You're not alone, and asking for help is a strong choice!
          </Text>
           <View style={styles.stack}>
            {safetyCards.map((c) => (
              <View key={c.title} style={styles.mobileCard}>
                <View style={styles.mobileCardHeaderRow}>
                  <View style={[styles.mobileIconCircle, toneBg[c.tone]]}>
                    <Icon name={c.icon} size={18} color={toneText[c.tone]} />
                  </View>
                  <View style={styles.mobileCardTextCol}>
                    <Text style={styles.mobileCardTitle} numberOfLines={1}>{c.title}</Text>
                    <Text style={styles.mobileCardBody} numberOfLines={2}>{c.body}</Text>
                  </View>
                </View>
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


        <View style={{ height: 24 }} />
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

  sectionHeaderRow: { flexDirection: 'row', alignItems: 'flex-start' },
  sectionHeaderLeft: { flex: 1, paddingRight: 10 },
  sectionMascot: { width: 84, height: 84, marginTop: 2 },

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
    borderWidth: 1,
  },
  mobileCardTextCol: { flex: 1 },
  mobileCardTitle: { color: Colors.textPrimary, fontSize: 14, fontWeight: '800', lineHeight: 18 },
  mobileCardBody: { marginTop: 6, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },

  actionCardMobile: {
    backgroundColor: Colors.neutral100,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
  },
  actionTopRow: { flexDirection: 'row', alignItems: 'flex-start' },
  actionIconWrap: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', marginRight: 12, borderWidth: 1 },
  actionTextCol: { flex: 1 },
  actionTitle: { color: Colors.textPrimary, fontSize: 14, fontWeight: '800' },
  actionBody: { marginTop: 4, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },
  actionButton: { marginTop: 10, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 999, alignItems: 'center', alignSelf: 'flex-start' },
  actionBtn: { marginTop: 10, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 999, alignItems: 'center', alignSelf: 'flex-start' },
  actionBtnText: { color: '#FFF', fontSize: 12, fontWeight: '800' },

  chipsRow: { marginTop: 12, flexDirection: 'row', flexWrap: 'wrap' },
  moreChip: {
    backgroundColor: Colors.purpleSoft,
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: 'rgba(76, 29, 149, 0.14)',
    marginRight: 10,
    marginBottom: 10,
  },
  moreChipText: { color: Colors.primaryLavenderDeep, fontSize: 12, fontWeight: '800' },

  helpGrid: { marginTop: 12 },
  helpCard: { backgroundColor: Colors.neutral100, borderRadius: 16, borderWidth: 1, borderColor: Colors.border, padding: 14, marginBottom: 12 },
  helpTitle: { color: Colors.textPrimary, fontSize: 14, fontWeight: '800' },
  helpBody: { marginTop: 6, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },
  helpBtn: { marginTop: 10, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 999, alignSelf: 'flex-start' },
  helpBtnText: { color: '#FFF', fontSize: 12, fontWeight: '800' },

  openFullBtn: { marginTop: 6, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.blue, paddingHorizontal: 12, paddingVertical: 10, borderRadius: 999 },
  openFullBtnText: { color: '#FFF', fontSize: 12, fontWeight: '800', marginRight: 8 },
})
