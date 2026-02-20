import React, { useEffect, useMemo, useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, ScrollView } from 'react-native'
import { Colors } from '../../../theme/colors'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'
import { useAppDispatch, useAppSelector } from '../../../store/Store'
import {
  exitLightning,
  selectLightningReflex,
  setLightningSessionResults,
  type Difficulty,
} from '../../../store/slices/lightningReflexSlice'

type LightState = 'yellow' | 'green' | 'red'
type GamePhase = 'instructions' | 'playing' | 'feedback' | 'complete'

type RoundResult = {
  lightColor: LightState
  clicked: boolean
  reactionTime: number | null
  points: number
}

type GameConfig = {
  rounds: number
  yellowMinDelay: number
  yellowMaxDelay: number
  redProbability: number
  holdMinDuration: number
  holdMaxDuration: number
}

const MOTIVATIONAL_QUOTES = [
  'Patience is power — the calm mind reacts quickest.',
  'Every second you focus makes your brain sharper.',
  "You're faster than you think!",
  "Keep your cool — that's real speed.",
  'Practice makes your reflexes legendary.',
  'Focus is the bridge between thought and action.',
  "Speed without control is chaos. You've got both!",
  'Your brain is a supercomputer. Keep training it!',
]

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}

function formatMs(ms: number) {
  if (!Number.isFinite(ms) || ms <= 0) return '—'
  return `${Math.round(ms)} ms`
}

function getDifficultyConfig(difficulty: Difficulty, totalTrials: number): GameConfig {
  const roundsFromStore = Number.isFinite(totalTrials) && totalTrials > 0 ? totalTrials : 0

  if (difficulty === 'easy') {
    return {
      rounds: roundsFromStore || 10,
      yellowMinDelay: 1200,
      yellowMaxDelay: 4500,
      redProbability: 0.2,
      holdMinDuration: 2000,
      holdMaxDuration: 4200,
    }
  }

  if (difficulty === 'hard') {
    return {
      rounds: roundsFromStore || 20,
      yellowMinDelay: 800,
      yellowMaxDelay: 3200,
      redProbability: 0.4,
      holdMinDuration: 1400,
      holdMaxDuration: 3000,
    }
  }

  return {
    rounds: roundsFromStore || 15,
    yellowMinDelay: 1000,
    yellowMaxDelay: 4000,
    redProbability: 0.3,
    holdMinDuration: 1600,
    holdMaxDuration: 3500,
  }
}

export default function LightningGameScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const dispatch = useAppDispatch()
  const lightning = useAppSelector(selectLightningReflex)

  const cfg = useMemo(() => {
    return getDifficultyConfig(lightning.difficulty, lightning.totalTrials)
  }, [lightning.difficulty, lightning.totalTrials])

  const [gamePhase, setGamePhase] = useState<GamePhase>('instructions')
  const [currentRound, setCurrentRound] = useState(0)
  const [lightState, setLightState] = useState<LightState>('yellow')
  const [totalScore, setTotalScore] = useState(0)
  const [roundResults, setRoundResults] = useState<RoundResult[]>([])
  const [feedbackMessage, setFeedbackMessage] = useState('')
  const [lastReactionTime, setLastReactionTime] = useState<number | null>(null)
  const [canClick, setCanClick] = useState(false)
  const [quote, setQuote] = useState<string>(MOTIVATIONAL_QUOTES[0])

  const yellowTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const missTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const roundIdRef = useRef(0)
  const startTimeRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (yellowTimeoutRef.current) clearTimeout(yellowTimeoutRef.current)
      if (missTimeoutRef.current) clearTimeout(missTimeoutRef.current)
    }
  }, [])

  useEffect(() => {
    if (gamePhase !== 'complete') return
    dispatch(setLightningSessionResults({ totalScore, roundResults, lastReactionTime }))
    navigation.replace('LightningResult')
  }, [dispatch, gamePhase, lastReactionTime, navigation, roundResults, totalScore])

  const progressPct = useMemo(() => {
    return (currentRound / cfg.rounds) * 100
  }, [cfg.rounds, currentRound])

  const getRandomLightColor = (): 'green' | 'red' => {
    const randomizedProb = cfg.redProbability + (Math.random() - 0.5) * 0.1
    const p = clamp(randomizedProb, 0.1, 0.5)
    return Math.random() < p ? 'red' : 'green'
  }

  const clearTimers = () => {
    if (yellowTimeoutRef.current) {
      clearTimeout(yellowTimeoutRef.current)
      yellowTimeoutRef.current = null
    }
    if (missTimeoutRef.current) {
      clearTimeout(missTimeoutRef.current)
      missTimeoutRef.current = null
    }
  }

  const startGame = () => {
    clearTimers()
    roundIdRef.current = 0
    setCurrentRound(0)
    setTotalScore(0)
    setRoundResults([])
    setFeedbackMessage('')
    setLastReactionTime(null)
    setCanClick(false)
    setQuote(MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)])
    setGamePhase('playing')
    startRound(0)
  }

  const finishGame = () => {
    clearTimers()
    setCanClick(false)
    setGamePhase('complete')
  }

  const startRound = (roundIndex: number) => {
    roundIdRef.current += 1
    const thisRoundId = roundIdRef.current
    clearTimers()

    setLightState('yellow')
    setCanClick(false)
    setLastReactionTime(null)
    setFeedbackMessage('')

    const baseDelay = Math.random() * (cfg.yellowMaxDelay - cfg.yellowMinDelay) + cfg.yellowMinDelay
    const randomVariance = (Math.random() - 0.5) * 500
    const yellowDelay = Math.max(500, baseDelay + randomVariance)

    yellowTimeoutRef.current = setTimeout(() => {
      if (roundIdRef.current !== thisRoundId) return

      const newLightState: LightState = getRandomLightColor()
      setLightState(newLightState)
      setCanClick(true)

      if (newLightState === 'green') {
        startTimeRef.current = Date.now()
      } else {
        startTimeRef.current = null
      }

      const baseHoldDuration = Math.random() * (cfg.holdMaxDuration - cfg.holdMinDuration) + cfg.holdMinDuration
      const holdVariance = (Math.random() - 0.5) * 800
      const holdDuration = Math.max(1200, baseHoldDuration + holdVariance)
      missTimeoutRef.current = setTimeout(() => {
        if (roundIdRef.current !== thisRoundId) return
        handleMissed(newLightState)
      }, holdDuration)
    }, yellowDelay)
  }

  const advanceRound = () => {
    setTimeout(() => {
      const nextRound = currentRound + 1
      if (nextRound < cfg.rounds) {
        setCurrentRound(nextRound)
        setGamePhase('playing')
        startRound(nextRound)
      } else {
        finishGame()
      }
    }, 1500)
  }

  const handleMissed = (lightColor: LightState) => {
    if (gamePhase !== 'playing') return

    setCanClick(false)
    clearTimers()

    if (lightColor === 'green') {
      setFeedbackMessage('You missed it! (0 pts)')
      setRoundResults((prev) => [
        ...prev,
        {
          lightColor: 'green',
          clicked: false,
          reactionTime: null,
          points: 0,
        },
      ])
    } else {
      const reward = 5
      setFeedbackMessage(`Good restraint! (+${reward} pts)`) 
      setTotalScore((prev) => prev + reward)
      setRoundResults((prev) => [
        ...prev,
        {
          lightColor: 'red',
          clicked: false,
          reactionTime: null,
          points: reward,
        },
      ])
    }

    setGamePhase('feedback')
    advanceRound()
  }

  const handleClick = () => {
    if (!canClick) return

    setCanClick(false)
    if (missTimeoutRef.current) {
      clearTimeout(missTimeoutRef.current)
      missTimeoutRef.current = null
    }

    if (lightState === 'green') {
      const reactionTime = startTimeRef.current != null ? Math.round(Date.now() - startTimeRef.current) : 0
      setLastReactionTime(reactionTime)

      const base = 10
      const bonus = reactionTime < 200 ? 5 : 0
      const totalPoints = base + bonus

      if (bonus > 0) {
        setFeedbackMessage(`Lightning Fast! ${reactionTime}ms (+${totalPoints} pts)`)
      } else if (reactionTime <= 500) {
        setFeedbackMessage(`Nice Reflex! ${reactionTime}ms (+${totalPoints} pts)`)
      } else {
        setFeedbackMessage(`Good! ${reactionTime}ms (+${totalPoints} pts)`)
      }

      setTotalScore((prev) => prev + totalPoints)
      setRoundResults((prev) => [
        ...prev,
        {
          lightColor: 'green',
          clicked: true,
          reactionTime,
          points: totalPoints,
        },
      ])
    } else if (lightState === 'red') {
      const penalty = -5
      setTotalScore((prev) => Math.max(0, prev + penalty))
      setFeedbackMessage(`Too early! Red means wait! (${penalty} pts)`)
      setRoundResults((prev) => [
        ...prev,
        {
          lightColor: 'red',
          clicked: true,
          reactionTime: null,
          points: penalty,
        },
      ])
    }

    setGamePhase('feedback')
    advanceRound()
  }

  const lightBg =
    lightState === 'yellow'
      ? '#FBBF24'
      : lightState === 'green'
        ? '#22C55E'
        : '#EF4444'

  const lightText =
    lightState === 'yellow'
      ? 'Get Ready...'
      : lightState === 'green'
        ? 'Click Now!'
        : "Wait! Don't click."

  const greenClicks = useMemo(() => {
    return roundResults.filter((r) => r.lightColor === 'green' && r.clicked && r.reactionTime != null)
  }, [roundResults])

  const avgReactionMs = useMemo(() => {
    if (greenClicks.length === 0) return 0
    return Math.round(greenClicks.reduce((sum, r) => sum + (r.reactionTime || 0), 0) / greenClicks.length)
  }, [greenClicks])

  const fastestReactionMs = useMemo(() => {
    if (greenClicks.length === 0) return 0
    return Math.min(...greenClicks.map((r) => r.reactionTime || Infinity))
  }, [greenClicks])

  const perfectClicks = useMemo(() => {
    return greenClicks.filter((r) => (r.reactionTime || 0) < 200).length
  }, [greenClicks])

  if (gamePhase === 'instructions') {
    return (
      <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
        <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.card}>
            <View style={styles.headerRow}>
              <Text style={styles.title}>Traffic Light Reaction Challenge</Text>
              <TouchableOpacity
                style={styles.exitBtn}
                onPress={() => {
                  dispatch(exitLightning())
                  navigation.navigate('CognitiveTasksHome')
                }}
              >
                <Text style={styles.exitText}>Back</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.instructionsBox}>
              <Text style={styles.instructionsTitle}>How to play</Text>
              <Text style={styles.instructionsText}>Yellow: get ready.</Text>
              <Text style={styles.instructionsText}>Green: tap fast for +10 (bonus +5 under 200ms).</Text>
              <Text style={styles.instructionsText}>Red: don’t tap (tap = -5, waiting = +5).</Text>
            </View>

            <TouchableOpacity style={styles.primaryBtn} activeOpacity={0.9} onPress={startGame}>
              <Text style={styles.primaryBtnText}>Start Traffic Light Challenge</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    )
  }

  if (gamePhase === 'complete') {
    return (
      <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
        <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.card}>
            <View style={styles.headerRow}>
              <Text style={styles.title}>Challenge Complete!</Text>
              <TouchableOpacity
                style={styles.exitBtn}
                onPress={() => {
                  dispatch(exitLightning())
                  navigation.navigate('CognitiveTasksHome')
                }}
              >
                <Text style={styles.exitText}>Exit</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.statsGrid}>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{totalScore}</Text>
                <Text style={styles.statLabel}>Total Points</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{formatMs(avgReactionMs)}</Text>
                <Text style={styles.statLabel}>Avg Reaction</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{formatMs(fastestReactionMs)}</Text>
                <Text style={styles.statLabel}>Fastest</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{perfectClicks}</Text>
                <Text style={styles.statLabel}>Perfect (&lt;200ms)</Text>
              </View>
            </View>

            <View style={styles.quoteBox}>
              <Text style={styles.quoteTitle}>Motivational Insight</Text>
              <Text style={styles.quoteText}>“{quote}”</Text>
            </View>

            <View style={styles.actionsRow}>
              <TouchableOpacity style={styles.primaryBtn} activeOpacity={0.9} onPress={startGame}>
                <Text style={styles.primaryBtnText}>Play Again</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.secondaryBtn}
                activeOpacity={0.9}
                onPress={() => {
                  dispatch(exitLightning())
                  navigation.navigate('CognitiveTasksHome')
                }}
              >
                <Text style={styles.secondaryBtnText}>Choose Another Game</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <View style={styles.container}>
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Round {currentRound + 1} of {cfg.rounds}</Text>
            <TouchableOpacity
              style={styles.exitBtn}
              onPress={() => {
                clearTimers()
                dispatch(exitLightning())
                navigation.navigate('CognitiveTasksHome')
              }}
            >
              <Text style={styles.exitText}>Exit</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoPill}><Text style={styles.infoText}>Score: {totalScore}</Text></View>
            <View style={styles.infoPill}><Text style={styles.infoText}>Last: {lastReactionTime ? `${lastReactionTime} ms` : '—'}</Text></View>
          </View>

          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progressPct}%` }]} />
          </View>

          <TouchableOpacity
            activeOpacity={0.9}
            style={[styles.lightCircle, { backgroundColor: lightBg }]}
            onPress={handleClick}
            disabled={!canClick}
          >
            <Text style={styles.lightText}>{lightText}</Text>
          </TouchableOpacity>

          {gamePhase === 'feedback' && feedbackMessage ? (
            <View style={styles.feedbackBox}>
              <Text style={styles.feedbackText}>{feedbackMessage}</Text>
            </View>
          ) : null}

          {gamePhase === 'playing' && lightState === 'yellow' ? (
            <Text style={styles.waitHint}>Wait for the light to change...</Text>
          ) : null}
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
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  title: { fontSize: 16, fontWeight: '800', color: Colors.textPrimary },
  exitBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, backgroundColor: Colors.background },
  exitText: { color: Colors.textPrimary },
  infoRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  infoPill: { backgroundColor: 'rgba(86, 204, 242, 0.10)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
  infoText: { color: Colors.navEnd, fontWeight: '700' },
  progressTrack: { height: 10, borderRadius: 999, backgroundColor: Colors.neutral200, overflow: 'hidden', marginBottom: 14 },
  progressFill: { height: 10, backgroundColor: Colors.navEnd },
  lightCircle: {
    height: 240,
    width: 240,
    borderRadius: 120,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: 'rgba(0,0,0,0.06)',
  },
  lightText: { color: '#fff', fontSize: 20, fontWeight: '900', textAlign: 'center', paddingHorizontal: 16 },
  feedbackBox: { alignSelf: 'center', backgroundColor: Colors.background, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12, borderWidth: 1, borderColor: Colors.border, marginBottom: 10 },
  feedbackText: { color: Colors.textPrimary, fontWeight: '700', textAlign: 'center' },
  waitHint: { color: Colors.textSecondary, textAlign: 'center', fontWeight: '600' },
  instructionsBox: { backgroundColor: Colors.neutral200, borderRadius: 14, padding: 14, marginBottom: 14 },
  instructionsTitle: { fontWeight: '800', color: Colors.textPrimary, marginBottom: 8 },
  instructionsText: { color: Colors.textSecondary, marginBottom: 6, fontWeight: '600' },
  primaryBtn: { backgroundColor: Colors.navEnd, paddingVertical: 14, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  primaryBtnText: { color: '#fff', fontWeight: '800' },
  secondaryBtn: { marginTop: 10, alignItems: 'center', paddingVertical: 12 },
  secondaryBtnText: { color: Colors.textSecondary, fontWeight: '700' },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 14 },
  statBox: { width: '48%', backgroundColor: Colors.neutral200, borderRadius: 14, padding: 12 },
  statValue: { fontSize: 16, fontWeight: '900', color: Colors.textPrimary, marginBottom: 4 },
  statLabel: { color: Colors.textSecondary, fontWeight: '600', fontSize: 12 },
  quoteBox: { backgroundColor: 'rgba(86, 204, 242, 0.10)', borderRadius: 14, padding: 14, borderWidth: 1, borderColor: 'rgba(86, 204, 242, 0.25)', marginBottom: 12 },
  quoteTitle: { color: Colors.navEnd, fontWeight: '800', marginBottom: 6 },
  quoteText: { color: '#111827', fontWeight: '600' },
  actionsRow: { marginTop: 6 },
})
