import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, Animated, ScrollView } from 'react-native'
import { Colors } from '../../../theme/colors'
import { useNavigation, useRoute } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { RouteProp } from '@react-navigation/native'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

type BreathingPattern = {
  inhale: number
  hold?: number
  exhale: number
  name: string
}

type LevelConfig = {
  id: number
  name: string
  pattern: BreathingPattern
  cycles: number
}

const LEVELS: LevelConfig[] = [
  { id: 1, name: 'Calm Start', pattern: { inhale: 4, exhale: 4, name: '4-4 Simple' }, cycles: 5 },
  { id: 2, name: 'Deep Focus', pattern: { inhale: 4, hold: 4, exhale: 4, name: '4-4-4 Box' }, cycles: 6 },
  { id: 3, name: 'Sleep Prep', pattern: { inhale: 4, hold: 7, exhale: 8, name: '4-7-8 Deep' }, cycles: 7 },
  { id: 4, name: 'Memory Challenge', pattern: { inhale: 5, hold: 5, exhale: 5, name: '5-5-5' }, cycles: 8 },
  { id: 5, name: 'Calm Master', pattern: { inhale: 6, hold: 6, exhale: 6, name: '6-6-6 Master' }, cycles: 10 },
]

type Phase = 'inhale' | 'hold' | 'exhale'

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}

export default function CalmBubbleGameScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const route = useRoute<RouteProp<TasksStackParamList, 'CalmBubbleGame'>>()

  const level = useMemo(() => {
    return LEVELS.find((l) => l.id === route.params.levelId) || LEVELS[0]
  }, [route.params.levelId])

  const [gameState, setGameState] = useState<'countdown' | 'playing' | 'paused'>('countdown')
  const [countdown, setCountdown] = useState(3)
  const [phase, setPhase] = useState<Phase>('inhale')
  const [phaseProgress, setPhaseProgress] = useState(0)
  const [cycleIndex, setCycleIndex] = useState(0)
  const [totalTimeSec, setTotalTimeSec] = useState(0)
  const [calmMeter, setCalmMeter] = useState(0)

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const bubbleScale = useRef(new Animated.Value(1)).current

  const phaseDurationSec = useCallback(
    (p: Phase) => {
      if (p === 'inhale') return level.pattern.inhale
      if (p === 'hold') return level.pattern.hold || 0
      return level.pattern.exhale
    },
    [level.pattern],
  )

  const endSession = useCallback((cyclesCompletedOverride?: number) => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }

    const cyclesCompleted = clamp(cyclesCompletedOverride ?? cycleIndex, 0, level.cycles)

    const summary = {
      levelId: level.id,
      levelName: level.name,
      cyclesCompleted,
      totalCycles: level.cycles,
      totalTimeSec: Math.max(0, Math.floor(totalTimeSec)),
      calmMeter: Math.round(clamp(calmMeter, 0, 100)),
      patternLabel: level.pattern.name,
    }

    navigation.replace('CalmBubbleResult', { summary })
  }, [calmMeter, cycleIndex, level, navigation, totalTimeSec])

  const stepPhase = useCallback(() => {
    const hasHold = typeof level.pattern.hold === 'number' && level.pattern.hold > 0

    if (phase === 'inhale') {
      if (hasHold) {
        setPhase('hold')
        return
      }
      setPhase('exhale')
      return
    }

    if (phase === 'hold') {
      setPhase('exhale')
      return
    }

    const nextCycle = cycleIndex + 1
    setCycleIndex(nextCycle)
    setPhase('inhale')

    const inc = 100 / level.cycles
    setCalmMeter((m) => clamp(m + inc, 0, 100))

    if (nextCycle >= level.cycles) {
      endSession(nextCycle)
    }
  }, [cycleIndex, endSession, level.cycles, level.pattern.hold, phase])

  useEffect(() => {
    setGameState('countdown')
    setCountdown(3)
    setPhase('inhale')
    setPhaseProgress(0)
    setCycleIndex(0)
    setTotalTimeSec(0)
    setCalmMeter(0)
  }, [route.params.levelId])

  useEffect(() => {
    if (gameState !== 'countdown') return
    if (countdown > 0) {
      const t = setTimeout(() => setCountdown((c) => c - 1), 1000)
      return () => clearTimeout(t)
    }
    setGameState('playing')
  }, [countdown, gameState])

  useEffect(() => {
    if (gameState !== 'playing') return

    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }

    const duration = phaseDurationSec(phase)
    if (duration <= 0) {
      stepPhase()
      return
    }

    const intervalMs = 60
    intervalRef.current = setInterval(() => {
      setPhaseProgress((p) => {
        const next = p + (intervalMs / (duration * 1000)) * 100
        if (next >= 100) {
          setTimeout(() => {
            setPhaseProgress(0)
            stepPhase()
          }, 0)
          return 100
        }
        return next
      })

      setTotalTimeSec((t) => t + intervalMs / 1000)
    }, intervalMs)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [gameState, phase, phaseDurationSec, stepPhase])

  useEffect(() => {
    const toValue = phase === 'inhale' ? 1.08 : phase === 'exhale' ? 0.92 : 1
    Animated.timing(bubbleScale, {
      toValue,
      duration: 350,
      useNativeDriver: true,
    }).start()
  }, [bubbleScale, phase])

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const phaseLabel = phase === 'inhale' ? 'Inhale' : phase === 'hold' ? 'Hold' : 'Exhale'
  const phaseHint =
    phase === 'inhale' ? `Breathe in for ${phaseDurationSec('inhale')}s` :
      phase === 'hold' ? `Hold for ${phaseDurationSec('hold')}s` :
        `Breathe out for ${phaseDurationSec('exhale')}s`

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>Bubble Breathing</Text>
              <Text style={styles.subtitle}>{level.name} • {level.pattern.name}</Text>
            </View>
            <TouchableOpacity style={styles.exitBtn} activeOpacity={0.85} onPress={() => navigation.navigate('CognitiveTasksHome')}>
              <Text style={styles.exitText}>Exit</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoPill}><Text style={styles.infoText}>Cycle {Math.min(level.cycles, cycleIndex + 1)}/{level.cycles}</Text></View>
            <View style={styles.infoPill}><Text style={styles.infoText}>Calm {Math.round(calmMeter)}%</Text></View>
            <View style={styles.infoPill}><Text style={styles.infoText}>Phase {phaseLabel}</Text></View>
          </View>

          {gameState === 'countdown' ? (
            <View style={styles.countdownWrap}>
              <Text style={styles.countdownText}>{countdown > 0 ? countdown : '🫧'}</Text>
              <Text style={styles.hint}>Get ready…</Text>
            </View>
          ) : (
            <>
              <Text style={styles.phaseHint}>{phaseHint}</Text>

              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${Math.min(100, Math.max(0, Math.round(phaseProgress)))}%` }]} />
              </View>

              <Animated.View style={[styles.bubble, { transform: [{ scale: bubbleScale }] }]}>
                <Text style={styles.bubbleText}>{phaseLabel}</Text>
              </Animated.View>

              <View style={styles.actionsRow}>
                {gameState === 'paused' ? (
                  <TouchableOpacity
                    style={styles.primaryBtn}
                    activeOpacity={0.9}
                    onPress={() => setGameState('playing')}
                  >
                    <Text style={styles.primaryText}>Resume</Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    style={styles.primaryBtn}
                    activeOpacity={0.9}
                    onPress={() => {
                      if (intervalRef.current) {
                        clearInterval(intervalRef.current)
                        intervalRef.current = null
                      }
                      setGameState('paused')
                    }}
                  >
                    <Text style={styles.primaryText}>Pause</Text>
                  </TouchableOpacity>
                )}

                <TouchableOpacity
                  style={styles.secondaryBtn}
                  activeOpacity={0.9}
                  onPress={() => endSession(cycleIndex)}
                >
                  <Text style={styles.secondaryText}>Finish</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  container: { flex: 1, padding: 16, justifyContent: 'flex-start' },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    alignItems: 'center',
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginBottom: 10 },
  title: { fontSize: 18, fontWeight: '900', color: Colors.textPrimary },
  subtitle: { marginTop: 2, color: Colors.textSecondary, fontWeight: '700' },
  exitBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10, backgroundColor: Colors.background },
  exitText: { color: Colors.textPrimary, fontWeight: '700' },
  infoRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, width: '100%', marginBottom: 12, justifyContent: 'center' },
  infoPill: { backgroundColor: 'rgba(86, 204, 242, 0.10)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
  infoText: { color: Colors.navEnd, fontWeight: '800' },
  countdownWrap: { alignItems: 'center', paddingVertical: 22 },
  countdownText: { fontSize: 64, fontWeight: '900', color: Colors.navEnd },
  hint: { marginTop: 10, color: Colors.textSecondary, fontWeight: '700' },
  phaseHint: { color: Colors.textPrimary, fontWeight: '800', marginBottom: 10, textAlign: 'center' },
  progressTrack: { width: '100%', height: 10, borderRadius: 999, backgroundColor: Colors.neutral200, overflow: 'hidden', marginBottom: 16 },
  progressFill: { height: 10, backgroundColor: Colors.navEnd },
  bubble: {
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(86, 204, 242, 0.12)',
    borderWidth: 2,
    borderColor: Colors.navEnd,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  bubbleText: { fontSize: 22, fontWeight: '900', color: Colors.navEnd },
  actionsRow: { flexDirection: 'row', gap: 10, width: '100%' },
  primaryBtn: { flex: 1, backgroundColor: Colors.navEnd, paddingVertical: 14, borderRadius: 14, alignItems: 'center' },
  primaryText: { color: '#fff', fontWeight: '900' },
  secondaryBtn: { flex: 1, backgroundColor: Colors.background, paddingVertical: 14, borderRadius: 14, alignItems: 'center' },
  secondaryText: { color: Colors.textPrimary, fontWeight: '900' },
})
