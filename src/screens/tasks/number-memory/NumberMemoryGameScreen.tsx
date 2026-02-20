import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { View, Text, StyleSheet, TextInput, TouchableOpacity, StatusBar } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Colors } from '../../../theme/colors'
import { useAppDispatch } from '../../../store/Store'
import { exitChallenge } from '../../../store/slices/numberMemorySlice'
import { useNavigation, useRoute } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'
import type { RouteProp } from '@react-navigation/native'

type LevelConfig = {
  id: number
  name: string
  minDigits: number
  maxDigits: number
  rounds: number
  displayTimeMs: number
  passingScore: number
  xpReward: number
  specialRules?: string
}

const LEVELS: LevelConfig[] = [
  { id: 1, name: 'Easy', minDigits: 3, maxDigits: 6, rounds: 8, displayTimeMs: 2000, passingScore: 70, xpReward: 50, specialRules: '3-6 digits • 8 rounds' },
  { id: 3, name: 'Medium', minDigits: 4, maxDigits: 8, rounds: 10, displayTimeMs: 1700, passingScore: 75, xpReward: 75, specialRules: '4-8 digits • 10 rounds' },
  { id: 5, name: 'Hard', minDigits: 5, maxDigits: 10, rounds: 12, displayTimeMs: 1400, passingScore: 80, xpReward: 120, specialRules: '5-10 digits • 12 rounds' },
]

const NAV_START = '#A8E6CF'
const NAV_END = '#56CCF2'

export default function NumberMemoryGameScreen() {
  const nav = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const dispatch = useAppDispatch()
  const route = useRoute<RouteProp<TasksStackParamList, 'NumberMemoryGame'>>()

  const selectedLevel = useMemo(() => {
    return LEVELS.find((l) => l.id === route.params.levelId) || LEVELS[0]
  }, [route.params.levelId])

  const [gameState, setGameState] = useState<'countdown' | 'display' | 'input' | 'feedback' | 'complete'>('countdown')
  const [countdown, setCountdown] = useState(3)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [currentSequence, setCurrentSequence] = useState<number[]>([])
  const [entry, setEntry] = useState('')
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [totalXP, setTotalXP] = useState(0)
  const [currentRecallType, setCurrentRecallType] = useState<'forward' | 'backward'>('forward')

  const displayTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const feedbackTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const inputRef = useRef<TextInput>(null)

  const showSequence = gameState === 'display'

  // Show the sequence briefly whenever it changes
  useEffect(() => {
    return () => {
      if (displayTimeoutRef.current) clearTimeout(displayTimeoutRef.current)
      if (feedbackTimeoutRef.current) clearTimeout(feedbackTimeoutRef.current)
    }
  }, [])

  const generateSequence = useCallback((length: number) => {
    return Array.from({ length }, () => Math.floor(Math.random() * 10))
  }, [])

  const nextDigitsCount = useCallback(() => {
    const min = Math.max(1, selectedLevel.minDigits)
    const max = Math.max(min, selectedLevel.maxDigits)
    return min + Math.floor(Math.random() * (max - min + 1))
  }, [selectedLevel.maxDigits, selectedLevel.minDigits])

  const startQuestion = useCallback(() => {
    const seq = generateSequence(nextDigitsCount())
    const recallType: 'forward' | 'backward' = currentQuestion % 2 === 0 ? 'forward' : 'backward'
    setCurrentRecallType(recallType)
    setCurrentSequence(seq)
    setEntry('')
    setIsCorrect(null)
    setGameState('display')

    if (displayTimeoutRef.current) clearTimeout(displayTimeoutRef.current)
    displayTimeoutRef.current = setTimeout(() => {
      setGameState('input')
      setTimeout(() => inputRef.current?.focus(), 80)
    }, selectedLevel.displayTimeMs)
  }, [currentQuestion, generateSequence, nextDigitsCount, selectedLevel.displayTimeMs])

  useEffect(() => {
    if (gameState !== 'countdown') return
    if (countdown > 0) {
      const t = setTimeout(() => setCountdown((c) => c - 1), 1000)
      return () => clearTimeout(t)
    }
    startQuestion()
  }, [countdown, gameState, startQuestion])

  useEffect(() => {
    setGameState('countdown')
    setCountdown(3)
    setCurrentQuestion(0)
    setCurrentSequence([])
    setEntry('')
    setScore(0)
    setStreak(0)
    setIsCorrect(null)
    setTotalXP(0)
  }, [route.params.levelId])

  const finish = (finalScore: number) => {
    const pct = Math.round((finalScore / selectedLevel.rounds) * 100)
    const passed = pct >= selectedLevel.passingScore
    if (passed) setTotalXP((xp) => xp + selectedLevel.xpReward)
    setGameState('complete')
  }

  const onSubmit = () => {
    if (gameState !== 'input') return
    if (entry.length !== currentSequence.length) return

    const userNumbers = entry.split('').map((n) => parseInt(n, 10))
    let expected = currentSequence
    if (currentRecallType === 'backward') expected = [...expected].reverse()

    const correct =
      userNumbers.length === expected.length && userNumbers.every((num, idx) => num === expected[idx])

    setIsCorrect(correct)
    if (correct) {
      setScore((s) => s + 1)
      setStreak((s) => s + 1)
    } else {
      setStreak(0)
    }

    setGameState('feedback')

    if (feedbackTimeoutRef.current) clearTimeout(feedbackTimeoutRef.current)
    feedbackTimeoutRef.current = setTimeout(() => {
      const next = currentQuestion + 1
      if (next < selectedLevel.rounds) {
        setCurrentQuestion(next)
        startQuestion()
      } else {
        finish(score + (correct ? 1 : 0))
      }
    }, 1200)
  }

  const onExit = () => {
    dispatch(exitChallenge())
    nav.navigate('CognitiveTasksHome')
  }

  const headerTitle = `${selectedLevel.name}`

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={NAV_END} barStyle="light-content" />
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.round}>{headerTitle}</Text>
          <TouchableOpacity onPress={onExit} style={styles.exitBtn}>
            <Text style={styles.exitText}>Exit</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoPill}><Text style={styles.infoText}>Round {Math.min(selectedLevel.rounds, currentQuestion + 1)}/{selectedLevel.rounds}</Text></View>
          <View style={styles.infoPill}><Text style={styles.infoText}>Score {score}/{currentQuestion + (gameState === 'feedback' || gameState === 'complete' ? 1 : 0)}</Text></View>
          <View style={styles.infoPill}><Text style={styles.infoText}>Streak {streak}</Text></View>
        </View>

        {gameState !== 'complete' ? (
          <>
            {gameState === 'countdown' ? (
              <>
                <Text style={styles.prompt}>Get ready…</Text>
                <View style={styles.sequenceBox}>
                  <Text style={styles.sequenceText}>{countdown > 0 ? countdown : 'Go!'}</Text>
                </View>
              </>
            ) : showSequence ? (
              <>
                <Text style={styles.prompt}>Memorize the number:</Text>
                <View style={styles.sequenceBox}>
                  <Text style={styles.sequenceText}>{currentSequence.join(' ')}</Text>
                </View>
              </>
            ) : (
              <>
                {gameState === 'input' ? (
                  <Text style={styles.prompt}>
                    Enter the sequence {currentRecallType === 'backward' ? 'backwards' : 'forwards'}:
                  </Text>
                ) : null}
                <View style={styles.sequenceBox}>
                  {gameState === 'feedback' ? (
                    <Text style={styles.sequenceText}>{entry.split('').join(' ')}</Text>
                  ) : (
                    <TextInput
                      ref={inputRef}
                      value={entry}
                      onChangeText={setEntry}
                      keyboardType="number-pad"
                      placeholder="Type numbers here . . ."
                      placeholderTextColor={Colors.textLight}
                      style={styles.input}
                      editable={gameState === 'input'}
                      maxLength={currentSequence.length}
                    />
                  )}
                </View>

                {gameState === 'input' ? (
                  <TouchableOpacity
                    style={[styles.submitBtn, entry.length !== currentSequence.length && { opacity: 0.5 }]}
                    activeOpacity={0.9}
                    onPress={onSubmit}
                    disabled={entry.length !== currentSequence.length}
                  >
                    <Text style={styles.submitText}>Submit Answer</Text>
                  </TouchableOpacity>
                ) : null}
              </>
            )}

            <View style={styles.footerRow}>
              <Text style={styles.meta}>{selectedLevel.specialRules ? selectedLevel.specialRules : 'Standard'}</Text>
              <Text style={styles.meta}>| {currentRecallType.toUpperCase()} RECALL</Text>
              <Text style={styles.meta}>| XP {totalXP}</Text>
            </View>

            {gameState === 'feedback' && isCorrect != null ? (
              <View style={styles.completeWrap}>
                <Text style={styles.completeTitle}>{isCorrect ? 'Correct! ✅' : 'Not quite ❌'}</Text>
                <Text style={styles.completeSubtitle}>Next question coming up…</Text>
              </View>
            ) : null}
          </>
        ) : (
          <View style={styles.completeWrap}>
            <Text style={styles.completeTitle}>Great job! 🎉</Text>
            <Text style={styles.completeSubtitle}>Your score: {score}/{selectedLevel.rounds}</Text>
            <TouchableOpacity style={[styles.submitBtn, styles.backToTasksBtn]} activeOpacity={0.9} onPress={onExit}>
              <Text style={styles.submitText}>Back to Tasks</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background, padding: 16 },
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
  round: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary },
  exitBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, backgroundColor: Colors.background },
  exitText: { color: Colors.textPrimary },
  infoRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  infoPill: { backgroundColor: 'rgba(86, 204, 242, 0.14)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
  infoText: { color: NAV_END, fontWeight: '700' },
  prompt: { color: Colors.textPrimary, marginBottom: 8 },
  sequenceBox: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  sequenceText: { fontSize: 22, letterSpacing: 4, color: Colors.textPrimary, fontWeight: '700' },
  input: { fontSize: 18, width: '100%', textAlign: 'center', color: Colors.textPrimary },
  submitBtn: {
    backgroundColor: NAV_END,
    height: 48,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backToTasksBtn: { width: '100%', marginTop: 6 },
  submitText: { color: '#fff', fontWeight: '700' },
  footerRow: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginTop: 12, flexWrap: 'wrap' },
  meta: { color: Colors.textSecondary, fontSize: 12 },
  completeWrap: { alignItems: 'center', paddingVertical: 24 },
  completeTitle: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary, marginBottom: 8 },
  completeSubtitle: { color: Colors.textSecondary, marginBottom: 16 },
})
