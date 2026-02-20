import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, StatusBar, TouchableOpacity, Pressable, LayoutChangeEvent } from 'react-native'
import { Colors } from '../../../theme/colors'
import { useNavigation, useRoute } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'
import { useAppDispatch, useAppSelector } from '../../../store/Store'
import {
  addDistraction,
  exitFocusMarathon,
  FOCUS_MARATHON_DISTRACTIONS,
  getFocusMarathonConfig,
  hitTarget,
  missTarget,
  pauseFocusMarathon,
  resumeFocusMarathon,
  selectFocusMarathon,
  startFocusMarathon,
  tick,
  type Difficulty,
} from '../../../store/slices/focusMarathonSlice'

export default function FocusMarathonGameScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const route = useRoute<any>()
  const dispatch = useAppDispatch()
  const st = useAppSelector(selectFocusMarathon)

  const difficulty: Difficulty = route.params?.difficulty ?? st.difficulty ?? 'easy'
  const cfg = useMemo(() => getFocusMarathonConfig(difficulty), [difficulty])

  const areaRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 })
  const [targetPos, setTargetPos] = useState<{ x: number; y: number }>({ x: 50, y: 50 })
  const [isTargetVisible, setIsTargetVisible] = useState(true)
  const [showDistraction, setShowDistraction] = useState(false)
  const [currentDistraction, setCurrentDistraction] = useState('')

  const showTargetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const distractionHideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (showTargetTimeoutRef.current) {
        clearTimeout(showTargetTimeoutRef.current)
        showTargetTimeoutRef.current = null
      }
      if (distractionHideTimeoutRef.current) {
        clearTimeout(distractionHideTimeoutRef.current)
        distractionHideTimeoutRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (st.status === 'idle') {
      dispatch(startFocusMarathon({ difficulty }))
    }
  }, [difficulty, dispatch, st.status])

  const elapsedSec = useMemo(() => Math.max(0, (st.totalTimeSec ?? 0) - (st.timeRemainingSec ?? 0)), [st.timeRemainingSec, st.totalTimeSec])

  useEffect(() => {
    if (st.status !== 'in_progress') return
    const id = setInterval(() => dispatch(tick()), 1000)
    return () => clearInterval(id)
  }, [dispatch, st.status])

  const moveTarget = useCallback(() => {
    const { w, h } = areaRef.current
    if (w <= 0 || h <= 0) return

    const size = cfg.targetSize
    const maxX = Math.max(0, w - size)
    const maxY = Math.max(0, h - size)

    setTargetPos({
      x: Math.random() * maxX,
      y: Math.random() * maxY,
    })

    if (difficulty === 'expert' && Math.random() < 0.3) {
      setIsTargetVisible(false)
      if (showTargetTimeoutRef.current) clearTimeout(showTargetTimeoutRef.current)
      showTargetTimeoutRef.current = setTimeout(() => setIsTargetVisible(true), 1000)
    }
  }, [cfg.targetSize, difficulty])

  useEffect(() => {
    if (st.status !== 'in_progress') return
    moveTarget()

    const id = setInterval(() => {
      moveTarget()
    }, cfg.targetSpeedMs)

    return () => clearInterval(id)
  }, [cfg.targetSpeedMs, moveTarget, st.status])

  useEffect(() => {
    if (st.status !== 'in_progress') return
    if (cfg.distractionFreqMs <= 0) return

    const id = setInterval(() => {
      const msg = FOCUS_MARATHON_DISTRACTIONS[Math.floor(Math.random() * FOCUS_MARATHON_DISTRACTIONS.length)]
      setCurrentDistraction(msg)
      setShowDistraction(true)
      dispatch(addDistraction(msg))
      if (distractionHideTimeoutRef.current) clearTimeout(distractionHideTimeoutRef.current)
      distractionHideTimeoutRef.current = setTimeout(() => setShowDistraction(false), 2000)
    }, cfg.distractionFreqMs)

    return () => clearInterval(id)
  }, [cfg.distractionFreqMs, dispatch, st.status])

  useEffect(() => {
    if (st.status === 'completed') {
      const attempts = st.hits + st.misses
      const accuracyPct = attempts > 0 ? Math.round((st.hits / attempts) * 100) : 0
      const timeBonus = st.totalTimeSec > 0 ? Math.max(0, (elapsedSec / st.totalTimeSec) * 50) : 0
      const finalScore = Math.round(accuracyPct + timeBonus)

      navigation.replace('FocusMarathonResult', {
        summary: {
          difficulty,
          totalTimeSec: st.totalTimeSec,
          hits: st.hits,
          misses: st.misses,
          score: finalScore,
          accuracyPct,
          distractionsCount: st.distractions.length,
          points: finalScore,
        },
      })
    }
  }, [difficulty, elapsedSec, navigation, st.distractions.length, st.hits, st.misses, st.status, st.totalTimeSec])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const onAreaLayout = (e: LayoutChangeEvent) => {
    areaRef.current = { w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height }
    moveTarget()
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <View style={styles.container}>
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Focus Marathon</Text>
            <TouchableOpacity
              onPress={() => {
                dispatch(exitFocusMarathon())
                navigation.navigate('CognitiveTasksHome')
              }}
              style={styles.exitBtn}
            >
              <Text style={styles.exitText}>Exit</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoPill}>
              <Text style={styles.infoText}>Time: {formatTime(st.timeRemainingSec)}</Text>
            </View>
            <View style={styles.infoPill}>
              <Text style={styles.infoText}>Hits: {st.hits}</Text>
            </View>
            <View style={styles.infoPill}>
              <Text style={styles.infoText}>Misses: {st.misses}</Text>
            </View>
          </View>

          <Text style={styles.prompt}>Tap the moving target. Avoid tapping outside it.</Text>

          <View style={styles.gameArea} onLayout={onAreaLayout}>
            <Pressable
              style={StyleSheet.absoluteFill}
              onPress={() => {
                dispatch(missTarget())
              }}
            />

            {isTargetVisible && (
              <Pressable
                onPress={() => {
                  dispatch(hitTarget())
                  moveTarget()
                }}
                style={[
                  styles.target,
                  {
                    width: cfg.targetSize,
                    height: cfg.targetSize,
                    borderRadius: cfg.targetSize / 2,
                    left: targetPos.x,
                    top: targetPos.y,
                  },
                ]}
              />
            )}

            {showDistraction && (
              <View style={styles.distractionOverlay} pointerEvents="none">
                <Text style={styles.distractionText}>{currentDistraction}</Text>
              </View>
            )}
          </View>

          <View style={styles.actionsRow}>
            {st.status === 'paused' ? (
              <TouchableOpacity
                style={styles.primaryButton}
                activeOpacity={0.85}
                onPress={() => dispatch(resumeFocusMarathon())}
              >
                <Text style={styles.primaryButtonText}>Resume</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.secondaryButton}
                activeOpacity={0.85}
                onPress={() => dispatch(pauseFocusMarathon())}
              >
                <Text style={styles.secondaryButtonText}>Pause</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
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
  },
  headerRow: { width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  title: { fontSize: 16, fontWeight: '800', color: Colors.textPrimary },
  exitBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, backgroundColor: Colors.background },
  exitText: { color: Colors.textPrimary },
  infoRow: { width: '100%', flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  infoPill: { backgroundColor: 'rgba(86, 204, 242, 0.10)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
  infoText: { color: Colors.navEnd, fontWeight: '700' },
  prompt: { color: Colors.textPrimary, fontWeight: '700', marginBottom: 14 },
  gameArea: {
    width: '100%',
    height: 360,
    borderRadius: 16,
    backgroundColor: Colors.background,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 14,
  },
  target: {
    position: 'absolute',
    backgroundColor: '#DBEAFE',
    borderWidth: 2,
    borderColor: '#60A5FA',
  },
  distractionOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 16,
    alignItems: 'center',
  },
  distractionText: {
    backgroundColor: '#FEF3C7',
    color: '#92400E',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    fontWeight: '800',
  },
  actionsRow: { width: '100%', alignItems: 'center' },
  primaryButton: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 999,
    backgroundColor: Colors.navEnd,
  },
  primaryButtonText: { color: '#fff', fontWeight: '800' },
  secondaryButton: { paddingVertical: 10, paddingHorizontal: 18, borderRadius: 999, backgroundColor: Colors.neutral200 },
  secondaryButtonText: { color: Colors.textPrimary, fontWeight: '700' },
})
