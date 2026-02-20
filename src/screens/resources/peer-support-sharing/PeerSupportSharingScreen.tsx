import React from 'react'
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Linking, Image } from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import Icon from 'react-native-vector-icons/Ionicons'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { Colors } from '../../../theme/colors'
import type { ResourcesStackParamList } from '../../../navigation/ResourcesStack'

type Tone = 'blue' | 'purple' | 'green' | 'orange'

type WhyCard = {
  title: string
  body: string
  icon: string
  tone: Tone
}

type SuperpowerCard = {
  title: string
  body: string
  icon: string
  tone: Tone
  cta: string
}

type SafetyCard = {
  title: string
  body: string
  icon: string
  tone: Tone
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

export default function PeerSupportSharingScreen({ navigation }: NativeStackScreenProps<ResourcesStackParamList, 'PeerSupportSharing'>) {
  const insets = useSafeAreaInsets()

  const whyCards: WhyCard[] = [
    { title: 'Reduce Anxiety', body: 'You reduce anxiety by sharing worries and getting support.', icon: 'chatbubbles-outline', tone: 'blue' },
    { title: 'Feel Supported', body: 'You feel supported knowing someone listens and cares.', icon: 'heart-outline', tone: 'green' },
    { title: 'Build Resilience', body: 'You build resilience to handle tough times, like arguments or school challenges.', icon: 'shield-checkmark-outline', tone: 'purple' },
    { title: 'Learn Together', body: 'You learn by collaborating and practicing good habits with friends.', icon: 'people-outline', tone: 'orange' },
  ]

  const superpowers: SuperpowerCard[] = [
    { title: 'Active Listening Lab', body: 'Practice listening skills so friends feel heard.', icon: 'ear-outline', tone: 'green', cta: 'Try Now' },
    { title: 'Turn “You” into “I”', body: 'Speak calmly using “I feel…” to reduce conflict.', icon: 'chatbox-ellipses-outline', tone: 'blue', cta: 'Try Now' },
    { title: 'Conflict Choices Lab', body: 'Pick helpful responses in tricky situations.', icon: 'git-compare-outline', tone: 'purple', cta: 'Try Now' },
    { title: 'Design Your Support Circle', body: 'List trusted people you can talk to when you need help.', icon: 'people-circle-outline', tone: 'orange', cta: 'Try Now' },
    { title: 'Safe Group Role Check', body: 'Check if a group is supportive and respectful.', icon: 'checkmark-done-outline', tone: 'green', cta: 'Try Now' },
  ]

  const safetyCards: SafetyCard[] = [
    { title: 'Confidentiality', body: 'Never share a friend\'s private story outside the group, even with other friends.', icon: 'lock-closed-outline', tone: 'purple' },
    { title: 'Respect & Kindness', body: 'Include everyone, no matter their background, and avoid judging.', icon: 'hand-left-outline', tone: 'green' },
    { title: 'Know Your Limits', body: 'Don\'t try to "fix" serious problems. Guide them to a trusted adult, like a teacher or counselor.', icon: 'pause-outline', tone: 'blue' },
    { title: 'Cultural Sensitivity', body: 'We celebrate all cultures and traditions, from Diwali to Eid, making our group welcoming for everyone.', icon: 'globe-outline', tone: 'orange' },
    { title: 'Accessibility', body: 'No fancy tools needed—just a notebook or a trusted friend to get started with peer support.', icon: 'accessibility-outline', tone: 'blue' },
    { title: 'Supportive Tone', body: 'It\'s okay to have tough days. We\'re here to help each other through them, no need to be perfect.', icon: 'sparkles-outline', tone: 'green' },
  ]

  const handleNext = () => {
    navigation.navigate('PeerSupportSharing')
  }

  const handleSuperpowerPress = (title: string) => {
    switch (title) {
      case 'Active Listening Lab':
        navigation.navigate('ActiveListeningLab');
        break;
      case 'Turn "You" into "I"':
        navigation.navigate('TurnYouInto');
        break;
      case 'Conflict Choices Lab':
        navigation.navigate('ConflictChoicesLab');
        break;
      case 'Design Your Support Circle':
        navigation.navigate('DesignSupportCircle');
        break;
      case 'Safe Group Role Check':
        navigation.navigate('SafeGroupRoleCheck');
        break;
      default:
        navigation.navigate('PeerSupportSharing');
        break;
    }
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
          <Text style={styles.headerTitle}>Peer Support & Sharing</Text>
          <View style={styles.headerRightSpacer} />
        </View>
        <Text style={styles.headerSubtitle} numberOfLines={2}>
          {'Build supportive friendships with listening, kindness, and safe sharing.'}
        </Text>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.sectionHeaderLeft}>
              <Text style={styles.sectionTitle}>Why Friends Make a Difference</Text>
              <Text style={styles.sectionSubtitle}>
                Strong friendships and peer support make you feel understood, less alone, and more confident. When you connect with friends:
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
            For example, talking to a friend about a tough day can make it feel lighter, and listening to them can strengthen your bond.
          </Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Build Your Support Superpowers</Text>
          <Text style={styles.sectionSubtitle}>
            Try these quick mini-games to practice listening, speaking kindly, solving conflicts, and creating a safe support circle.
          </Text>

          <View style={styles.stack}>
            {superpowers.map((s) => (
              <View key={s.title} style={styles.actionCardMobile}>
                <View style={styles.actionTopRow}>
                  <View style={[styles.actionIconWrap, toneBg[s.tone]]}>
                    <Icon name={s.icon} size={20} color={toneText[s.tone]} />
                  </View>
                  <View style={styles.actionTextCol}>
                    <Text style={styles.actionTitle} numberOfLines={1}>{s.title}</Text>
                    <Text style={styles.actionBody} numberOfLines={2}>{s.body}</Text>
                  </View>
                </View>
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: toneButton[s.tone] }]} activeOpacity={0.9} onPress={() => handleSuperpowerPress(s.title)}>
                  <Text style={styles.actionBtnText}>{s.cta}</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Safety & Accessibility</Text>
          <Text style={styles.sectionSubtitle}>Simple rules that keep sharing supportive, respectful, and safe.</Text>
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
})