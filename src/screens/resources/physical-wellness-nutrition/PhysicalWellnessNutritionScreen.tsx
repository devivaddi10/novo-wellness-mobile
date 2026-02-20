import React from 'react'
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Linking } from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import Icon from 'react-native-vector-icons/Ionicons'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { Colors } from '../../../theme/colors'
import type { ResourcesStackParamList } from '../../../navigation/ResourcesStack'

type Tone = 'green' | 'blue' | 'orange' | 'purple'

type WhyCard = {
  title: string
  body: string
  icon: string
  tone: Tone
}

type Chip = {
  label: string
  tone: Tone
}

type TabKey = 'nutrition' | 'hydration' | 'exercise' | 'sleep'

type Tab = {
  key: TabKey
  label: string
}

// Screen navigation functions will be used instead of URLs

const toneBg: Record<Tone, any> = {
  green: { backgroundColor: 'rgba(76,195,138,0.14)', borderColor: 'rgba(76,195,138,0.22)' },
  blue: { backgroundColor: 'rgba(78,155,255,0.14)', borderColor: 'rgba(78,155,255,0.22)' },
  orange: { backgroundColor: Colors.orangeSoft, borderColor: 'rgba(236,168,97,0.25)' },
  purple: { backgroundColor: Colors.purpleSoft, borderColor: 'rgba(76, 29, 149, 0.14)' },
}

const toneText: Record<Tone, string> = {
  green: Colors.green,
  blue: Colors.blue,
  orange: Colors.orange,
  purple: Colors.primaryLavenderDeep,
}

export default function PhysicalWellnessNutritionScreen({ navigation }: NativeStackScreenProps<ResourcesStackParamList, 'PhysicalWellnessNutrition'>) {
  const insets = useSafeAreaInsets()
  const [activeTab, setActiveTab] = React.useState<TabKey>('nutrition')

  const tabs: Tab[] = [
    { key: 'nutrition', label: 'Nutrition' },
    { key: 'hydration', label: 'Hydration' },
    { key: 'exercise', label: 'Exercise' },
    { key: 'sleep', label: 'Sleep' },
  ]

  const why: WhyCard[] = [
    {
      title: 'Boost Mood',
      body: 'Exercise and good food make you happier and less stressed. Your body releases natural feel-good chemicals that help you tackle daily challenges with a positive mindset.',
      icon: 'happy-outline',
      tone: 'green',
    },
    {
      title: 'Increase Energy',
      body: 'Balanced meals and hydration keep you active throughout the day. No more afternoon crashes or feeling drained during important tasks.',
      icon: 'flash-outline',
      tone: 'blue',
    },
    {
      title: 'Improve Focus',
      body: 'A strong body sharpens your brain for better learning. When your body is healthy, your mind stays sharp and focused for studying and exams.',
      icon: 'sparkles-outline',
      tone: 'purple',
    },
    {
      title: 'Grow Strong',
      body: 'Nutrition and rest help your body develop properly. Build the foundation for lifelong health and confidence in your physical abilities.',
      icon: 'barbell-outline',
      tone: 'orange',
    },
  ]

  const plateChips: Chip[] = [
    { label: 'Fruits & Vegetables', tone: 'green' },
    { label: 'Whole Grains', tone: 'orange' },
    { label: 'Protein', tone: 'blue' },
  ]

  const hydrationTips = [
    'Start your day with a glass of water',
    'Keep a water bottle with you at all times',
    'Add lemon, cucumber, or mint for flavor',
    'Eat water-rich foods like watermelon',
  ]

  const snackIdeas = ['Mixed nuts', 'Fruit chaat', 'Roasted chana', 'Sprouts salad']

  const mealPlanningTips = [
    { title: 'Breakfast', body: 'Include protein and fiber. Try: Poha with veggies, sprouts, or eggs with toast.' },
    { title: 'Lunch', body: 'Balance your plate. Example: Roti, dal, sabzi, and curd.' },
    { title: 'Dinner', body: 'Lighter meal. Try: Khichdi, vegetable soup, or dal-rice.' },
  ]

  const hydrationSigns = [
    { sign: 'Headache', icon: 'sad-outline' },
    { sign: 'Dry Mouth', icon: 'water-outline' },
    { sign: 'Fatigue', icon: 'battery-dead-outline' },
    { sign: 'Dizziness', icon: 'sync-outline' },
  ]

  const urineGuide = [
    { label: 'Pale Yellow: Hydrated (Good!)', color: '#FEF9C3' },
    { label: 'Yellow: Drink some water', color: '#FDE047' },
    { label: 'Dark Yellow: Dehydrated (Drink Now!)', color: '#CA8A04' },
  ]

  const movementBenefits = [
    'Boosts focus and concentration',
    'Improves mood and reduces stress',
    'Increases energy levels naturally',
    'Helps you sleep better at night',
  ]

  const sleepNeeds = [
    { group: 'Teens (13–18)', hours: '8–10 hours' },
    { group: 'School-age (6–12)', hours: '9–12 hours' },
    { group: 'Adults', hours: '7–9 hours' },
  ]

  const navigateToFullGuide = () => {
    // Navigate to the main Resources screen
    navigation.navigate('ResourcesHome')
  }

  const navigateToExerciseGuide = () => {
    // Navigate to QuickExercise screen which is already in the ResourcesStack
    navigation.navigate('QuickExercise')
  }

  const navigateToSleepGuide = () => {
    // Navigate to SleepRelaxation screen which is already in the ResourcesStack
    navigation.navigate('SleepRelaxation')
  }

  const callNumber = (phoneNumber: string) => {
    Linking.openURL(`tel:${phoneNumber}`).catch(err => console.error('Error calling number:', err));
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      <LinearGradient colors={[Colors.primary, Colors.primary]} style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <View style={styles.headerTopRow}>
          <TouchableOpacity style={styles.backBtn} activeOpacity={0.85} onPress={() => navigation.goBack()}>
            <Icon name="chevron-back" size={20} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle} numberOfLines={1}>
            Physical Wellness & Nutrition
          </Text>
          <View style={styles.headerRightSpacer} />
        </View>
        <Text style={styles.headerSubtitle} numberOfLines={2}>
          Learn how to fuel your body with a balanced diet and healthy habits.
        </Text>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Why It Matters</Text>
          <View style={styles.grid2}>
            {why.map((c) => (
              <View key={c.title} style={[styles.whyCard, toneBg[c.tone]]}>
                <View style={styles.whyHeader}>
                  <Icon name={c.icon} size={18} color={toneText[c.tone]} />
                  <Text style={[styles.whyTitle, { color: toneText[c.tone] }]}>{c.title}</Text>
                </View>
                <Text style={[styles.whyBody, { color: toneText[c.tone] }]} numberOfLines={6}>
                  {c.body}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Balanced Living Made Simple</Text>
          <Text style={styles.sectionSubtitle}>Start with one or two healthy habits and practice them daily.</Text>

          <View style={styles.grid2}>
            <View style={styles.bigCard}>
              <View style={styles.bigCardHeader}>
                <Icon name="restaurant-outline" size={18} color={Colors.textPrimary} />
                <Text style={styles.bigCardTitle}>Balanced Indian Plate</Text>
              </View>

              <View style={styles.chipsRow}>
                {plateChips.map((c) => (
                  <View key={c.label} style={[styles.chip, { backgroundColor: toneBg[c.tone].backgroundColor, borderColor: toneBg[c.tone].borderColor }]}>
                    <Text style={[styles.chipText, { color: toneText[c.tone] }]}>{c.label}</Text>
                  </View>
                ))}
              </View>

              <Text style={styles.bigCardBody}>This balance gives your body all key nutrients.</Text>
            </View>

            <View style={styles.bigCard}>
              <View style={styles.bigCardHeader}>
                <Icon name="water-outline" size={18} color={Colors.textPrimary} />
                <Text style={styles.bigCardTitle}>Hydration</Text>
              </View>
              <View style={styles.bullets}>
                <View style={styles.bulletRow}>
                  <Text style={styles.bulletDot}>•</Text>
                  <Text style={styles.bulletText}>Drink 6–8 glasses of water a day</Text>
                </View>
                <View style={styles.bulletRow}>
                  <Text style={styles.bulletDot}>•</Text>
                  <Text style={styles.bulletText}>Hydration keeps your mind alert and body refreshed</Text>
                </View>
              </View>
            </View>

            <View style={[styles.bigCard, { width: '100%' }]}
            >
              <View style={styles.bigCardHeader}>
                <Icon name="fast-food-outline" size={18} color={Colors.textPrimary} />
                <Text style={styles.bigCardTitle}>Limit Junk Food</Text>
              </View>
              <View style={styles.bullets}>
                <View style={styles.bulletRow}>
                  <Text style={styles.bulletDot}>•</Text>
                  <Text style={styles.bulletText}>Cut back on chips, sugary drinks, and fried snacks</Text>
                </View>
                <View style={styles.bulletRow}>
                  <Text style={styles.bulletDot}>•</Text>
                  <Text style={styles.bulletText}>Your energy lasts longer when you eat real food</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Move, Rest & Recharge</Text>
          <View style={styles.tabsRow}>
            {tabs.map((t) => {
              const active = t.key === activeTab
              return (
                <TouchableOpacity
                  key={t.key}
                  activeOpacity={0.85}
                  onPress={() => setActiveTab(t.key)}
                  style={[styles.tabPill, active && styles.tabPillActive]}
                >
                  <Text style={[styles.tabText, active && styles.tabTextActive]}>{t.label}</Text>
                </TouchableOpacity>
              )
            })}
          </View>

          {activeTab === 'nutrition' && (
            <View style={styles.tabContent}>
              <View style={styles.infoPanel}>
                <Text style={styles.panelTitle}>Healthy Snack Ideas</Text>
                {snackIdeas.map((x) => (
                  <View key={x} style={styles.listRow}>
                    <Icon name="leaf" size={14} color={Colors.green} />
                    <Text style={styles.listText}>{x}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.infoPanel}>
                <Text style={styles.panelTitle}>Meal Planning Tips</Text>
                {mealPlanningTips.map((x) => (
                  <View key={x.title} style={styles.subPanel}>
                    <Text style={styles.subPanelTitle}>{x.title}</Text>
                    <Text style={styles.subPanelBody}>{x.body}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.infoPanel}>
                <Text style={styles.panelTitle}>Brain-Boosting Foods</Text>
                <View style={styles.foodGrid}>
                  <View style={styles.foodTile}>
                    <Text style={styles.foodEmoji}>🥜</Text>
                    <Text style={styles.foodName}>Walnuts</Text>
                    <Text style={styles.foodBenefit}>Brain health & memory</Text>
                  </View>
                  <View style={styles.foodTile}>
                    <Text style={styles.foodEmoji}>🍇</Text>
                    <Text style={styles.foodName}>Berries</Text>
                    <Text style={styles.foodBenefit}>Rich in antioxidants</Text>
                  </View>
                  <View style={styles.foodTile}>
                    <Text style={styles.foodEmoji}>🍫</Text>
                    <Text style={styles.foodName}>Dark Chocolate</Text>
                    <Text style={styles.foodBenefit}>Improves focus</Text>
                  </View>
                  <View style={styles.foodTile}>
                    <Text style={styles.foodEmoji}>💧</Text>
                    <Text style={styles.foodName}>Water</Text>
                    <Text style={styles.foodBenefit}>Essential for brain function</Text>
                  </View>
                </View>
              </View>
            </View>
          )}

          {activeTab === 'hydration' && (
            <View style={styles.tabContent}>
              <View style={styles.infoPanel}>
                <Text style={styles.panelTitle}>Signs of Dehydration</Text>
                <View style={styles.signGrid}>
                  {hydrationSigns.map((x) => (
                    <View key={x.sign} style={styles.signTile}>
                      <Icon name={x.icon} size={18} color={Colors.textPrimary} />
                      <Text style={styles.signText}>{x.sign}</Text>
                    </View>
                  ))}
                </View>

                <Text style={[styles.panelTitle, { marginTop: 12 }]}>Urine Color Guide</Text>
                {urineGuide.map((x) => (
                  <View key={x.label} style={styles.urineRow}>
                    <View style={[styles.urineDot, { backgroundColor: x.color }]} />
                    <Text style={styles.urineText}>{x.label}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.infoPanel}>
                <Text style={styles.panelTitle}>Hydration Tips</Text>
                {hydrationTips.map((x) => (
                  <View key={x} style={styles.listRow}>
                    <Icon name="checkmark-circle" size={14} color={Colors.teal} />
                    <Text style={styles.listText}>{x}</Text>
                  </View>
                ))}
                <View style={styles.quoteCard}>
                  <Text style={styles.quoteText}>"Sip water slowly to relax your body."</Text>
                </View>
              </View>
            </View>
          )}

          {activeTab === 'exercise' && (
            <View style={styles.tabContent}>
              <View style={styles.infoPanel}>
                <Text style={styles.panelTitle}>Benefits of Daily Movement</Text>
                {movementBenefits.map((x) => (
                  <View key={x} style={styles.listRow}>
                    <View style={styles.dot} />
                    <Text style={styles.listText}>{x}</Text>
                  </View>
                ))}
                <View style={styles.goalCard}>
                  <Text style={styles.goalTitle}>Recommended Goal</Text>
                  <Text style={styles.goalValue}>60 min</Text>
                  <Text style={styles.goalBody}>of physical activity every day</Text>
                </View>
              </View>
            </View>
          )}

          {activeTab === 'sleep' && (
            <View style={styles.tabContent}>
              <View style={styles.infoPanel}>
                <Text style={styles.panelTitle}>Sleep Needs by Age</Text>
                {sleepNeeds.map((x) => (
                  <View key={x.group} style={styles.sleepRow}>
                    <Text style={styles.sleepGroup}>{x.group}</Text>
                    <Text style={styles.sleepHours}>{x.hours}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Explore More</Text>
          <TouchableOpacity 
            style={[styles.openBtn, { justifyContent: 'center' }]} 
            activeOpacity={0.9} 
            onPress={navigateToFullGuide}
          >
            <Text style={styles.openBtnText}>Explore More Resources</Text>
          </TouchableOpacity>
        </View>

        {/* When to Ask for Help Section */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>When to Ask for Help</Text>
          <View style={styles.helpGrid}>
            <View style={styles.helpCard}>
              <Text style={styles.helpTitle}>Childline India</Text>
              <Text style={styles.helpBody}>24/7 helpline for children and teenagers</Text>
              <TouchableOpacity 
                style={[styles.helpBtn, { backgroundColor: Colors.primary }]} 
                onPress={() => callNumber('1098')}
                activeOpacity={0.9}
              >
                <Text style={styles.helpBtnText}>Call: 1098</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.helpCard}>
              <Text style={styles.helpTitle}>NIMHANS</Text>
              <Text style={styles.helpBody}>National Institute of Mental Health and Neurosciences</Text>
              <TouchableOpacity 
                style={[styles.helpBtn, { backgroundColor: Colors.blue }]} 
                onPress={() => callNumber('08046110007')}
                activeOpacity={0.9}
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
  // ... existing styles ...
  helpGrid: {
    marginTop: 12,
  },
  helpCard: {
    backgroundColor: Colors.neutral100,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 12,
  },
  helpTitle: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 4,
  },
  helpBody: {
    color: Colors.textSecondary,
    fontSize: 12,
    lineHeight: 16,
    marginBottom: 12,
  },
  helpBtn: {
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  helpBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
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
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: '800', flex: 1, marginHorizontal: 12 },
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

  grid2: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 12 },

  whyCard: { width: '48%', borderRadius: 14, padding: 12, borderWidth: 1, marginBottom: 12 },
  whyHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  whyTitle: { marginLeft: 8, fontSize: 13, fontWeight: '900', flex: 1 },
  whyBody: { fontSize: 11, lineHeight: 15, fontWeight: '700' },

  bigCard: {
    width: '48%',
    backgroundColor: Colors.neutral100,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
    marginBottom: 12,
  },
  bigCardHeader: { flexDirection: 'row', alignItems: 'center' },
  bigCardTitle: { marginLeft: 8, color: Colors.textPrimary, fontSize: 13, fontWeight: '900', flex: 1 },
  bigCardBody: { marginTop: 10, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },

  chipsRow: { marginTop: 10, flexDirection: 'row', flexWrap: 'wrap' },
  chip: { borderRadius: 999, borderWidth: 1, paddingVertical: 8, paddingHorizontal: 10, marginRight: 8, marginBottom: 8 },
  chipText: { fontSize: 11, fontWeight: '900' },

  bullets: { marginTop: 10 },
  bulletRow: { flexDirection: 'row', marginBottom: 6 },
  bulletDot: { width: 16, color: Colors.textSecondary, fontSize: 14, lineHeight: 18 },
  bulletText: { flex: 1, color: Colors.textSecondary, fontSize: 12, lineHeight: 18 },

  tabsRow: { marginTop: 12, flexDirection: 'row', flexWrap: 'wrap' },
  tabPill: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: Colors.neutral100,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 8,
    marginBottom: 8,
  },
  tabPillActive: { backgroundColor: Colors.primaryLavenderDeep, borderColor: Colors.primaryLavenderDeep },
  tabText: { color: Colors.textSecondary, fontSize: 12, fontWeight: '800' },
  tabTextActive: { color: '#FFF' },

  tabContent: { marginTop: 10 },

  infoPanel: {
    backgroundColor: Colors.neutral100,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
    marginBottom: 12,
  },
  panelTitle: { color: Colors.textPrimary, fontSize: 13, fontWeight: '900' },

  listRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 10 },
  listText: { flex: 1, marginLeft: 10, color: Colors.textSecondary, fontSize: 12, lineHeight: 18 },

  subPanel: { marginTop: 10, backgroundColor: Colors.card, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, padding: 12 },
  subPanelTitle: { color: Colors.textPrimary, fontSize: 12, fontWeight: '900' },
  subPanelBody: { marginTop: 6, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },

  foodGrid: { marginTop: 10, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  foodTile: {
    width: '48%',
    backgroundColor: Colors.purpleSoft,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(76, 29, 149, 0.14)',
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  foodEmoji: { fontSize: 22, marginBottom: 6 },
  foodName: { color: Colors.textPrimary, fontSize: 12, fontWeight: '900' },
  foodBenefit: { marginTop: 4, color: Colors.textSecondary, fontSize: 11, textAlign: 'center' },

  signGrid: { marginTop: 10, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  signTile: {
    width: '48%',
    backgroundColor: Colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  signText: { marginLeft: 10, color: Colors.textSecondary, fontSize: 12, fontWeight: '800' },

  urineRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  urineDot: { width: 14, height: 14, borderRadius: 7, borderWidth: 1, borderColor: 'rgba(0,0,0,0.10)' },
  urineText: { marginLeft: 10, color: Colors.textSecondary, fontSize: 12 },

  quoteCard: {
    marginTop: 12,
    backgroundColor: 'rgba(78,155,255,0.12)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(78,155,255,0.18)',
    padding: 12,
  },
  quoteText: { color: Colors.textSecondary, fontSize: 12, fontStyle: 'italic', textAlign: 'center' },

  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.green, marginTop: 7 },

  goalCard: {
    marginTop: 12,
    backgroundColor: Colors.orangeSoft,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(236,168,97,0.25)',
    padding: 12,
    alignItems: 'center',
  },
  goalTitle: { color: Colors.orange, fontSize: 12, fontWeight: '900' },
  goalValue: { marginTop: 6, color: Colors.orange, fontSize: 30, fontWeight: '900' },
  goalBody: { marginTop: 4, color: Colors.textSecondary, fontSize: 12, lineHeight: 16, textAlign: 'center' },

  sleepRow: { marginTop: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: Colors.card, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, paddingVertical: 10, paddingHorizontal: 12 },
  sleepGroup: { color: Colors.textPrimary, fontSize: 12, fontWeight: '900' },
  sleepHours: { color: Colors.textSecondary, fontSize: 12, fontWeight: '800' },

  openBtn: { marginTop: 12, alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.primaryLavenderDeep, paddingHorizontal: 12, paddingVertical: 10, borderRadius: 999 },
  openBtnText: { color: '#FFF', fontSize: 12, fontWeight: '900', marginRight: 8 },
})
