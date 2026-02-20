import React, { useMemo } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, ScrollView } from 'react-native'
import { Colors } from '../../../theme/colors'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'
import { useAppDispatch, useAppSelector } from '../../../store/Store'
import { exitLightning, selectLightningReflex, startLightning } from '../../../store/slices/lightningReflexSlice'

function formatMs(ms: number) {
  if (!Number.isFinite(ms) || ms <= 0) return '—'
  return `${Math.round(ms)} ms`
}

export default function LightningResultScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const dispatch = useAppDispatch()
  const st = useAppSelector(selectLightningReflex)

  const avgMs = useMemo(() => {
    if (st.reactionTimesMs.length === 0) return 0
    return st.reactionTimesMs.reduce((a, b) => a + b, 0) / st.reactionTimesMs.length
  }, [st.reactionTimesMs])

  const bestMs = useMemo(() => {
    if (st.reactionTimesMs.length === 0) return 0
    return Math.min(...st.reactionTimesMs)
  }, [st.reactionTimesMs])

  const points = st.totalScore

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Lightning Reflexes</Text>
            <View style={styles.keepBadge}>
              <Text style={styles.keepBadgeText}>Keep Practicing</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Average</Text>
              <Text style={styles.statValue}>{formatMs(avgMs)}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Best</Text>
              <Text style={styles.statValue}>{formatMs(bestMs)}</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>False Starts</Text>
              <Text style={styles.statValue}>{st.falseStarts}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Points</Text>
              <Text style={styles.statValue}>{points}</Text>
            </View>
          </View>

          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.primaryButton}
              activeOpacity={0.85}
              onPress={() => {
                const diff = st.difficulty
                dispatch(exitLightning())
                dispatch(startLightning(diff))
                navigation.replace('LightningGame')
              }}
            >
              <Text style={styles.primaryButtonIcon}>⟲</Text>
              <Text style={styles.primaryButtonText}>Play Again</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.secondaryButton}
            activeOpacity={0.85}
            onPress={() => {
              dispatch(exitLightning())
              navigation.navigate('CognitiveTasksHome')
            }}
          >
            <Text style={styles.secondaryButtonText}>Choose Another Game</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  content: { padding: 16 },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  title: { flex: 1, fontSize: 18, fontWeight: '800', color: Colors.textPrimary, marginRight: 8 },
  keepBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: '#FEF3C7' },
  keepBadgeText: { fontSize: 12, fontWeight: '600', color: '#92400E' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  statBox: { flex: 1, backgroundColor: Colors.neutral200, borderRadius: 12, padding: 12, marginHorizontal: 4 },
  statLabel: { fontSize: 12, color: Colors.textSecondary, marginBottom: 4 },
  statValue: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary },
  actionsRow: { marginTop: 20, marginBottom: 8 },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 999,
    backgroundColor: Colors.navEnd,
  },
  primaryButtonIcon: { fontSize: 16, color: '#fff', marginRight: 8 },
  primaryButtonText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  secondaryButton: { marginTop: 8, alignItems: 'center', paddingVertical: 12 },
  secondaryButtonText: { color: Colors.textSecondary, fontSize: 14, fontWeight: '600' },
})
