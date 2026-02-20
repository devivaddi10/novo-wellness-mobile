import React, { useState } from 'react'
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Linking, Image, Modal } from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import Icon from 'react-native-vector-icons/Ionicons'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { Colors } from '../../../theme/colors';
import StudyPlanner from './StudyPlanner';
import SetupSprintModal from './SetupSprintModal';
import type { ResourcesStackParamList } from '../../../navigation/ResourcesStack'

type Tone = 'blue' | 'purple' | 'green' | 'orange'

type WhyCard = {
  title: string
  body: string
  icon: string
  tone: Tone
}

type ActionCard = {
  title: string
  body: string
  icon: string
  cta: string
  tone: Tone
  onPress?: () => void
}

const buddyBot = require('../../../assets/images/buddybot.png')

const toneBg: Record<Tone, { backgroundColor: string; borderColor: string }> = {
  blue: { backgroundColor: Colors.cardColors.blue, borderColor: 'rgba(78,155,255,0.25)' },
  purple: { backgroundColor: Colors.purpleSoft, borderColor: 'rgba(76,29,149,0.18)' },
  green: { backgroundColor: Colors.cardColors.green, borderColor: 'rgba(76,195,138,0.25)' },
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

export default function FocusStudySkillsScreen({ navigation }: NativeStackScreenProps<ResourcesStackParamList, 'FocusStudySkills'>) {
  const [showStudyPlanner, setShowStudyPlanner] = useState(false);
  const [showSprintModal, setShowSprintModal] = useState(false);
  const insets = useSafeAreaInsets()

  const whyCards: WhyCard[] = [
    {
      title: 'Less Exam Stress',
      body: 'You reduce exam stress by preparing steadily instead of cramming.',
      icon: 'shield-checkmark-outline',
      tone: 'blue',
    },
    {
      title: 'Learn Faster',
      body: 'You learn faster because your brain stays sharp and remembers more.',
      icon: 'school-outline',
      tone: 'purple',
    },
    {
      title: 'Feel in Control',
      body: "You'll feel confident knowing you're in control of your studies.",
      icon: 'sparkles-outline',
      tone: 'green',
    },
    {
      title: 'More Time for Fun',
      body: 'You save time for fun activities like playing or hanging out with friends.',
      icon: 'happy-outline',
      tone: 'orange',
    },
  ]

  const actions: ActionCard[] = [
    {
      title: 'Study Planner',
      body: 'Plan your study sessions with time blocks and breaks.',
      icon: 'calendar-outline',
      cta: 'Plan Now',
      tone: 'blue',
      onPress: () => setShowStudyPlanner(true)
    },
    {
      title: 'Setup Sprint',
      body: 'Prepare your environment for a focused study session.',
      icon: 'timer-outline',
      cta: 'Start Setup',
      tone: 'purple',
      onPress: () => setShowSprintModal(true)
    },
  ]

  const openExternal = (title: string, url: string) => {
    navigation.navigate('ExternalResource', { title, url })
  }

  const callNumber = (digits: string) => {
    Linking.openURL(`tel:${digits}`).catch(() => {})
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
<StudyPlanner 
        visible={showStudyPlanner} 
        onClose={() => setShowStudyPlanner(false)} 
      />
      <SetupSprintModal
        visible={showSprintModal}
        onClose={() => setShowSprintModal(false)}
      />

      <LinearGradient colors={[Colors.primary, Colors.primary]} style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <View style={styles.headerTopRow}>
          <TouchableOpacity style={styles.backBtn} activeOpacity={0.85} onPress={() => navigation.goBack()}>
            <Icon name="chevron-back" size={20} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Focus & Study Skills</Text>
          <View style={styles.headerRightSpacer} />
        </View>
        <Text style={styles.headerSubtitle} numberOfLines={2}>
          {'Good study habits make learning feel less overwhelming and more manageable.'}
        </Text>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.sectionHeaderLeft}>
              <Text style={styles.sectionTitle}>Why Focus Habits Matter</Text>
              <Text style={styles.sectionSubtitle}>
                Good study habits make learning feel less overwhelming and more manageable.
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

          <Text style={styles.smallNote}>
            For example, using short study sessions can help you tackle tough subjects like math without feeling tired, and a clear workspace can make homework feel easier.
          </Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Improve Your Focus</Text>
          <Text style={styles.sectionSubtitle}>Two quick tools to plan smart and get ready to crush a session.</Text>

          <View style={styles.stack}>
            {actions.map((c) => (
              <View key={c.title} style={styles.actionCardMobile}>
                <View style={styles.actionTopRow}>
                  <View style={[styles.actionIconWrap, toneBg[c.tone]]}>
                    <Icon name={c.icon} size={20} color={toneText[c.tone]} />
                  </View>
                  <View style={styles.actionTextCol}>
                    <Text style={styles.actionTitle} numberOfLines={1}>{c.title}</Text>
                    <Text style={styles.actionBody} numberOfLines={2}>{c.body}</Text>
                  </View>
                </View>
                <TouchableOpacity 
                  style={[styles.actionBtn, { backgroundColor: toneButton[c.tone] }]} 
                  activeOpacity={0.9} 
                  onPress={c.onPress}
                >
                  <Text style={styles.actionBtnText}>{c.cta}</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Focus Connections</Text>
          <Text style={styles.sectionSubtitle}>How your study habits connect with other skills.</Text>

          <View style={styles.stack}>
            <TouchableOpacity style={styles.mobileCard} activeOpacity={0.9} onPress={() => navigation.navigate('SleepRelaxation')}>
              <View style={styles.mobileCardHeaderRow}>
                <View style={[styles.mobileIconCircle, toneBg.green]}>
                  <Icon name="moon-outline" size={18} color={toneText.green} />
                </View>
                <View style={styles.mobileCardTextCol}>
                  <Text style={styles.mobileCardTitle} numberOfLines={1}>Sleep & Relaxation</Text>
                  <Text style={styles.mobileCardBody} numberOfLines={2}>A rested brain gives you better attention and memory.</Text>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.mobileCard} activeOpacity={0.9} onPress={() => navigation.navigate('DigitalWellness')}>
              <View style={styles.mobileCardHeaderRow}>
                <View style={[styles.mobileIconCircle, toneBg.blue]}>
                  <Icon name="phone-portrait-outline" size={18} color={toneText.blue} />
                </View>
                <View style={styles.mobileCardTextCol}>
                  <Text style={styles.mobileCardTitle} numberOfLines={1}>Digital Wellness</Text>
                  <Text style={styles.mobileCardBody} numberOfLines={2}>Reduce distractions so your focus stays strong.</Text>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.mobileCard} activeOpacity={0.9} onPress={() => navigation.navigate('StressManagement')}>
              <View style={styles.mobileCardHeaderRow}>
                <View style={[styles.mobileIconCircle, toneBg.purple]}>
                  <Icon name="leaf-outline" size={18} color={toneText.purple} />
                </View>
                <View style={styles.mobileCardTextCol}>
                  <Text style={styles.mobileCardTitle} numberOfLines={1}>Stress Management</Text>
                  <Text style={styles.mobileCardBody} numberOfLines={2}>Use calming tools to reset during study pressure.</Text>
                </View>
              </View>
            </TouchableOpacity>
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
