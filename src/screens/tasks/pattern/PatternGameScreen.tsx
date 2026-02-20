import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, ScrollView, Dimensions } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Colors } from '../../../theme/colors'
import { useNavigation, useRoute } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'
import type { RouteProp } from '@react-navigation/native'

type ShapeType = 'circle' | 'square' | 'triangle' | 'star' | 'hexagon'

type LevelConfig = {
  id: number
  name: string
  gridSize: number
  shapes: ShapeType[]
  patternLength: number
  rounds: number
  displayTimeMs: number
  passingScore: number
}

const LEVELS: LevelConfig[] = [
  { id: 1, name: 'Pattern Rookie', gridSize: 3, shapes: ['circle', 'square'], patternLength: 3, rounds: 3, displayTimeMs: 2000, passingScore: 70 },
  { id: 2, name: 'Focus Builder', gridSize: 3, shapes: ['circle', 'square', 'triangle'], patternLength: 4, rounds: 3, displayTimeMs: 1800, passingScore: 75 },
  { id: 3, name: 'Memory Builder', gridSize: 4, shapes: ['circle', 'square', 'triangle', 'star'], patternLength: 5, rounds: 3, displayTimeMs: 1600, passingScore: 80 },
  { id: 4, name: 'Visual Expert', gridSize: 4, shapes: ['circle', 'square', 'triangle', 'star', 'hexagon'], patternLength: 6, rounds: 3, displayTimeMs: 1400, passingScore: 85 },
  { id: 5, name: 'Visual Master', gridSize: 5, shapes: ['circle', 'square', 'triangle', 'star', 'hexagon'], patternLength: 7, rounds: 4, displayTimeMs: 1200, passingScore: 90 },
]

type Cell = {
  id: string
  shape: ShapeType
  color: string
}

function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function shuffle<T>(arr: T[]) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function cellColors() {
  return ['#5A92AB', '#5D9B7A', '#F59E0B', '#EF4444', '#8B5CF6', '#0EA5E9']
}

export default function PatternGameScreen() {
  const nav = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const route = useRoute<RouteProp<TasksStackParamList, 'PatternGame'>>()

  const selectedLevel = useMemo(() => {
    return LEVELS.find((l) => l.id === route.params.levelId) || LEVELS[0]
  }, [route.params.levelId])

  const [gameState, setGameState] = useState<'countdown' | 'show' | 'input' | 'feedback' | 'complete'>('countdown')
  const [countdown, setCountdown] = useState(3)
  const [roundIndex, setRoundIndex] = useState(0)
  const [score, setScore] = useState(0)

  const [cells, setCells] = useState<Cell[]>([])
  const [pattern, setPattern] = useState<number[]>([])
  const patternRef = useRef<number[]>([])
  const [highlightIndex, setHighlightIndex] = useState(-1)
  const [userSequence, setUserSequence] = useState<number[]>([])
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)

  const showTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const stepTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const gridSize = selectedLevel.gridSize

  const cellSize = useMemo(() => {
    const w = Dimensions.get('window').width
    const padding = 32
    const gap = 8
    const raw = (w - padding - gap * (gridSize - 1)) / gridSize
    return Math.floor(Math.max(44, Math.min(70, raw)))
  }, [gridSize])

  const onExit = () => {
    nav.navigate('CognitiveTasksHome')
  }

  const buildRound = useCallback(() => {
    const total = gridSize * gridSize
    const colors = cellColors()

    const newCells: Cell[] = Array.from({ length: total }).map((_, idx) => {
      const shape = selectedLevel.shapes[randInt(0, selectedLevel.shapes.length - 1)]
      const color = colors[randInt(0, colors.length - 1)]
      return { id: `${idx}`, shape, color }
    })

    const positions = shuffle(Array.from({ length: total }, (_, i) => i)).slice(0, selectedLevel.patternLength)

    setCells(newCells)
    setPattern(positions)
    patternRef.current = positions
    setUserSequence([])
    setHighlightIndex(-1)
    setIsCorrect(null)
  }, [gridSize, selectedLevel.patternLength, selectedLevel.shapes])

  const startShow = useCallback(() => {
    const activePattern = patternRef.current
    const len = activePattern.length

    if (!len) {
      setHighlightIndex(-1)
      setGameState('input')
      return
    }

    setGameState('show')
    setHighlightIndex(-1)

    if (stepTimerRef.current) clearInterval(stepTimerRef.current)
    let i = 0
    const stepMs = Math.max(350, Math.floor(selectedLevel.displayTimeMs / len))

    stepTimerRef.current = setInterval(() => {
      setHighlightIndex(i)
      i += 1
      if (i >= len) {
        if (stepTimerRef.current) {
          clearInterval(stepTimerRef.current)
          stepTimerRef.current = null
        }
      }
    }, stepMs)

    if (showTimerRef.current) clearTimeout(showTimerRef.current)
    showTimerRef.current = setTimeout(() => {
      setHighlightIndex(-1)
      setGameState('input')
    }, selectedLevel.displayTimeMs + 300)
  }, [selectedLevel.displayTimeMs])

  useEffect(() => {
    buildRound()
    setCountdown(3)
    setRoundIndex(0)
    setScore(0)
    setGameState('countdown')
  }, [buildRound, route.params.levelId])

  useEffect(() => {
    return () => {
      if (showTimerRef.current) clearTimeout(showTimerRef.current)
      if (stepTimerRef.current) clearInterval(stepTimerRef.current)
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current)
    }
  }, [])

  useEffect(() => {
    if (gameState !== 'countdown') return
    if (countdown > 0) {
      const t = setTimeout(() => setCountdown((c) => c - 1), 1000)
      return () => clearTimeout(t)
    }
    startShow()
  }, [countdown, gameState, startShow])

  const onTapCell = (idx: number) => {
    if (gameState !== 'input') return
    if (userSequence.length >= pattern.length) return

    const next = [...userSequence, idx]
    setUserSequence(next)

    const correctSoFar = next.every((v, i) => v === pattern[i])

    if (!correctSoFar) {
      setIsCorrect(false)
      setGameState('feedback')
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current)
      feedbackTimerRef.current = setTimeout(() => {
        const nextRound = roundIndex + 1
        if (nextRound < selectedLevel.rounds) {
          setRoundIndex(nextRound)
          buildRound()
          setCountdown(3)
          setGameState('countdown')
        } else {
          setGameState('complete')
        }
      }, 1000)
      return
    }

    if (next.length === pattern.length) {
      setIsCorrect(true)
      setScore((s) => s + 1)
      setGameState('feedback')
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current)
      feedbackTimerRef.current = setTimeout(() => {
        const nextRound = roundIndex + 1
        if (nextRound < selectedLevel.rounds) {
          setRoundIndex(nextRound)
          buildRound()
          setCountdown(3)
          setGameState('countdown')
        } else {
          setGameState('complete')
        }
      }, 1000)
    }
  }

  const headerTitle = `Level ${selectedLevel.id}: ${selectedLevel.name}`
  const progressTitle = `Round ${Math.min(selectedLevel.rounds, roundIndex + 1)}/${selectedLevel.rounds}`

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.round}>{headerTitle}</Text>
              <Text style={styles.subround}>{progressTitle}</Text>
            </View>
            <TouchableOpacity onPress={onExit} style={styles.exitBtn}>
              <Text style={styles.exitText}>Exit</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoPill}><Text style={styles.infoText}>Score {score}/{selectedLevel.rounds}</Text></View>
            <View style={styles.infoPill}><Text style={styles.infoText}>Steps {selectedLevel.patternLength}</Text></View>
            <View style={styles.infoPill}><Text style={styles.infoText}>{gridSize}×{gridSize}</Text></View>
          </View>

          {gameState === 'countdown' ? (
            <View style={styles.centerBlock}>
              <Text style={styles.bigCount}>{countdown > 0 ? countdown : '🧩'}</Text>
              <Text style={styles.hint}>Get ready…</Text>
            </View>
          ) : null}

          {gameState !== 'complete' ? (
            <>
              <Text style={styles.prompt}>
                {gameState === 'show'
                  ? 'Watch the pattern…'
                  : gameState === 'input'
                    ? 'Repeat the pattern by tapping tiles'
                    : 'Checking…'}
              </Text>

              <View style={styles.gridWrap}>
                {Array.from({ length: gridSize }).map((_, r) => (
                  <View key={r} style={styles.gridRow}>
                    {Array.from({ length: gridSize }).map((__, c) => {
                      const idx = r * gridSize + c
                      const cell = cells[idx]
                      const isHighlighted = gameState === 'show' && highlightIndex >= 0 && pattern[highlightIndex] === idx
                      const wasTapped = userSequence.includes(idx)

                      return (
                        <TouchableOpacity
                          key={idx}
                          activeOpacity={0.85}
                          onPress={() => onTapCell(idx)}
                          disabled={gameState !== 'input'}
                          style={[
                            styles.cell,
                            {
                              width: cellSize,
                              height: cellSize,
                              backgroundColor: '#fff',
                              borderColor: isHighlighted ? Colors.navEnd : wasTapped ? Colors.navStart : Colors.border,
                              transform: [{ scale: isHighlighted ? 1.05 : 1 }],
                            },
                          ]}
                        >
                          <Text style={[styles.cellEmoji, { color: cell?.color || Colors.textPrimary }]}>
                            {cell?.shape === 'circle'
                              ? '●'
                              : cell?.shape === 'square'
                                ? '■'
                                : cell?.shape === 'triangle'
                                  ? '▲'
                                  : cell?.shape === 'star'
                                    ? '★'
                                    : '⬢'}
                          </Text>
                        </TouchableOpacity>
                      )
                    })}
                  </View>
                ))}
              </View>

              {gameState === 'feedback' && isCorrect != null ? (
                <View style={styles.feedbackBox}>
                  <Text style={styles.feedbackTitle}>{isCorrect ? 'Correct! ✅' : 'Not quite ❌'}</Text>
                  <Text style={styles.feedbackSub}>Next round…</Text>
                </View>
              ) : null}
            </>
          ) : (
            <View style={styles.completeWrap}>
              <Text style={styles.completeTitle}>Great job! 🎉</Text>
              <Text style={styles.completeSubtitle}>Your score: {score}/{selectedLevel.rounds}</Text>
              <TouchableOpacity style={styles.primaryBtn} activeOpacity={0.9} onPress={onExit}>
                <Text style={styles.primaryText}>Back to Tasks</Text>
              </TouchableOpacity>
            </View>
          )}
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
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  round: { fontSize: 16, fontWeight: '900', color: Colors.textPrimary },
  subround: { marginTop: 2, color: Colors.textSecondary, fontWeight: '700' },
  exitBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, backgroundColor: Colors.background },
  exitText: { color: Colors.textPrimary, fontWeight: '700' },
  infoRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  infoPill: { backgroundColor: 'rgba(86, 204, 242, 0.10)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
  infoText: { color: Colors.navEnd, fontWeight: '800' },
  prompt: { color: Colors.textPrimary, marginBottom: 10, fontWeight: '700' },
  gridWrap: { alignSelf: 'center', marginTop: 6, marginBottom: 12 },
  gridRow: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  cell: {
    borderWidth: 2,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellEmoji: { fontSize: 22, fontWeight: '900' },
  centerBlock: { alignItems: 'center', justifyContent: 'center', paddingVertical: 24 },
  bigCount: { fontSize: 64, fontWeight: '900', color: Colors.navEnd },
  hint: { marginTop: 10, color: Colors.textSecondary, fontWeight: '700' },
  feedbackBox: { alignItems: 'center', paddingVertical: 12 },
  feedbackTitle: { fontSize: 18, fontWeight: '900', color: Colors.textPrimary, marginBottom: 4 },
  feedbackSub: { color: Colors.textSecondary, fontWeight: '700' },
  completeWrap: { alignItems: 'center', paddingVertical: 24 },
  completeTitle: { fontSize: 20, fontWeight: '900', color: Colors.textPrimary, marginBottom: 8 },
  completeSubtitle: { color: Colors.textSecondary, marginBottom: 16, fontWeight: '700' },
  primaryBtn: { backgroundColor: Colors.navEnd, paddingVertical: 14, paddingHorizontal: 18, borderRadius: 14, minWidth: '70%', alignItems: 'center' },
  primaryText: { color: '#fff', fontWeight: '900' },
})
