import React from 'react'
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Linking, Image } from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import Icon from 'react-native-vector-icons/Ionicons'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { Colors } from '../../../theme/colors'
import type { ResourcesStackParamList } from '../../../navigation/ResourcesStack'

type WhyItem = {
  title: string
  body: string
}

type ActionCard = {
  title: string
  body: string
  tone: 'green' | 'blue' | 'orange'
  icon: string
  cta: string
}

type ScreenTarget =
  | 'StressManagement'
  | 'WhenToAskForHelp'
  | 'HealthyMindHabits'
  | 'FocusStudySkills'
  | 'ValuesCitizenshipEducation'
  | 'PhysicalWellnessNutrition'

type Connection = {
  title: string
  body: string
  target:
    | { type: 'screen'; name: ScreenTarget }
    | { type: 'detail'; id: string }
}


const WEB_URL = 'https://www.novowellness.ai/resources/growth-mindset-motivation'
const buddyBot = require('../../../assets/images/buddybot.png')

const toneBg: Record<ActionCard['tone'], { backgroundColor: string; borderColor: string }> = {
  green: { backgroundColor: Colors.cardColors.green, borderColor: 'rgba(76,195,138,0.25)' },
  blue: { backgroundColor: Colors.cardColors.blue, borderColor: 'rgba(78,155,255,0.25)' },
  orange: { backgroundColor: Colors.orangeSoft, borderColor: 'rgba(236,168,97,0.25)' },
}

const toneText: Record<ActionCard['tone'], string> = {
  green: Colors.green,
  blue: Colors.blue,
  orange: Colors.orange,
}

const toneButton: Record<ActionCard['tone'], string> = {
  green: Colors.green,
  blue: Colors.blue,
  orange: Colors.orange,
}

export default function GrowthMindsetMotivationScreen({ navigation }: NativeStackScreenProps<ResourcesStackParamList, 'GrowthMindsetMotivation'>) {
  const insets = useSafeAreaInsets()

  const whyItems: WhyItem[] = [
    { title: 'Face Challenges with Courage', body: 'Try hard things even when they feel scary.' },
    { title: 'Bounce Back from Mistakes', body: 'Learn from errors instead of giving up.' },
    { title: 'Stay Motivated', body: 'Keep going even when progress feels slow.' },
    { title: 'Improve over Time', body: 'Small efforts every day build big growth.' },
  ]

  const actions: ActionCard[] = [
    {
      title: 'Mindset Shifter',
      body: 'Turn “I can’t” into “I can’t yet.”',
      tone: 'green',
      icon: 'sparkles-outline',
      cta: 'Open',
    },
    {
      title: 'Reframing Failure',
      body: 'Turn mistakes into new opportunities.',
      tone: 'blue',
      icon: 'refresh-outline',
      cta: 'Open',
    },
    {
      title: 'Growth Journal',
      body: 'Track small wins and reflect on what you learned.',
      tone: 'orange',
      icon: 'book-outline',
      cta: 'Open',
    },
  ]

  const connections: Connection[] = [
    {
      title: 'Focus & Study Skills',
      body: 'A growth mindset helps you practice longer and learn faster.',
      target: { type: 'screen', name: 'FocusStudySkills' },
    },
    {
      title: 'Sleep & Relaxation',
      body: 'Rest helps your brain build memory and resilience.',
      target: { type: 'detail', id: 'sleep' },
    },
    {
      title: 'Peer Support',
      body: 'Encouragement from friends makes growth easier.',
      target: { type: 'detail', id: 'peer-support-sharing' },
    },
    {
      title: 'Energy & Nutrition',
      body: 'A healthy body supports motivation and effort.',
      target: { type: 'screen', name: 'PhysicalWellnessNutrition' },
    },
    {
      title: 'Healthy Mind Habits',
      body: 'Positive self-talk supports confidence and courage.',
      target: { type: 'screen', name: 'HealthyMindHabits' },
    },
  ]

 const openExternal = (title: string) => {
  const screenMap: { [key: string]: keyof ResourcesStackParamList } = {
    'Mindset Shifter': 'PositiveSelfTalk',
    'Reframing Failure': 'ThoughtReframing',
    'Growth Journal': 'GratitudeJournal',
    'Growth Mindset & Motivation': 'GrowthMindsetMotivation'
  };
 
  const screenName = screenMap[title];
  if (screenName) {
    navigation.navigate(screenName as any); // Type assertion as a last resort
  } else {
    navigation.navigate('GrowthMindsetMotivation');
  }
}

  const openConnection = (c: Connection) => {
    if (c.target.type === 'screen') {
      navigation.navigate(c.target.name as any)
      return
    }
    navigation.navigate('ResourceDetail', { id: c.target.id })
  }

  const callNumber = (digits: string) => {
    Linking.openURL(`tel:${digits}`).catch(() => {})
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      <LinearGradient colors={[Colors.primary, Colors.primary]} style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <View style={styles.headerTopRow}>
          <TouchableOpacity style={styles.openFullBtn} activeOpacity={0.9} onPress={() => openExternal('Growth Mindset & Motivation')}>
            <Icon name="chevron-back" size={20} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Growth Mindset & Motivation</Text>
          <View style={styles.headerRightSpacer}>
            <Text>{'\u00A0'}</Text>
          </View>
        </View>
        <Text style={styles.headerSubtitle} numberOfLines={2}>
          {'Build confidence through effort, practice, and kinder self-talk.'}
        </Text>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.sectionHeaderLeft}>
              <Text style={styles.sectionTitle}>Why It Matters</Text>
              <Text style={styles.sectionSubtitle}>
                A growth mindset means believing you can improve through effort, practice, and patience — not just talent.
              </Text>
            </View>
            <Image source={buddyBot} style={styles.sectionMascot} resizeMode="contain" />
          </View>

          <View style={styles.stack}>
            {whyItems.map((w) => (
              <View key={w.title} style={styles.mobileCard}>
                <View style={styles.mobileCardHeaderRow}>
                  <View style={[styles.mobileIconCircle, styles.iconCirclePurple]}>
                    <Icon name="checkmark" size={18} color={Colors.primaryLavenderDeep} />
                  </View>
                  <View style={styles.mobileCardTextCol}>
                    <Text style={styles.mobileCardTitle} numberOfLines={1}>{w.title}</Text>
                    <Text style={styles.mobileCardBody} numberOfLines={2}>{w.body}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>

          <Text style={styles.smallNote}>
            Instead of saying “I can’t do this”, try “I can’t do this yet.”
          </Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Growth Zone</Text>
          <Text style={styles.sectionSubtitle}>Interactive tools to build your confidence and mindset.</Text>

          <View style={styles.stack}>
            {actions.map((a) => (
              <View key={a.title} style={styles.actionCardMobile}>
                <View style={styles.actionTopRow}>
                  <View style={[styles.actionIconWrap, toneBg[a.tone]]}>
                    <Icon name={a.icon} size={20} color={toneText[a.tone]} />
                  </View>
                  <View style={styles.actionTextCol}>
                    <Text style={styles.actionTitle} numberOfLines={1}>{a.title}</Text>
                    <Text style={styles.actionBody} numberOfLines={2}>{a.body}</Text>
                  </View>
                </View>
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: toneButton[a.tone] }]} activeOpacity={0.9} onPress={() => openExternal(a.title)}>
                  <Text style={styles.actionBtnText}>{a.cta}</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Real-Life Connections</Text>
          <Text style={styles.sectionSubtitle}>See how a growth mindset connects to other parts of daily life.</Text>
          <View style={styles.stack}>
            {connections.map((c) => (
              <TouchableOpacity key={c.title} style={styles.mobileCard} activeOpacity={0.9} onPress={() => openConnection(c)}>
                <View style={styles.mobileCardHeaderRow}>
                  <View style={[styles.mobileIconCircle, styles.iconCircleBlue]}>
                    <Icon name="link-outline" size={18} color={Colors.blue} />
                  </View>
                  <View style={styles.mobileCardTextCol}>
                    <Text style={styles.mobileCardTitle} numberOfLines={1}>{c.title}</Text>
                    <Text style={styles.mobileCardBody} numberOfLines={2}>{c.body}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>When to Ask for Help</Text>
          <Text style={styles.sectionSubtitle}>Remember, asking for help is a sign of strength — not weakness.</Text>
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
  iconCirclePurple: { backgroundColor: Colors.purpleSoft, borderColor: 'rgba(76,29,149,0.18)' },
  iconCircleBlue: { backgroundColor: Colors.cardColors.blue, borderColor: 'rgba(78,155,255,0.25)' },
  mobileCardTextCol: { flex: 1 },
  mobileCardTitle: { color: Colors.textPrimary, fontSize: 14, fontWeight: '800', lineHeight: 18 },
  mobileCardBody: { marginTop: 6, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },

  smallNote: { marginTop: 12, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },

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
  actionBtn: { marginTop: 10, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 999, alignItems: 'center', alignSelf: 'flex-start' },
  actionBtnText: { color: '#FFF', fontSize: 12, fontWeight: '800' },

  helpGrid: { marginTop: 12 },
  helpCard: { backgroundColor: Colors.neutral100, borderRadius: 16, borderWidth: 1, borderColor: Colors.border, padding: 14, marginBottom: 12 },
  helpTitle: { color: Colors.textPrimary, fontSize: 14, fontWeight: '800' },
  helpBody: { marginTop: 6, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },
  helpBtn: { marginTop: 10, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 999, alignSelf: 'flex-start' },
  helpBtnText: { color: '#FFF', fontSize: 12, fontWeight: '800' },

  openFullBtn: { marginTop: 6, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.blue, paddingHorizontal: 12, paddingVertical: 10, borderRadius: 999 },
  openFullBtnText: { color: '#FFF', fontSize: 12, fontWeight: '800', marginRight: 8 },
})
