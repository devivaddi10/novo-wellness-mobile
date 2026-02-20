import React from 'react'
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Linking } from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import Icon from 'react-native-vector-icons/Ionicons'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { Colors } from '../../../theme/colors'
import type { ResourcesStackParamList } from '../../../navigation/ResourcesStack'

type HelplineCard = {
  name: string
  description: string
  number: string
  tone: 'red' | 'orange' | 'blue' | 'green'
}


export default function WhenToAskForHelpScreen({ navigation }: NativeStackScreenProps<ResourcesStackParamList, 'WhenToAskForHelp'>) {
  const insets = useSafeAreaInsets()

  // Navigation functions for different help sections
  const navigateToStressManagement = () => {
    navigation.navigate('StressManagement')
  }

  const navigateToBreathingExercise = () => {
    navigation.navigate('BreathingExercise')
  }

  const navigateToPositiveSelfTalk = () => {
    navigation.navigate('PositiveSelfTalk')
  }

  const navigateToQuickExercise = () => {
    navigation.navigate('QuickExercise')
  }

  const navigateToSleepRelaxation = () => {
    navigation.navigate('SleepRelaxation')
  }

  const navigateToGratitudeJournal = () => {
    navigation.navigate('GratitudeJournal')
  }

  const callNumber = (number: string, contactName?: string) => {
    const digits = number.replace(/\s/g, '')
    navigation.navigate('Call', { 
      phoneNumber: digits,
      contactName: contactName || 'Helpline'
    })
  }

  const openPractice = () => {
    // Navigate to Active Listening Lab for practice conversations
    navigation.navigate('ActiveListeningLab')
  }

  const whyItMatters = [
    { title: 'Feel Less Alone', body: 'Sharing your thoughts helps you feel supported.' },
    { title: 'Solve Problems Early', body: 'Small issues are easier to handle when you ask early.' },
    { title: 'Build Resilience', body: 'Support helps you cope and bounce back faster.' },
    { title: 'Stay Connected', body: 'Being open strengthens trust with people who care.' },
  ]

  const emotionalSigns = [
    'Feeling overwhelmed or hopeless',
    'Strong sadness, anxiety, or panic',
    'Losing interest in things you usually enjoy',
  ]

  const physicalSigns = [
    'Difficulty concentrating or making decisions',
    'Withdrawing from friends and family',
    'Physical symptoms like headaches or stomach aches with stress',
  ]

  const situations = [
    'Schoolwork or exams feel unmanageable',
    'Problems with friends or relationships',
    'Feeling lost, angry, or overwhelmed',
    'Health concerns (physical or mental)',
    'Dealing with stress or anxiety',
    'Family issues or conflict at home',
    'Making important decisions',
    'Financial difficulties',
  ]

  const steps = [
    {
      title: 'Identify What You Need',
      body: 'Name what you feel and what kind of support would help (listen, advice, or practical help).',
    },
    {
      title: 'Choose the Right Person',
      body: 'Pick someone you trust: parent, teacher, counselor, friend, or helpline.',
    },
    {
      title: 'Find the Right Time',
      body: 'Choose a calm moment when the other person can focus on you.',
    },
    {
      title: 'Be Direct and Honest',
      body: 'Use simple words. You don’t need a perfect explanation to ask for help.',
    },
    {
      title: 'Open to Suggestions',
      body: 'Try one small next step. If it doesn’t help, ask again or talk to someone else.',
    },
  ]

  const phrases = [
    'I’m having a hard time. Could you help me?',
    'I’m feeling ____. I would really like someone to talk to.',
    'I’m not sure how to handle this situation. Can I get your advice?',
    'I need someone to listen. Do you have a few minutes?',
    'I’ve been feeling stuck. Can I meet with you?',
    'I could use some support right now. Would you be willing to help?',
  ]

  const helplines: HelplineCard[] = [
    {
      name: 'Childline India',
      description: '24/7 emergency phone outreach for children in need of care and protection',
      number: '1098',
      tone: 'red',
    },
    {
      name: 'NIMHANS Helpline',
      description: 'Mental health support and counseling services',
      number: '080-46110007',
      tone: 'orange',
    },
    {
      name: 'iCall',
      description: 'Psychological counseling and support',
      number: '022-25521111',
      tone: 'blue',
    },
    {
      name: 'Vandrevala Foundation',
      description: '24/7 mental health support and counseling',
      number: '9999 666 555',
      tone: 'green',
    },
  ]

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      <LinearGradient colors={[Colors.primary, Colors.primary]} style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <View style={styles.headerTopRow}>
          <TouchableOpacity style={styles.backBtn} activeOpacity={0.85} onPress={() => navigation.goBack()}>
            <Icon name="chevron-back" size={20} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>When to Ask for Help</Text>
          <View style={styles.headerRightSpacer} />
        </View>
        <Text style={styles.headerSubtitle} numberOfLines={2}>
          Know the signs and get guidance on when to reach out for support.
        </Text>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Why It Matters</Text>
          <View style={styles.grid2}>
            {whyItMatters.map((c) => (
              <View key={c.title} style={styles.miniCard}>
                <Text style={styles.miniTitle}>{c.title}</Text>
                <Text style={styles.miniBody}>{c.body}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Signs You Might Need Help</Text>
          <Text style={styles.sectionSubtitle}>It’s okay to reach out when you notice these signs.</Text>
          <View style={styles.signsWrap}>
            <View style={[styles.signsCard, { backgroundColor: Colors.purpleSoft, borderColor: 'rgba(76, 29, 149, 0.14)' }]}>
              <Text style={[styles.signsTitle, { color: Colors.primaryLavenderDeep }]}>Emotional Signs</Text>
              {emotionalSigns.map((s) => (
                <View key={s} style={styles.bulletRow}>
                  <Text style={[styles.bulletDot, { color: Colors.primaryLavenderDeep }]}>•</Text>
                  <Text style={[styles.bulletText, { color: Colors.primaryLavenderDeep }]}>{s}</Text>
                </View>
              ))}
            </View>

            <View style={[styles.signsCard, { backgroundColor: Colors.success, borderColor: 'rgba(57,193,182,0.22)' }]}>
              <Text style={[styles.signsTitle, { color: Colors.teal }]}>Physical & Behavioral Signs</Text>
              {physicalSigns.map((s) => (
                <View key={s} style={styles.bulletRow}>
                  <Text style={[styles.bulletDot, { color: Colors.teal }]}>•</Text>
                  <Text style={[styles.bulletText, { color: Colors.teal }]}>{s}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={[styles.noteCard, { backgroundColor: Colors.orangeSoft, borderColor: 'rgba(236,168,97,0.25)' }]}>
            <Text style={styles.noteText}>
              Remember: You don’t need to wait until things feel “bad enough” to ask for help. Reaching out early can prevent problems from getting worse.
            </Text>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Common Situations Where Help is Valuable</Text>
          <View style={styles.listCard}>
            {situations.map((s) => (
              <View key={s} style={styles.listRow}>
                <Icon name="checkmark-circle" size={16} color={Colors.teal} />
                <Text style={styles.listText}>{s}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>How to Ask for Help</Text>
          <Text style={styles.sectionSubtitle}>Practical steps to reach out</Text>

          <View style={styles.twoCol}>
            <View style={styles.stepsCol}>
              <Text style={styles.subTitle}>Steps to Ask</Text>
              {steps.map((s, idx) => (
                <View key={s.title} style={styles.stepCard}>
                  <View style={styles.stepHeader}>
                    <View style={styles.stepNum}>
                      <Text style={styles.stepNumText}>{idx + 1}</Text>
                    </View>
                    <Text style={styles.stepTitle}>{s.title}</Text>
                  </View>
                  <Text style={styles.stepBody}>{s.body}</Text>
                </View>
              ))}
            </View>

            <View style={styles.phrasesCol}>
              <Text style={styles.subTitle}>Helpful Phrases</Text>
              <View style={styles.phrasesCard}>
                {phrases.map((p) => (
                  <View key={p} style={styles.phraseRow}>
                    <Icon name="chatbubble-ellipses" size={14} color={Colors.primaryLavenderDeep} />
                    <Text style={styles.phraseText}>{p}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.practiceCard}>
                <Text style={styles.practiceTitle}>Practice Conversation</Text>
                <Text style={styles.practiceBody}>Role-play asking for help in a safe environment</Text>
                <TouchableOpacity style={styles.practiceBtn} activeOpacity={0.9} onPress={openPractice}>
                  <Text style={styles.practiceBtnText}>Start Practice</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Get Help Now</Text>
          <Text style={styles.sectionSubtitle}>
            Helpline Directory • <Text style={styles.support24}>24/7 support is available</Text>
          </Text>

          <View style={styles.grid2}>
            {helplines.map((h) => (
              <View key={h.name} style={[styles.helplineCard, helplineTone[h.tone]]}>
                <Text style={styles.helplineTitle}>{h.name}</Text>
                <Text style={styles.helplineDesc}>{h.description}</Text>
                <View style={styles.helplineBottom}>
                  <Text style={styles.helplineNumber}>{h.number}</Text>
                  <TouchableOpacity style={styles.callCircle} activeOpacity={0.9} onPress={() => callNumber(h.number)}>
                    <Icon name="call" size={16} color={Colors.textPrimary} />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  )
}

const helplineTone = StyleSheet.create({
  red: { backgroundColor: '#FEE2E2', borderColor: '#FECACA' },
  orange: { backgroundColor: '#FFEDD5', borderColor: '#FED7AA' },
  blue: { backgroundColor: '#DBEAFE', borderColor: '#BFDBFE' },
  green: { backgroundColor: '#DCFCE7', borderColor: '#BBF7D0' },
})

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: 16, paddingBottom: 16 },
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

  scrollContent: { padding: 16, paddingBottom: 24 },

  sectionCard: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 14,
  },
  sectionTitle: { color: Colors.textPrimary, fontSize: 16, fontWeight: '800' },
  sectionSubtitle: { marginTop: 6, color: Colors.textSecondary, fontSize: 13, lineHeight: 18 },
  support24: { color: '#EF4444', fontWeight: '800' },

  grid2: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 12 },
  miniCard: {
    width: '48%',
    backgroundColor: Colors.neutral100,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
    marginBottom: 12,
  },
  miniTitle: { color: Colors.textPrimary, fontSize: 13, fontWeight: '800' },
  miniBody: { marginTop: 6, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },

  signsWrap: { marginTop: 12 },
  signsCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
    marginBottom: 12,
  },
  signsTitle: { fontSize: 13, fontWeight: '900' },
  bulletRow: { flexDirection: 'row', marginTop: 8 },
  bulletDot: { width: 16, fontSize: 14, lineHeight: 18 },
  bulletText: { flex: 1, fontSize: 12, lineHeight: 18 },

  noteCard: { borderRadius: 14, borderWidth: 1, padding: 12, marginTop: 4 },
  noteText: { color: Colors.textSecondary, fontSize: 12, lineHeight: 18 },

  listCard: {
    marginTop: 12,
    backgroundColor: Colors.neutral100,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
  },
  listRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  listText: { flex: 1, marginLeft: 10, color: Colors.textSecondary, fontSize: 12, lineHeight: 18 },

  twoCol: { marginTop: 12 },
  stepsCol: { marginBottom: 12 },
  phrasesCol: {},

  subTitle: { color: Colors.textPrimary, fontSize: 13, fontWeight: '900' },

  stepCard: {
    marginTop: 10,
    backgroundColor: Colors.neutral100,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
  },
  stepHeader: { flexDirection: 'row', alignItems: 'center' },
  stepNum: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.orangeSoft,
    borderWidth: 1,
    borderColor: 'rgba(236,168,97,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  stepNumText: { color: Colors.orange, fontSize: 12, fontWeight: '900' },
  stepTitle: { flex: 1, color: Colors.textPrimary, fontSize: 13, fontWeight: '800' },
  stepBody: { marginTop: 8, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },

  phrasesCard: {
    marginTop: 10,
    backgroundColor: Colors.purpleSoft,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(76, 29, 149, 0.14)',
    padding: 12,
  },
  phraseRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  phraseText: { flex: 1, marginLeft: 10, color: Colors.primaryLavenderDeep, fontSize: 12, lineHeight: 18 },

  practiceCard: {
    marginTop: 12,
    backgroundColor: Colors.primaryLavenderDeep,
    borderRadius: 16,
    padding: 14,
  },
  practiceTitle: { color: '#FFF', fontSize: 13, fontWeight: '900' },
  practiceBody: { marginTop: 6, color: 'rgba(255,255,255,0.92)', fontSize: 12, lineHeight: 18 },
  practiceBtn: {
    marginTop: 12,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
  },
  practiceBtnText: { color: '#FFF', fontSize: 12, fontWeight: '900' },

  helplineCard: {
    width: '48%',
    borderRadius: 16,
    borderWidth: 2,
    padding: 12,
    marginBottom: 12,
  },
  helplineTitle: { color: Colors.textPrimary, fontSize: 13, fontWeight: '900' },
  helplineDesc: { marginTop: 6, color: Colors.textSecondary, fontSize: 11, lineHeight: 15 },
  helplineBottom: {
    marginTop: 10,
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  helplineNumber: { color: Colors.textPrimary, fontSize: 14, fontWeight: '900' },
  callCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
  },
})
