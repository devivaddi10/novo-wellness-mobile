import React, { useMemo, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, StatusBar } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { Colors } from '../../../theme/colors'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

type DiffOption = {
  id: 'easy' | 'medium' | 'expert'
  title: string
  desc: string
  color: string
}

const OPTIONS: DiffOption[] = [
  { id: 'easy', title: 'Easy', desc: 'Simple plans • clear goals', color: '#22C55E' },
  { id: 'medium', title: 'Medium', desc: 'Moderate complexity • strategic thinking', color: '#F59E0B' },
  { id: 'expert', title: 'Expert', desc: 'Complex scenarios • advanced planning', color: '#EF4444' },
]

export default function StrategyPlannerLevelScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const [selected, setSelected] = useState<'easy' | 'medium' | 'expert'>('easy')

  const currentOption = useMemo(() => OPTIONS.find((o) => o.id === selected) ?? OPTIONS[0], [selected])

  const start = () => {
    navigation.navigate('StrategyPlannerGame', { difficulty: selected })
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <LinearGradient colors={[Colors.navStart, Colors.navEnd]} style={styles.header}>
          <Text style={styles.headerTitle}>Choose Difficulty</Text>
        </LinearGradient>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Difficulty</Text>
          {OPTIONS.map((opt) => {
            const active = selected === opt.id
            return (
              <TouchableOpacity
                key={opt.id}
                style={[styles.option, active && styles.optionActive]}
                onPress={() => setSelected(opt.id)}
                activeOpacity={0.85}
              >
                <View style={[styles.dot, { backgroundColor: opt.color }]} />
                <View style={styles.optionTextWrap}>
                  <Text style={[styles.optionTitle, active && styles.optionTitleActive]}>{opt.title}</Text>
                  <Text style={styles.optionDesc}>{opt.desc}</Text>
                </View>
              </TouchableOpacity>
            )
          })}
        </View>

        <TouchableOpacity onPress={start} activeOpacity={0.9}>
          <LinearGradient colors={[Colors.navStart, Colors.navEnd]} style={styles.ctaBtn}>
            <Text style={styles.ctaText}>Start Strategy Planner</Text>
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.footerText}>{`Selected: ${currentOption.title.toUpperCase()}`}</Text>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  container: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 16 },
  header: { padding: 16, borderRadius: 16, marginBottom: 16 },
  headerTitle: { color: '#fff', fontWeight: '800', fontSize: 18 },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    paddingVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    marginBottom: 16,
  },
  sectionTitle: { marginTop: 10, marginBottom: 6, marginHorizontal: 12, fontWeight: '800', color: Colors.textPrimary },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 14,
    marginHorizontal: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#fff',
    marginTop: 8,
  },
  optionActive: { borderColor: Colors.navEnd, backgroundColor: 'rgba(86, 204, 242, 0.10)' },
  dot: { width: 14, height: 14, borderRadius: 7, marginRight: 12 },
  optionTextWrap: { flex: 1 },
  optionTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary },
  optionTitleActive: { color: Colors.navEnd },
  optionDesc: { color: Colors.textSecondary, marginTop: 2 },
  ctaBtn: { paddingVertical: 14, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: '#fff', fontWeight: '800', fontSize: 16 },
  footerText: { marginTop: 10, textAlign: 'center', color: Colors.textSecondary, fontWeight: '700' },
})
