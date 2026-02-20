import React, { useMemo, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, StatusBar } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { Colors } from '../../../theme/colors'
import { useAppDispatch, useAppSelector } from '../../../store/Store'
import { selectSpatialPuzzle, SPATIAL_LEVELS, startSpatialLevel } from '../../../store/slices/spatialPuzzleSlice'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function SpatialPuzzleLevelScreen() {
  const dispatch = useAppDispatch()
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const st = useAppSelector(selectSpatialPuzzle)

  const [selectedLevelId, setSelectedLevelId] = useState<number>(1)

  const levels = useMemo(() => {
    return SPATIAL_LEVELS.map((lvl) => {
      const progress = st.levelProgress[lvl.id]
      const locked = lvl.id > 1 && !st.levelProgress[lvl.id - 1]?.completed
      return {
        id: lvl.id,
        title: lvl.name,
        desc: `${lvl.gridSize}×${lvl.gridSize} • ${lvl.skillTag}`,
        color: locked ? '#9CA3AF' : lvl.id <= 2 ? '#22C55E' : lvl.id <= 4 ? '#F59E0B' : '#EF4444',
        locked,
        stars: progress?.stars ?? 0,
        bestTimeSec: progress?.bestTimeSec ?? null,
      }
    })
  }, [st.levelProgress])

  const start = () => {
    dispatch(startSpatialLevel({ levelId: selectedLevelId }))
    navigation.navigate('SpatialPuzzleGame', { levelId: selectedLevelId })
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <LinearGradient colors={[Colors.navStart, Colors.navEnd]} style={styles.header}>
          <Text style={styles.headerTitle}>Choose Your Challenge Level</Text>
        </LinearGradient>

        <View style={styles.xpRow}>
          <Text style={styles.xpText}>XP: {st.xp}</Text>
        </View>

        <View style={styles.card}>
          {levels.map((lvl) => {
            const active = selectedLevelId === lvl.id
            return (
              <TouchableOpacity
                key={lvl.id}
                style={[styles.option, active && styles.optionActive, lvl.locked && styles.optionLocked]}
                onPress={() => {
                  if (!lvl.locked) setSelectedLevelId(lvl.id)
                }}
                activeOpacity={0.8}
              >
                <View style={[styles.dot, { backgroundColor: lvl.color }]} />
                <View style={styles.optionTextWrap}>
                  <Text style={[styles.optionTitle, active && styles.optionTitleActive]}>{lvl.title}</Text>
                  <Text style={styles.optionDesc}>{lvl.desc}</Text>
                  {lvl.bestTimeSec != null ? <Text style={styles.optionMeta}>Best: {lvl.bestTimeSec}s</Text> : null}
                </View>
                <View style={styles.starsWrap}>
                  <Text style={styles.starsText}>{'★'.repeat(lvl.stars)}{'☆'.repeat(Math.max(0, 3 - lvl.stars))}</Text>
                </View>
              </TouchableOpacity>
            )
          })}
        </View>

        <TouchableOpacity
          onPress={start}
          activeOpacity={0.9}
          disabled={levels.find((l) => l.id === selectedLevelId)?.locked}
        >
          <LinearGradient colors={[Colors.navStart, Colors.navEnd]} style={styles.ctaBtn}>
            <Text style={styles.ctaText}>Start Spatial Explorer!</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  container: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 16 },
  header: { padding: 16, borderRadius: 16, marginBottom: 16 },
  headerTitle: { color: '#fff', fontWeight: '800', fontSize: 18 },
  xpRow: { marginBottom: 10 },
  xpText: { color: Colors.textSecondary, fontWeight: '700' },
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
  optionLocked: { opacity: 0.55 },
  dot: { width: 14, height: 14, borderRadius: 7, marginRight: 12 },
  optionTextWrap: { flex: 1 },
  optionTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary },
  optionTitleActive: { color: Colors.navEnd },
  optionDesc: { color: Colors.textSecondary, marginTop: 2 },
  optionMeta: { color: Colors.textSecondary, marginTop: 4, fontWeight: '600', fontSize: 12 },
  starsWrap: { paddingLeft: 8 },
  starsText: { color: '#F59E0B', fontWeight: '800' },
  ctaBtn: { paddingVertical: 14, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: '#fff', fontWeight: '700' },
})
