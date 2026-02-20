import React from 'react'
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Linking } from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import Icon from 'react-native-vector-icons/Ionicons'
import { Colors } from '../../../theme/colors'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import type { ResourcesStackParamList } from '../../../navigation/ResourcesStack'

type BaseAction = {
  onPress?: () => void;
};

type ExternalAction = BaseAction & {
  type: 'external';
  title: string;
  url: string;
};

type CallAction = BaseAction & {
  type: 'call';
  title: string;
  url: string;
};

type NoneAction = BaseAction & {
  type: 'none';
};

type CardAction = ExternalAction | CallAction | NoneAction;

type SmallCard = {
  title: string
  subtitle?: string
  icon: string
  tone: 'teal' | 'pink' | 'purple' | 'blue' | 'orange' | 'green'
  action?: CardAction
  cta?: string
}

const STRESS_URL = 'https://www.novowellness.ai/resources/stress-management'
const FOCUS_URL = 'https://www.novowellness.ai/resources/focus-study-skill'
const HEALTHY_MIND_URL = 'https://www.novowellness.ai/resources/healthy-mind-habits'
const DIGITAL_WELLNESS_URL = 'https://www.novowellness.ai/resources/digital-wellness'

export default function StressManagementScreen({ navigation }: NativeStackScreenProps<ResourcesStackParamList, 'StressManagement'>) {
  const insets = useSafeAreaInsets()

  type ExtendedAction = CardAction | { onPress: () => void };

  const openAction = (action?: ExtendedAction) => {
    if (!action) return;
    
    // Handle custom onPress actions (not part of CardAction)
    if ('onPress' in action && action.onPress && !('type' in action)) {
      action.onPress();
      return;
    }
    
    // Handle CardAction types
    if (!('type' in action)) return;
    
    switch (action.type) {
      case 'none':
        if (action.onPress) action.onPress();
        return;
      case 'call':
        Linking.openURL(action.url).catch(() => {});
        if (action.onPress) action.onPress();
        return;
      case 'external':
        navigation.navigate('ExternalResource', { 
          title: action.title, 
          url: action.url 
        });
        if (action.onPress) action.onPress();
        return;
    }
  }

  const whatIsCards: SmallCard[] = [
    {
      title: 'Normal Stress',
      subtitle: 'A little stress can push you to study or finish homework.\nExample: Test nerves help you prepare.',
      icon: 'leaf-outline',
      tone: 'teal',
    },
    {
      title: 'Harmful Stress',
      subtitle: 'Too much stress can make you tired, anxious, or sick.\nExample: Worrying about grades may disturb your sleep.',
      icon: 'warning-outline',
      tone: 'pink',
    },
  ]

  const causes: SmallCard[] = [
    { title: 'Exams', subtitle: 'Tests, assignments, and academic pressure', icon: 'calendar-outline', tone: 'blue' },
    { title: 'Expectations', subtitle: 'Family, personal, and societal expectations', icon: 'people-outline', tone: 'purple' },
    { title: 'Social Media', subtitle: 'Online pressure and comparison', icon: 'chatbubbles-outline', tone: 'orange' },
    { title: 'Friends', subtitle: 'Social relationships and peer conflicts', icon: 'people-outline', tone: 'pink' },
    { title: 'Sleep', subtitle: 'Poor sleep habits and exhaustion', icon: 'moon-outline', tone: 'teal' },
  ]

  const tryIt: SmallCard[] = [
    {
      title: 'Deep Breathing',
      subtitle: '4-7-8 breathing exercise to help you relax and reduce stress',
      icon: 'heart-outline',
      tone: 'teal',
      cta: 'Open Breathing challenge',
      action: { 
        type: 'none',
        onPress: () => navigation.navigate('BreathingExercise' as any) 
      },
    },
    {
      title: 'Study Chunks',
      subtitle: 'Pomodoro technique for focused study sessions with regular breaks',
      icon: 'timer-outline',
      tone: 'purple',
      cta: 'Open Focus Challenge',
      action: { 
        type: 'none',
        onPress: () => navigation.navigate('StudyChunks' as any) 
      },
    },
    {
      title: 'Positive Self-Talk',
      subtitle: 'Speak to yourself kindly, like you would to a best friend. It builds confidence and reduces worry.',
      icon: 'chatbubble-ellipses-outline',
      tone: 'pink',
      cta: 'Open Self-Talk ',
      action: { 
        type: 'none',
        onPress: () => navigation.navigate('PositiveSelfTalk' as any) 
      },
    },
    {
      title: 'Quick Exercise',
      subtitle: 'Short, effective exercises to reduce stress in minutes',
      icon: 'fitness-outline',
      tone: 'green',
      cta: 'Open Exercise Challenge',
      action: { 
        type: 'none',
        onPress: () => navigation.navigate('QuickExercise' as any) 
      },
    },
  ]

  const quickBusters: SmallCard[] = [
    {
      title: 'Music Therapy',
      subtitle: 'Listen to calming instrumental music or nature sounds',
      icon: 'musical-notes-outline',
      tone: 'blue',
      cta: 'Try Now',
      action: { 
        type: 'none',
        onPress: () => navigation.navigate('MusicTherapy' as any) 
      },
    },
    {
      title: 'Hydration',
      subtitle: 'Track your daily water intake and stay hydrated',
      icon: 'water-outline',
      tone: 'teal',
      cta: 'Track Now',
      action: { 
        type: 'none',
        onPress: () => navigation.navigate('Hydration' as any) 
      },
    },
    {
      title: '5-4-3-2-1 Game',
      subtitle: 'Name 5 things you see, 4 you hear, 3 you feel, 2 you smell, 1 you taste',
      icon: 'hand-left-outline',
      tone: 'purple',
      cta: 'Start Exercise',
      action: { 
        type: 'none',
        onPress: () => navigation.navigate('FiveFourThreeTwoOne' as any) 
      },
    },
    {
      title: 'Power Nap',
      subtitle: 'Close your eyes for 10-15 minutes',
      icon: 'moon-outline',
      tone: 'purple',
      cta: 'Start Nap',
      action: { 
        type: 'none',
        onPress: () => navigation.navigate('PowerNap' as any) 
      },
    },
  ]

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} translucent={true} />
      <LinearGradient 
        colors={[Colors.primary, Colors.primary]} 
        style={[styles.header, { paddingTop: insets.top + 10 }]}
      >
        <View style={styles.headerTopRow}>
          <TouchableOpacity 
            style={styles.backBtn} 
            activeOpacity={0.85} 
            onPress={() => navigation.goBack()}
          >
            <Icon name="chevron-back" size={20} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Stress Management</Text>
          <View style={styles.headerRightSpacer} />
        </View>
        <Text style={styles.headerSubtitle} numberOfLines={2}>
          {"You're not alone. Let's explore how to find your calm."}
        </Text>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>What is Stress?</Text>
          <Text style={styles.sectionSubtitle}>
            Stress is your body's natural response to pressure or challenge. A little stress can help you focus and take action, but too much for too long can feel overwhelming.
          </Text>
          <View style={styles.stack}>
            {whatIsCards.map((c) => (
              <View key={c.title} style={styles.mobileCard}>
                <View style={styles.mobileCardHeaderRow}>
                  <View style={[styles.mobileIconCircle, toneBg[c.tone]]}>
                    <Icon name={c.icon} size={18} color={toneText[c.tone]} />
                  </View>
                  <View style={styles.mobileCardTextCol}>
                    <Text style={styles.mobileCardTitle}>{c.title}</Text>
                    {!!c.subtitle && <Text style={styles.mobileCardBody}>{c.subtitle}</Text>}
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Common Causes of Student Stress</Text>
          <View style={styles.stack}>
            {causes.map((c) => (
              <View key={c.title} style={styles.mobileCard}>
                <View style={styles.mobileCardHeaderRow}>
                  <View style={[styles.mobileIconCircle, toneBg[c.tone]]}>
                    <Icon name={c.icon} size={18} color={toneText[c.tone]} />
                  </View>
                  <View style={styles.mobileCardTextCol}>
                    <Text style={styles.mobileCardTitle} numberOfLines={2}>
                      {c.title}
                    </Text>
                    {!!c.subtitle && (
                      <Text style={styles.mobileCardBody} numberOfLines={2}>
                        {c.subtitle}
                      </Text>
                    )}
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Try It Yourself</Text>
          <View style={styles.stack}>
            {tryIt.map((c) => (
              <View key={c.title} style={styles.actionCardMobile}>
                <View style={styles.actionTopRow}>
                  <View style={[styles.actionIconWrap, toneBg[c.tone]]}>
                    <Icon name={c.icon} size={20} color={toneText[c.tone]} />
                  </View>
                  <View style={styles.actionTextCol}>
                    <Text style={styles.actionTitle}>{c.title}</Text>
                    {!!c.subtitle && <Text style={styles.actionBody} numberOfLines={3}>{c.subtitle}</Text>}
                  </View>
                </View>
                {!!c.cta && (
                  <TouchableOpacity style={[styles.actionBtn, { backgroundColor: toneButton[c.tone] }]} activeOpacity={0.9} onPress={() => openAction(c.action)}>
                    <Text style={styles.actionBtnText}>{c.cta}</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Quick Stress Busters</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hScroll}>
            {quickBusters.map((c) => (
              <View key={c.title} style={styles.busterCard}>
                <View style={[styles.busterIconWrap, toneBg[c.tone]]}>
                  <Icon name={c.icon} size={18} color={toneText[c.tone]} />
                </View>
                <Text style={styles.busterTitle} numberOfLines={1}>{c.title}</Text>
                {!!c.subtitle && <Text style={styles.busterBody} numberOfLines={3}>{c.subtitle}</Text>}
                {!!c.cta && (
                  <TouchableOpacity style={[styles.tryNowBtn, { backgroundColor: toneButton[c.tone] }]} activeOpacity={0.9} onPress={() => openAction(c.action)}>
                    <Text style={styles.tryNowText}>{c.cta}</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>When to Ask for Help</Text>
          <View style={styles.helpGrid}>
            <View style={styles.helpCard}>
              <Text style={styles.helpTitle}>Childline India</Text>
              <Text style={styles.helpBody}>24/7 helpline for children and teenagers</Text>
              <TouchableOpacity style={styles.helpBtn} activeOpacity={0.9} onPress={() => openAction({ type: 'call', title: 'Childline India', url: 'tel:1098' })}>
                <Text style={styles.helpBtnText}>Call: 1098</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.helpCard}>
              <Text style={styles.helpTitle}>NIMHANS</Text>
              <Text style={styles.helpBody}>National Institute of Mental Health and Neurosciences</Text>
              <TouchableOpacity style={styles.helpBtn} activeOpacity={0.9} onPress={() => openAction({ type: 'call', title: 'NIMHANS', url: 'tel:08046110007' })}>
                <Text style={styles.helpBtnText}>Call: 080-46110007</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>More Resources</Text>
          <View style={styles.moreRow}>
            <TouchableOpacity 
              style={styles.moreChip} 
              activeOpacity={0.9} 
              onPress={() => navigation.navigate('StressManagement' as any)}
            >
              <Text style={styles.moreChipText}>Stress Management</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.moreChip} 
              activeOpacity={0.9} 
              onPress={() => navigation.navigate('FocusStudySkills' as any)}
            >
              <Text style={styles.moreChipText}>Focus & Study Skills</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.moreChip} 
              activeOpacity={0.9} 
              onPress={() => navigation.navigate('HealthyMindHabits' as any)}
            >
              <Text style={styles.moreChipText}>Healthy Mind Habits</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.moreChip} 
              activeOpacity={0.9} 
              onPress={() => navigation.navigate('DigitalWellness' as any)}
            >
              <Text style={styles.moreChipText}>Digital Wellness</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  )
}

const toneText: Record<SmallCard['tone'], string> = {
  teal: Colors.teal,
  pink: Colors.orange,
  purple: Colors.purple,
  blue: Colors.blue,
  orange: Colors.orange,
  green: Colors.green,
}

const toneBg: Record<SmallCard['tone'], any> = {
  teal: { backgroundColor: 'rgba(57,193,182,0.14)' },
  pink: { backgroundColor: 'rgba(236,168,97,0.16)' },
  purple: { backgroundColor: 'rgba(91,33,182,0.12)' },
  blue: { backgroundColor: 'rgba(78,155,255,0.14)' },
  orange: { backgroundColor: 'rgba(236,168,97,0.16)' },
  green: { backgroundColor: 'rgba(76,195,138,0.14)' },
}

const toneButton: Record<SmallCard['tone'], string> = {
  teal: Colors.teal,
  pink: Colors.orange,
  purple: Colors.purple,
  blue: Colors.blue,
  orange: Colors.orange,
  green: Colors.green,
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

  stack: { marginTop: 12, gap: 12 },
  mobileCard: {
    backgroundColor: Colors.neutral100,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
  },
  mobileCardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  mobileIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  mobileCardTextCol: {
    flex: 1,
  },
  mobileCardTitle: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 18,
  },
  mobileCardBody: {
    marginTop: 6,
    color: Colors.textSecondary,
    fontSize: 12,
    lineHeight: 16,
  },

  actionCardMobile: {
    backgroundColor: Colors.neutral100,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
  },
  actionTopRow: { flexDirection: 'row', alignItems: 'flex-start' },
  actionIconWrap: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  actionTextCol: { flex: 1 },
  actionTitle: { color: Colors.textPrimary, fontSize: 14, fontWeight: '800' },
  actionBody: { marginTop: 4, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },
  actionBtn: { marginTop: 10, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 999, alignItems: 'center' },
  actionBtnText: { color: '#FFF', fontSize: 12, fontWeight: '800' },

  hScroll: { paddingTop: 12, paddingBottom: 4, paddingRight: 12 },
  busterCard: { width: 220, backgroundColor: Colors.neutral100, borderRadius: 16, borderWidth: 1, borderColor: Colors.border, padding: 12, marginRight: 12 },
  busterIconWrap: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  busterTitle: { marginTop: 10, color: Colors.textPrimary, fontSize: 13, fontWeight: '800' },
  busterBody: { marginTop: 6, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },
  tryNowBtn: { marginTop: 10, alignSelf: 'flex-start', paddingVertical: 9, paddingHorizontal: 12, borderRadius: 999 },
  tryNowText: { color: '#FFF', fontSize: 12, fontWeight: '800' },

  helpGrid: { marginTop: 12 },
  helpCard: { backgroundColor: Colors.neutral100, borderRadius: 16, borderWidth: 1, borderColor: Colors.border, padding: 14, marginBottom: 12 },
  helpTitle: { color: Colors.textPrimary, fontSize: 14, fontWeight: '800' },
  helpBody: { marginTop: 6, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },
  helpBtn: { marginTop: 10, backgroundColor: '#EF4444', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 999, alignSelf: 'flex-start' },
  helpBtnText: { color: '#FFF', fontSize: 12, fontWeight: '800' },

  moreRow: { marginTop: 12, flexDirection: 'row', flexWrap: 'wrap' },
  moreChip: { backgroundColor: Colors.purpleSoft, borderRadius: 999, paddingVertical: 10, paddingHorizontal: 12, borderWidth: 1, borderColor: 'rgba(76, 29, 149, 0.14)', marginRight: 10, marginBottom: 10 },
  moreChipText: { color: Colors.primaryLavenderDeep, fontSize: 12, fontWeight: '800' },
})
