import React, { useEffect, useMemo } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, ScrollView } from 'react-native'
import { Colors } from '../../../theme/colors'
import { useNavigation, useRoute } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'
import { useAppDispatch, useAppSelector } from '../../../store/Store'
import { nextPuzzle, resetPuzzle, selectStrategyPlanner, selectTower, startStrategyPlanner, tickStrategyPlanner } from '../../../store/slices/strategyPlannerSlice'

export default function StrategyPlannerGameScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const route = useRoute<any>()
  const dispatch = useAppDispatch()
  const st = useAppSelector(selectStrategyPlanner)

  const difficulty = route.params?.difficulty ?? st.difficulty

  useEffect(() => {
    if (st.status === 'idle') {
      dispatch(startStrategyPlanner({ difficulty }))
    }
  }, [difficulty, dispatch, st.status])

  useEffect(() => {
    if (st.status !== 'in_progress') return
    const t = setInterval(() => dispatch(tickStrategyPlanner()), 1000)
    return () => clearInterval(t)
  }, [dispatch, st.status])

  useEffect(() => {
    if (st.status === 'completed' && st.lastSummary) {
      navigation.replace('StrategyPlannerResult', { summary: st.lastSummary })
    }
  }, [navigation, st.lastSummary, st.status])

  const totalPuzzles = useMemo(() => {
    return route.params?.difficulty ? 3 : 3
  }, [route.params?.difficulty])

  const selectedTowerId = st.selectedTowerId
  const maxDisk = useMemo(() => {
    const all = st.towers.flatMap((t) => t.disks)
    return all.length ? Math.max(...all) : 1
  }, [st.towers])

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Tower of Hanoi</Text>
            <View style={styles.badge}><Text style={styles.badgeText}>{difficulty}</Text></View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statPill}><Text style={styles.statText}>Puzzle {st.puzzleIndex + 1}/{totalPuzzles}</Text></View>
            <View style={styles.statPill}><Text style={styles.statText}>Score {st.totalScore}</Text></View>
            <View style={styles.statPill}><Text style={styles.statText}>Moves {st.moves}</Text></View>
            <View style={styles.statPill}><Text style={styles.statText}>Time {formatTime(st.timeLeftSec)}</Text></View>
          </View>

          <Text style={styles.instruction}>Move all disks to the rightmost tower. One disk at a time. Never place a larger disk on a smaller one.</Text>

          <View style={styles.towersRow}>
            {st.towers.map((tower) => {
              const active = selectedTowerId === tower.id
              return (
                <TouchableOpacity
                  key={tower.id}
                  activeOpacity={0.9}
                  style={[styles.towerBox, active && styles.towerBoxActive]}
                  onPress={() => dispatch(selectTower(tower.id))}
                >
                  <View style={styles.towerPole} />
                  <View style={styles.disksWrap}>
                    {tower.disks
                      .slice()
                      .reverse()
                      .map((disk, idx) => {
                        const widthPct = 0.35 + (disk / maxDisk) * 0.6
                        const colors = ['#F87171', '#FB923C', '#FBBF24', '#34D399', '#60A5FA', '#818CF8', '#A78BFA']
                        const c = colors[(maxDisk - disk) % colors.length]
                        return (
                          <View
                            key={`${tower.id}-${disk}-${idx}`}
                            style={[
                              styles.disk,
                              {
                                backgroundColor: c,
                                width: `${Math.round(widthPct * 100)}%`,
                              },
                            ]}
                          />
                        )
                      })}
                  </View>
                  <Text style={styles.towerLabel}>Tower {tower.id}</Text>
                </TouchableOpacity>
              )
            })}
          </View>

          {st.puzzleComplete ? (
            <View style={styles.completeBox}>
              <Text style={styles.completeTitle}>Puzzle Solved!</Text>
              <TouchableOpacity style={styles.primaryBtn} activeOpacity={0.9} onPress={() => dispatch(nextPuzzle())}>
                <Text style={styles.primaryBtnText}>{st.puzzleIndex < 2 ? 'Next Puzzle' : 'Complete Challenge'}</Text>
              </TouchableOpacity>
            </View>
          ) : null}

          <View style={styles.controlsRow}>
            <TouchableOpacity
              style={styles.controlBtn}
              activeOpacity={0.9}
              onPress={() => navigation.navigate('StrategyPlannerLevel')}
            >
              <Text style={styles.controlBtnText}>Back</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.controlBtn} activeOpacity={0.9} onPress={() => dispatch(resetPuzzle())}>
              <Text style={styles.controlBtnText}>Reset</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.controlBtn, styles.controlBtnDanger]}
              activeOpacity={0.9}
              onPress={() => {
                navigation.navigate('StrategyPlannerResult', {
                  summary: {
                    difficulty,
                    totalPuzzles: 3,
                    puzzlesSolved: st.puzzlesSolved,
                    totalScore: st.totalScore,
                    totalMoves: st.totalMoves + st.moves,
                    totalTimeSec: st.totalTimeSec,
                  },
                })
              }}
            >
              <Text style={styles.controlBtnText}>End</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  container: { padding: 16 },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  title: { fontSize: 18, fontWeight: '900', color: Colors.textPrimary },
  badge: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999, backgroundColor: Colors.neutral200 },
  badgeText: { color: Colors.textPrimary, fontWeight: '800', textTransform: 'capitalize' },
  statsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
  statPill: { backgroundColor: 'rgba(86, 204, 242, 0.10)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
  statText: { color: Colors.navEnd, fontWeight: '800' },
  instruction: { color: Colors.textSecondary, fontWeight: '600', marginBottom: 12 },
  towersRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  towerBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 10,
    alignItems: 'center',
  },
  towerBoxActive: { borderColor: Colors.navEnd, backgroundColor: 'rgba(86, 204, 242, 0.10)' },
  towerPole: { width: 6, height: 120, backgroundColor: '#9CA3AF', borderRadius: 6, marginBottom: 10 },
  disksWrap: { width: '100%', height: 140, justifyContent: 'flex-end', alignItems: 'center', gap: 4 },
  disk: { height: 14, borderRadius: 8, borderWidth: 1, borderColor: '#374151' },
  towerLabel: { marginTop: 10, color: Colors.textSecondary, fontWeight: '800' },
  completeBox: { marginTop: 14, padding: 12, borderRadius: 14, backgroundColor: '#ECFDF5', borderWidth: 1, borderColor: '#34D399' },
  completeTitle: { color: '#065F46', fontWeight: '900', marginBottom: 10, textAlign: 'center' },
  primaryBtn: { backgroundColor: Colors.navEnd, borderRadius: 999, paddingVertical: 12, alignItems: 'center' },
  primaryBtnText: { color: '#fff', fontWeight: '900' },
  controlsRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
  controlBtn: { flex: 1, borderRadius: 12, paddingVertical: 12, alignItems: 'center', backgroundColor: Colors.neutral200 },
  controlBtnDanger: { backgroundColor: '#FEE2E2' },
  controlBtnText: { color: Colors.textPrimary, fontWeight: '900' },
})
