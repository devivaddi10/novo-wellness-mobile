import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, ScrollView, Dimensions } from 'react-native'
import { Colors } from '../../../theme/colors'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'
import { useAppDispatch, useAppSelector } from '../../../store/Store'
import {
  exitPathBuilder,
  recordPathBuilderRound,
  selectPathBuilder,
  startPathBuilder,
  tickPathBuilder,
} from '../../../store/slices/pathBuilderSlice'

type Direction = 'up' | 'down' | 'left' | 'right'

type Cell = 'empty' | 'start' | 'goal' | 'obstacle' | 'player'

type Pos = { row: number; col: number }

function eq(a: Pos, b: Pos) {
  return a.row === b.row && a.col === b.col
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}

export default function PathBuilderGameScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const dispatch = useAppDispatch()
  const st = useAppSelector(selectPathBuilder)

  const [phase, setPhase] = useState<'planning' | 'executing'>('planning')
  const [grid, setGrid] = useState<Cell[][]>([])
  const [startPos, setStartPos] = useState<Pos>({ row: 0, col: 0 })
  const [goalPos, setGoalPos] = useState<Pos>({ row: 0, col: 0 })
  const [playerPos, setPlayerPos] = useState<Pos>({ row: 0, col: 0 })
  const [moveQueue, setMoveQueue] = useState<Direction[]>([])
  const [feedback, setFeedback] = useState<string>('')
  const [lastRoundSuccess, setLastRoundSuccess] = useState<boolean | null>(null)

  const execTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const nextPuzzleTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (st.status === 'idle') {
      dispatch(startPathBuilder(st.difficulty))
    }
  }, [dispatch, st.difficulty, st.status])

  useEffect(() => {
    if (st.status !== 'in_progress') return
    const t = setInterval(() => dispatch(tickPathBuilder()), 1000)
    return () => clearInterval(t)
  }, [dispatch, st.status])

  useEffect(() => {
    if (st.status === 'completed') {
      if (execTimerRef.current) {
        clearInterval(execTimerRef.current)
        execTimerRef.current = null
      }
      if (nextPuzzleTimeoutRef.current) {
        clearTimeout(nextPuzzleTimeoutRef.current)
        nextPuzzleTimeoutRef.current = null
      }
      navigation.replace('PathBuilderResult')
    }
  }, [navigation, st.status])

  useEffect(() => {
    return () => {
      if (execTimerRef.current) {
        clearInterval(execTimerRef.current)
        execTimerRef.current = null
      }
      if (nextPuzzleTimeoutRef.current) {
        clearTimeout(nextPuzzleTimeoutRef.current)
        nextPuzzleTimeoutRef.current = null
      }
    }
  }, [])

  const cellSize = useMemo(() => {
    const w = Dimensions.get('window').width
    const padding = 32
    const gap = 6
    const size = st.gridSize || 4
    const raw = (w - padding - gap * (size - 1)) / size
    return Math.floor(clamp(raw, 28, 60))
  }, [st.gridSize])

  const newPuzzle = useCallback(() => {
    const size = st.gridSize
    const obstacles = st.obstacles

    const g: Cell[][] = Array(size)
      .fill(null)
      .map(() => Array(size).fill('empty'))

    const start: Pos = { row: 0, col: 0 }
    const goal: Pos = { row: size - 1, col: size - 1 }

    g[start.row][start.col] = 'start'
    g[goal.row][goal.col] = 'goal'

    let placed = 0
    while (placed < obstacles) {
      const r = Math.floor(Math.random() * size)
      const c = Math.floor(Math.random() * size)
      if (g[r][c] === 'empty' && !(r === start.row && c === start.col) && !(r === goal.row && c === goal.col)) {
        g[r][c] = 'obstacle'
        placed += 1
      }
    }

    setGrid(g)
    setStartPos(start)
    setGoalPos(goal)
    setPlayerPos(start)
    setMoveQueue([])
    setPhase('planning')
    setFeedback('')
    setLastRoundSuccess(null)
  }, [st.gridSize, st.obstacles])

  useEffect(() => {
    if (st.status !== 'in_progress') return
    newPuzzle()
  }, [newPuzzle, st.status])

  const previewPath = useMemo(() => {
    if (phase !== 'planning') return [] as Pos[]
    const size = st.gridSize
    const path: Pos[] = []
    let cur: Pos = { ...startPos }
    path.push(cur)
    for (const m of moveQueue) {
      const next = getNextPos(cur, m)
      if (!isValid(next, size)) break
      path.push(next)
      cur = next
    }
    return path
  }, [moveQueue, phase, startPos, st.gridSize])

  const addMove = (dir: Direction) => {
    if (phase !== 'planning') return
    setMoveQueue((prev) => [...prev, dir])
  }

  const removeLastMove = () => {
    if (phase !== 'planning') return
    setMoveQueue((prev) => prev.slice(0, -1))
  }

  const resetPlan = () => {
    if (phase !== 'planning') return
    setMoveQueue([])
  }

  const executePlan = () => {
    if (phase !== 'planning') return
    if (moveQueue.length === 0) return

    setPhase('executing')
    setFeedback('Running your plan...')

    let idx = 0
    let cur: Pos = { ...startPos }

    if (execTimerRef.current) {
      clearInterval(execTimerRef.current)
      execTimerRef.current = null
    }

    execTimerRef.current = setInterval(() => {
      const size = st.gridSize
      const obstaclesHit = (p: Pos) => grid[p.row]?.[p.col] === 'obstacle'

      if (idx >= moveQueue.length) {
        const success = eq(cur, goalPos)
        const points = success ? Math.max(10, 30 - moveQueue.length) : 0
        dispatch(recordPathBuilderRound({ points, success }))
        setLastRoundSuccess(success)
        setFeedback(success ? `Success! +${points} pts` : 'Not quite. Try a new plan!')

        if (execTimerRef.current) {
          clearInterval(execTimerRef.current)
          execTimerRef.current = null
        }

        if (nextPuzzleTimeoutRef.current) clearTimeout(nextPuzzleTimeoutRef.current)
        nextPuzzleTimeoutRef.current = setTimeout(() => {
          newPuzzle()
        }, 900)
        return
      }

      const move = moveQueue[idx]
      const next = getNextPos(cur, move)

      if (!isValid(next, size) || obstaclesHit(next)) {
        const points = 0
        dispatch(recordPathBuilderRound({ points, success: false }))
        setLastRoundSuccess(false)
        setFeedback('Bumped into a wall/obstacle. New puzzle!')

        if (execTimerRef.current) {
          clearInterval(execTimerRef.current)
          execTimerRef.current = null
        }

        if (nextPuzzleTimeoutRef.current) clearTimeout(nextPuzzleTimeoutRef.current)
        nextPuzzleTimeoutRef.current = setTimeout(() => {
          newPuzzle()
        }, 900)
        return
      }

      cur = next
      setPlayerPos(cur)
      idx += 1
    }, 350)
  }

  const progressText = useMemo(() => {
    return `Time: ${st.timeLeftSec}s  •  Score: ${st.score}  •  Rounds: ${st.rounds}`
  }, [st.rounds, st.score, st.timeLeftSec])

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Path Builder</Text>
            <TouchableOpacity
              style={styles.exitBtn}
              onPress={() => {
                if (execTimerRef.current) {
                  clearInterval(execTimerRef.current)
                  execTimerRef.current = null
                }
                if (nextPuzzleTimeoutRef.current) {
                  clearTimeout(nextPuzzleTimeoutRef.current)
                  nextPuzzleTimeoutRef.current = null
                }
                dispatch(exitPathBuilder())
                navigation.navigate('CognitiveTasksHome')
              }}
              activeOpacity={0.85}
            >
              <Text style={styles.exitText}>Exit</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.progress}>{progressText}</Text>

          <View style={styles.gridWrap}>
            {grid.map((row, r) => (
              <View key={r} style={styles.gridRow}>
                {row.map((cell, c) => {
                  const pos = { row: r, col: c }
                  const isPlayer = eq(pos, playerPos)
                  const isPreview = phase === 'planning' && previewPath.some((p) => eq(p, pos))
                  const isStart = cell === 'start'
                  const isGoal = cell === 'goal'
                  const isObstacle = cell === 'obstacle'

                  const bg =
                    isPlayer ? Colors.navEnd : isGoal ? '#22C55E' : isStart ? Colors.navEnd : isObstacle ? '#111827' : '#FFFFFF'

                  const borderColor = isPreview && !isPlayer && !isObstacle ? Colors.navEnd : Colors.border

                  return (
                    <View
                      key={`${r}-${c}`}
                      style={[
                        styles.cell,
                        {
                          width: cellSize,
                          height: cellSize,
                          backgroundColor: bg,
                          borderColor,
                        },
                      ]}
                    >
                      <Text style={styles.cellText}>
                        {isPlayer ? '🙂' : isGoal ? '🏁' : isStart ? '🚩' : isObstacle ? '⛔' : ''}
                      </Text>
                    </View>
                  )
                })}
              </View>
            ))}
          </View>

          <View style={styles.planBox}>
            <Text style={styles.planTitle}>Plan ({moveQueue.length} moves)</Text>
            <Text style={styles.planText}>{moveQueue.length ? moveQueue.join(' • ') : 'Add moves below'}</Text>
          </View>

          {feedback ? (
            <View style={[styles.feedbackBox, lastRoundSuccess === true ? styles.feedbackGood : lastRoundSuccess === false ? styles.feedbackBad : null]}>
              <Text style={styles.feedbackText}>{feedback}</Text>
            </View>
          ) : null}

          <View style={styles.controlsRow}>
            <TouchableOpacity style={styles.ctrlBtn} onPress={() => addMove('up')} activeOpacity={0.85} disabled={phase !== 'planning'}>
              <Text style={styles.ctrlText}>↑</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ctrlBtn} onPress={() => addMove('left')} activeOpacity={0.85} disabled={phase !== 'planning'}>
              <Text style={styles.ctrlText}>←</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ctrlBtn} onPress={() => addMove('down')} activeOpacity={0.85} disabled={phase !== 'planning'}>
              <Text style={styles.ctrlText}>↓</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ctrlBtn} onPress={() => addMove('right')} activeOpacity={0.85} disabled={phase !== 'planning'}>
              <Text style={styles.ctrlText}>→</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.actionsRow}>
            <TouchableOpacity style={[styles.secondaryBtn, phase !== 'planning' && styles.disabled]} onPress={removeLastMove} activeOpacity={0.85} disabled={phase !== 'planning'}>
              <Text style={styles.secondaryText}>Undo</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.secondaryBtn, phase !== 'planning' && styles.disabled]} onPress={resetPlan} activeOpacity={0.85} disabled={phase !== 'planning'}>
              <Text style={styles.secondaryText}>Reset</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.primaryBtn, (phase !== 'planning' || moveQueue.length === 0) && styles.disabled]} onPress={executePlan} activeOpacity={0.9} disabled={phase !== 'planning' || moveQueue.length === 0}>
              <Text style={styles.primaryText}>Run</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

function getNextPos(pos: Pos, move: Direction): Pos {
  if (move === 'up') return { row: pos.row - 1, col: pos.col }
  if (move === 'down') return { row: pos.row + 1, col: pos.col }
  if (move === 'left') return { row: pos.row, col: pos.col - 1 }
  return { row: pos.row, col: pos.col + 1 }
}

function isValid(pos: Pos, size: number): boolean {
  return pos.row >= 0 && pos.row < size && pos.col >= 0 && pos.col < size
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
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  title: { fontSize: 18, fontWeight: '900', color: Colors.textPrimary },
  exitBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10, backgroundColor: Colors.background },
  exitText: { color: Colors.textPrimary, fontWeight: '700' },
  progress: { color: Colors.textSecondary, fontWeight: '700', marginBottom: 12 },
  gridWrap: { alignSelf: 'center', marginBottom: 12 },
  gridRow: { flexDirection: 'row', gap: 6, marginBottom: 6 },
  cell: {
    borderWidth: 1,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellText: { fontSize: 16 },
  planBox: { backgroundColor: 'rgba(86, 204, 242, 0.10)', borderRadius: 14, padding: 12, borderWidth: 1, borderColor: 'rgba(86, 204, 242, 0.25)', marginBottom: 12 },
  planTitle: { color: Colors.navEnd, fontWeight: '900', marginBottom: 6 },
  planText: { color: Colors.textPrimary, fontWeight: '700' },
  feedbackBox: { backgroundColor: Colors.background, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: Colors.border, marginBottom: 12 },
  feedbackGood: { borderColor: '#22C55E', backgroundColor: '#F0FDF4' },
  feedbackBad: { borderColor: '#EF4444', backgroundColor: '#FEF2F2' },
  feedbackText: { color: Colors.textPrimary, fontWeight: '800', textAlign: 'center' },
  controlsRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10, marginBottom: 10 },
  ctrlBtn: { flex: 1, borderWidth: 1, borderColor: Colors.border, borderRadius: 14, paddingVertical: 12, backgroundColor: '#fff', alignItems: 'center' },
  ctrlText: { fontSize: 18, fontWeight: '900', color: Colors.textPrimary },
  actionsRow: { flexDirection: 'row', gap: 10 },
  secondaryBtn: { flex: 1, backgroundColor: Colors.background, paddingVertical: 14, borderRadius: 14, alignItems: 'center' },
  secondaryText: { color: Colors.textPrimary, fontWeight: '900' },
  primaryBtn: { flex: 1, backgroundColor: Colors.navEnd, paddingVertical: 14, borderRadius: 14, alignItems: 'center' },
  primaryText: { color: '#fff', fontWeight: '900' },
  disabled: { opacity: 0.5 },
})
