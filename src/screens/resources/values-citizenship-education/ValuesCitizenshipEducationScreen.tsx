import React from 'react'
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Linking, Image } from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import Icon from 'react-native-vector-icons/Ionicons'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import type { StackNavigationProp } from '@react-navigation/stack'
import { Colors } from '../../../theme/colors'
import type { ResourcesStackParamList } from '../../../navigation/ResourcesStack'

type WhyItem = {
  title: string
  body: string
}

type ValueCard = {
  title: string
  body: string
  tags: string[]
}

type CitizenshipTab = 'constitutional' | 'duties' | 'community' | 'digital'

type CitizenshipCard = {
  title: string
  bullets: string[]
}


const buddyBot = require('../../../assets/images/buddybot.png')

export default function ValuesCitizenshipEducationScreen({ navigation }: NativeStackScreenProps<ResourcesStackParamList, 'ValuesCitizenshipEducation'>) {
  const insets = useSafeAreaInsets()

  const [tab, setTab] = React.useState<CitizenshipTab>('constitutional')

  const whyItems: WhyItem[] = [
    { title: 'Build Character', body: 'Develop strong morals and make better choices.' },
    { title: 'Promote Unity', body: 'Bring people together and respect differences.' },
    { title: 'Reduce Conflict', body: 'Handle disagreements peacefully and fairly.' },
    { title: 'Contribute Positively', body: 'Make a difference in school and society.' },
  ]

  const coreValues: ValueCard[] = [
    { title: 'Respect', body: 'Treat everyone with kindness and dignity.', tags: ['listen', 'use kind words', 'value differences'] },
    { title: 'Responsibility', body: 'Take ownership of your actions and choices.', tags: ['be punctual', 'finish tasks', 'admit mistakes'] },
    { title: 'Empathy', body: 'Understand how others feel and support them.', tags: ['be patient', 'help friends', 'include others'] },
    { title: 'Honesty', body: 'Speak the truth and build trust.', tags: ['tell the truth', 'be fair', 'keep promises'] },
    { title: 'Service', body: 'Help your community in small, real ways.', tags: ['volunteer', 'share', 'care for others'] },
    { title: 'Tolerance', body: 'Accept different opinions, cultures, and beliefs.', tags: ['stay calm', 'learn', 'respect choices'] },
  ]

  const tabCards: Record<CitizenshipTab, CitizenshipCard[]> = {
    constitutional: [
      {
        title: 'Liberty & Equality',
        bullets: ['Everyone deserves fairness', 'Respect equal opportunities', 'Stand up for what is right'],
      },
      {
        title: 'Fundamental Rights',
        bullets: ['Right to education', 'Right to equality', 'Right to freedom'],
      },
      {
        title: 'Secularism',
        bullets: ['Respect all religions', 'Treat everyone equally', 'Practice kindness'],
      },
    ],
    duties: [
      {
        title: 'Care for Public Property',
        bullets: ['Keep surroundings clean', 'Protect school resources', 'Use things responsibly'],
      },
      {
        title: 'Respect the Nation',
        bullets: ['Follow rules', 'Respect the flag', 'Value unity and diversity'],
      },
      {
        title: 'Be a Good Citizen',
        bullets: ['Be honest and helpful', 'Support others', 'Speak up peacefully'],
      },
    ],
    community: [
      {
        title: 'Community Participation',
        bullets: ['Join school clubs', 'Help in events', 'Support teamwork'],
      },
      {
        title: 'Helping Others',
        bullets: ['Include classmates', 'Share resources', 'Offer support'],
      },
      {
        title: 'Peaceful Communication',
        bullets: ['Listen first', 'Use calm words', 'Solve problems together'],
      },
    ],
    digital: [
      {
        title: 'Safe Online Behavior',
        bullets: ['Do not share personal info', 'Use privacy settings', 'Block/report bullying'],
      },
      {
        title: 'Respect Online',
        bullets: ['No hateful messages', 'Think before posting', 'Be kind in chats'],
      },
      {
        title: 'Smart Screen Habits',
        bullets: ['Take breaks', 'Avoid doomscrolling', 'Balance study and fun'],
      },
    ],
  }

  const navigateToValueDetail = (value: ValueCard) => {
    (navigation as any).navigate('ValueDetail', { value })
  }

  const navigateToCitizenshipDetail = (card: CitizenshipCard) => {
    (navigation as any).navigate('CitizenshipDetail', { card, tab })
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      <LinearGradient colors={[Colors.primary, Colors.primary]} style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <View style={styles.headerTopRow}>
          <TouchableOpacity style={styles.backBtn} activeOpacity={0.85} onPress={() => navigation.goBack()}>
            <Icon name="chevron-back" size={20} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Values & Citizenship</Text>
          <View style={styles.headerRightSpacer} />
        </View>
        <Text style={styles.headerSubtitle} numberOfLines={2}>
          {'Learn respect, responsibility, empathy, and how to be a good citizen online and offline.'}
        </Text>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.sectionHeaderLeft}>
              <Text style={styles.sectionTitle}>Why It Matters</Text>
              <Text style={styles.sectionSubtitle}>
                Values and citizenship education help you grow into a kind, responsible and active member of your community.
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

          <Text style={styles.smallNote}>“Standing up for what is right”</Text>
          <Text style={styles.smallNoteSub}>Build a stronger community.</Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Core Values That Guide Us</Text>
          <Text style={styles.sectionSubtitle}>These fundamental principles shape our actions and help us build a strong, compassionate community.</Text>

          <View style={styles.stack}>
            {coreValues.map((c) => (
              <TouchableOpacity
                key={c.title}
                style={styles.valueCardMobile}
                onPress={() => navigateToValueDetail(c)}
                activeOpacity={0.8}
              >
                <View style={styles.valueHeaderRow}>
                  <View style={styles.valueIconCircle}>
                    <Icon name="shield-checkmark-outline" size={18} color={Colors.blue} />
                  </View>
                  <View style={styles.valueTextCol}>
                    <Text style={styles.valueTitle}>{c.title}</Text>
                    <Text style={styles.valueBody}>{c.body}</Text>
                  </View>
                </View>

                <View style={styles.tagRow}>
                  {c.tags.map((t) => (
                    <View key={t} style={styles.tag}>
                      <Text style={styles.tagText}>{t}</Text>
                    </View>
                  ))}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Good Citizenship for Students</Text>
          <Text style={styles.sectionSubtitle}>
            Explore the four parts of good citizenship: constitutional values, fundamental duties, community participation, and digital citizenship.
          </Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsRow}>
            <TouchableOpacity style={[styles.tab, tab === 'constitutional' && styles.tabActive]} activeOpacity={0.9} onPress={() => setTab('constitutional')}>
              <Text style={[styles.tabText, tab === 'constitutional' && styles.tabTextActive]}>Constitutional</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.tab, tab === 'duties' && styles.tabActive]} activeOpacity={0.9} onPress={() => setTab('duties')}>
              <Text style={[styles.tabText, tab === 'duties' && styles.tabTextActive]}>Duties</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.tab, tab === 'community' && styles.tabActive]} activeOpacity={0.9} onPress={() => setTab('community')}>
              <Text style={[styles.tabText, tab === 'community' && styles.tabTextActive]}>Community</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.tab, tab === 'digital' && styles.tabActive]} activeOpacity={0.9} onPress={() => setTab('digital')}>
              <Text style={[styles.tabText, tab === 'digital' && styles.tabTextActive]}>Digital</Text>
            </TouchableOpacity>
          </ScrollView>

          <Text style={styles.subSectionTitle}>
            {tab === 'constitutional'
              ? 'Constitutional Values'
              : tab === 'duties'
              ? 'Fundamental Duties'
              : tab === 'community'
              ? 'Community Participation'
              : 'Digital Citizenship'}
          </Text>

          <View style={styles.stack}>
            {tabCards[tab].map((card) => (
              <TouchableOpacity
                key={card.title}
                style={styles.tabCard}
                onPress={() => navigateToCitizenshipDetail(card)}
                activeOpacity={0.8}
              >
                <View style={styles.mobileCardHeaderRow}>
                  <View style={[styles.mobileIconCircle, styles.iconCircleBlue]}>
                    <Icon name="school-outline" size={18} color={Colors.blue} />
                  </View>
                  <View style={styles.mobileCardTextCol}>
                    <Text style={styles.mobileCardTitle} numberOfLines={1}>{card.title}</Text>
                    <View style={styles.tabCardContent}>
                      <Text style={styles.tabCardTitle}>{card.title}</Text>
                      <View style={styles.bulletList}>
                        {card.bullets.map((b, index) => (
                          <View key={index} style={styles.bulletRow}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText} numberOfLines={1}>{b}</Text>
                          </View>
                        ))}
                      </View>
                      <View style={styles.readMoreContainer}>
                        <Text style={styles.readMoreText}>Read more</Text>
                        <Icon name="chevron-forward" size={16} color={Colors.primary} />
                      </View>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Put Values into Action</Text>
          <Text style={styles.sectionSubtitle}>
            Practice making decisions based on your values through interactive games and real-world scenarios.
          </Text>

          <View style={styles.stack}>
            <View style={styles.actionCardMobile}>
              <View style={styles.actionTopRow}>
                <View style={[styles.actionIconWrap, styles.iconCircleBlue]}>
                  <Icon name="compass-outline" size={20} color={Colors.blue} />
                </View>
                <View style={styles.actionTextCol}>
                  <Text style={styles.actionTitle}>My Inner Compass</Text>
                  <Text style={styles.actionBody} numberOfLines={3}>Learn how to identify your values and use them as a guide in everyday life.</Text>
                </View>
              </View>
              <TouchableOpacity 
                style={[styles.actionBtn, { backgroundColor: Colors.blue }]} 
                activeOpacity={0.9}
                onPress={() => navigation.navigate('ThoughtReframing')}
              >
                <Text style={styles.actionBtnText}>Read The Guide</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.actionCardMobile}>
              <View style={styles.actionTopRow}>
                <View style={[styles.actionIconWrap, styles.iconCircleOrange]}>
                  <Icon name="help-circle-outline" size={20} color={Colors.orange} />
                </View>
                <View style={styles.actionTextCol}>
                  <Text style={styles.actionTitle}>What Would You Do?</Text>
                  <Text style={styles.actionBody} numberOfLines={3}>Try quick scenarios and choose what feels right. Reflect and learn.</Text>
                </View>
              </View>
              <TouchableOpacity 
                style={[styles.actionBtn, { backgroundColor: Colors.orange }]} 
                activeOpacity={0.9}
                onPress={() => navigation.navigate('ActiveListeningLab')}
              >
                <Text style={styles.actionBtnText}>Take a Challenge</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>When to Ask for Help</Text>
          <View style={styles.helpGrid}>
            <View style={styles.helpCard}>
              <Text style={styles.helpTitle}>Childline India</Text>
              <Text style={styles.helpBody}>24/7 helpline for children and teenagers</Text>
              <TouchableOpacity 
                style={[styles.helpBtn, { backgroundColor: Colors.blue }]} 
                activeOpacity={0.9}
                onPress={() => {}}
              >
                <Text style={styles.helpBtnText}>Call: 1098</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.helpCard}>
              <Text style={styles.helpTitle}>NIMHANS</Text>
              <Text style={styles.helpBody}>National Institute of Mental Health and Neurosciences</Text>
              <TouchableOpacity 
                style={[styles.helpBtn, { backgroundColor: Colors.green }]} 
                activeOpacity={0.9}
                onPress={() => {}}
              >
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
  iconCircleOrange: { backgroundColor: Colors.orangeSoft, borderColor: 'rgba(236,168,97,0.25)' },
  mobileCardTextCol: { flex: 1 },
  mobileCardTitle: { color: Colors.textPrimary, fontSize: 14, fontWeight: '800', lineHeight: 18 },
  mobileCardBody: { marginTop: 6, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },

  smallNote: { marginTop: 12, color: Colors.textPrimary, fontSize: 12, fontWeight: '700' },
  smallNoteSub: { marginTop: 4, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },

  valueCardMobile: {
    backgroundColor: Colors.neutral100,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
  },
  valueHeaderRow: { flexDirection: 'row', alignItems: 'flex-start' },
  valueIconCircle: { width: 38, height: 38, borderRadius: 19, backgroundColor: Colors.cardColors.blue, borderWidth: 1, borderColor: 'rgba(78,155,255,0.25)', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  valueTextCol: { flex: 1 },
  valueTitle: { color: Colors.textPrimary, fontSize: 14, fontWeight: '800' },
  valueBody: { marginTop: 4, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },

  tagRow: { marginTop: 10, flexDirection: 'row', flexWrap: 'wrap' },
  tag: { paddingHorizontal: 10, paddingVertical: 8, borderRadius: 999, borderWidth: 1, borderColor: 'rgba(78,155,255,0.22)', backgroundColor: 'rgba(78,155,255,0.10)', marginRight: 10, marginBottom: 10 },
  tagText: { color: Colors.blue, fontSize: 11, fontWeight: '800' },

  tabsRow: { marginTop: 12, paddingRight: 8 },
  tab: { borderRadius: 999, borderWidth: 1, borderColor: Colors.border, backgroundColor: Colors.neutral100, paddingVertical: 10, paddingHorizontal: 12, marginRight: 10 },
  tabActive: { backgroundColor: Colors.blue, borderColor: 'rgba(78,155,255,0.22)' },
  tabText: { color: Colors.textSecondary, fontSize: 12, fontWeight: '800' },
  tabTextActive: { color: '#FFFFFF' },
  
  // Tab card styles
  tabCard: {
    backgroundColor: Colors.neutral100,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
    marginBottom: 12,
  },
  tabCardContent: {
    marginTop: 8,
  },
  tabCardTitle: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 8,
  },
  bulletList: {
    marginBottom: 8,
  },
  bulletRow: {
    flexDirection: 'row',
    marginBottom: 4,
    alignItems: 'flex-start',
  },
  bullet: {
    color: Colors.textSecondary,
    marginRight: 8,
  },
  bulletText: {
    color: Colors.textSecondary,
    fontSize: 12,
    lineHeight: 16,
    flex: 1,
  },
  readMoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  readMoreText: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: '600',
    marginRight: 4,
  },

  subSectionTitle: { marginTop: 12, color: Colors.textPrimary, fontSize: 13, fontWeight: '800' },

  bullets: { marginTop: 10 },
  bulletDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.textSecondary, marginTop: 6, marginRight: 10 },

  actionCardMobile: { backgroundColor: Colors.neutral100, borderRadius: 16, borderWidth: 1, borderColor: Colors.border, padding: 12 },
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
