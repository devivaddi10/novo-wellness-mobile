import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, StatusBar } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { Colors } from '../../../theme/colors'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'
import { useAppDispatch } from '../../../store/Store'
import { setEmpathyDifficulty } from '../../../store/slices/empathyRolePlaySlice'

type DifficultyDef = {
  id: 'easy' | 'medium' | 'hard'
  title: string
  subtitle: string
  color: string
}

const DIFFICULTIES: DifficultyDef[] = [
  { id: 'easy', title: 'Easy', subtitle: 'More time • gentle scenarios', color: '#22C55E' },
  { id: 'medium', title: 'Medium', subtitle: 'Balanced pace • mixed scenarios', color: '#F59E0B' },
  { id: 'hard', title: 'Hard', subtitle: 'Less time • tricky situations', color: '#EF4444' },
]

export default function EmpathyRolePlayLevelScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const dispatch = useAppDispatch()
  const [selectedDifficulty, setSelectedDifficulty] = React.useState<DifficultyDef['id']>('easy')

  const start = () => {
    dispatch(setEmpathyDifficulty(selectedDifficulty))
    navigation.navigate('EmpathyRolePlayGame')
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <LinearGradient colors={[Colors.navStart, Colors.navEnd]} style={styles.header}>
          <Text style={styles.headerTitle}>Empathy Role-play</Text>
          <Text style={styles.headerSubtitle}>Practice understanding others' perspectives.</Text>
        </LinearGradient>

        <View style={styles.card}>
          {DIFFICULTIES.map((d) => {
            const active = selectedDifficulty === d.id
            return (
              <TouchableOpacity
                key={d.id}
                style={[styles.option, active && styles.optionActive]}
                activeOpacity={0.85}
                onPress={() => setSelectedDifficulty(d.id)}
              >
                <View style={[styles.dot, { backgroundColor: d.color }]} />
                <View style={styles.optionTextWrap}>
                  <Text style={[styles.optionTitle, active && styles.optionTitleActive]}>{d.title}</Text>
                  <Text style={styles.optionDesc}>{d.subtitle}</Text>
                </View>
              </TouchableOpacity>
            )
          })}
        </View>

        <TouchableOpacity onPress={start} activeOpacity={0.9}>
          <LinearGradient colors={[Colors.navStart, Colors.navEnd]} style={styles.ctaBtn}>
            <Text style={styles.ctaText}>Start Empathy Role-play</Text>
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.footerText}>No right or wrong answers • just honest reflection</Text>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  container: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 16 },
  header: { padding: 16, borderRadius: 16, marginBottom: 16 },
  headerTitle: { color: '#fff', fontWeight: '800', fontSize: 18 },
  headerSubtitle: { marginTop: 4, color: 'rgba(255,255,255,0.82)', fontWeight: '700' },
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
  optionTitle: { fontSize: 16, fontWeight: '800', color: Colors.textPrimary },
  optionTitleActive: { color: Colors.navEnd },
  optionDesc: { color: Colors.textSecondary, marginTop: 2, fontWeight: '600' },
  ctaBtn: { paddingVertical: 14, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  ctaText: { color: '#fff', fontWeight: '800', fontSize: 16 },
  footerText: { marginTop: 10, textAlign: 'center', color: Colors.textSecondary, fontWeight: '700' },
})
