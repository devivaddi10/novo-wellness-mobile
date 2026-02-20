import React, { useMemo, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, StatusBar } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { Colors } from '../../../theme/colors'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

type LevelDef = {
  id: number
  name: string
  difficulty: 'easy' | 'medium' | 'hard'
  desc: string
}

const LEVELS: LevelDef[] = [
  { id: 1, name: 'First Steps', difficulty: 'easy', desc: 'Simple layout • learn the basics' },
  { id: 2, name: 'Bridge Logic', difficulty: 'easy', desc: 'Introduce switches and bridges' },
  { id: 3, name: 'Fragile Ground', difficulty: 'medium', desc: 'Watch your step on fragile tiles' },
  { id: 4, name: 'Complex Path', difficulty: 'medium', desc: 'Multiple switches • careful planning' },
  { id: 5, name: 'Master Challenge', difficulty: 'hard', desc: 'Ultimate test • expert puzzle' },
]

export default function BloxorzLevelScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const [selectedLevelId, setSelectedLevelId] = useState<number>(1)

  const selected = useMemo(() => LEVELS.find((l) => l.id === selectedLevelId) ?? LEVELS[0], [selectedLevelId])

  const start = () => {
    navigation.navigate('BloxorzGame', { levelId: selectedLevelId })
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <LinearGradient colors={[Colors.navStart, Colors.navEnd]} style={styles.header}>
          <Text style={styles.headerTitle}>Choose Your Challenge Level</Text>
        </LinearGradient>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Level</Text>
          {LEVELS.map((lvl) => {
            const active = selectedLevelId === lvl.id
            const color = lvl.difficulty === 'easy' ? '#22C55E' : lvl.difficulty === 'medium' ? '#F59E0B' : '#EF4444'
            return (
              <TouchableOpacity
                key={lvl.id}
                style={[styles.option, active && styles.optionActive]}
                onPress={() => setSelectedLevelId(lvl.id)}
                activeOpacity={0.85}
              >
                <View style={[styles.dot, { backgroundColor: color }]} />
                <View style={styles.optionTextWrap}>
                  <Text style={[styles.optionTitle, active && styles.optionTitleActive]}>{`Level ${lvl.id} · ${lvl.name}`}</Text>
                  <Text style={styles.optionDesc}>{lvl.desc}</Text>
                </View>
              </TouchableOpacity>
            )
          })}
        </View>

        <TouchableOpacity onPress={start} activeOpacity={0.9}>
          <LinearGradient colors={[Colors.navStart, Colors.navEnd]} style={styles.ctaBtn}>
            <Text style={styles.ctaText}>Start Bloxorz</Text>
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.footerText}>{`Selected: Level ${selected.id} (${selected.difficulty.toUpperCase()})`}</Text>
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
