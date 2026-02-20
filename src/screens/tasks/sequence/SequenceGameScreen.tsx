import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Colors } from '../../../theme/colors'
import { useNavigation, useRoute } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'
import type { RouteProp } from '@react-navigation/native'

type LevelConfig = {
  id: number
  name: string
  events: number
  studyTimeSec: number
  testTimeSec: number
}

const LEVELS: LevelConfig[] = [
  { id: 1, name: 'Calm Start', events: 3, studyTimeSec: 5, testTimeSec: 60 },
  { id: 2, name: 'Focus Builder', events: 3, studyTimeSec: 5, testTimeSec: 55 },
  { id: 3, name: 'Memory Sprint', events: 3, studyTimeSec: 5, testTimeSec: 50 },
  { id: 4, name: 'Distraction Zone', events: 4, studyTimeSec: 3, testTimeSec: 60 },
  { id: 5, name: 'Challenge Mode', events: 6, studyTimeSec: 2, testTimeSec: 60 },
]

const STORY_BANK: string[][] = [
  ['A cat woke up', 'The cat ate breakfast', 'The cat played outside', 'The cat took a nap', 'The cat met a friend', 'The cat went home'],
  ['A student arrived at school', 'The teacher explained a lesson', 'The student took notes', 'They practiced problems', 'They reviewed answers', 'They felt proud'],
  ['A rocket launched', 'It reached space', 'It orbited Earth', 'It collected data', 'It returned safely', 'Scientists celebrated'],
  ['A mystery began', 'Clues were found', 'A suspect appeared', 'A twist happened', 'The truth was revealed', 'Everyone learned a lesson'],
]

function shuffle<T>(arr: T[]) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function SequenceGameScreen() {
  const nav = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const route = useRoute<RouteProp<TasksStackParamList, 'SequenceGame'>>()

  const selectedLevel = useMemo(() => {
    return LEVELS.find((l) => l.id === route.params.levelId) || LEVELS[0]
  }, [route.params.levelId])

  const [gameState, setGameState] = useState<'study' | 'test' | 'feedback' | 'complete'>('study')
  const [roundIndex, setRoundIndex] = useState(0)
  const [score, setScore] = useState(0)

  const [story, setStory] = useState<string[]>([])
  const [choices, setChoices] = useState<string[]>([])
  const [answer, setAnswer] = useState<string[]>([])
  const [timeLeft, setTimeLeft] = useState(0)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const feedbackRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const studyTickedRef = useRef(false)

  const onExit = () => {
    nav.navigate('CognitiveTasksHome')
  }

  const buildRound = useCallback(() => {
    const bank = STORY_BANK[Math.floor(Math.random() * STORY_BANK.length)]
    const events = bank.slice(0, selectedLevel.events)
    setStory(events)
    setChoices(shuffle(events))
    setAnswer([])
    setIsCorrect(null)
    setGameState('study')
    setTimeLeft(selectedLevel.studyTimeSec)
  }, [selectedLevel.events, selectedLevel.studyTimeSec])

  useEffect(() => {
    setRoundIndex(0)
    setScore(0)
    buildRound()
  }, [buildRound, route.params.levelId])

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
      if (feedbackRef.current) clearTimeout(feedbackRef.current)
    }
  }, [])

  useEffect(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }

    if (gameState !== 'study' && gameState !== 'test') return

    if (gameState === 'study') {
      studyTickedRef.current = false
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (gameState === 'study' && t > 0) studyTickedRef.current = true
        return Math.max(0, t - 1)
      })
    }, 1000)

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [gameState])

  const submit = useCallback(() => {
    if (gameState !== 'test') return
    const correct = answer.length === story.length && answer.every((v, i) => v === story[i])
    setIsCorrect(correct)
    if (correct) setScore((s) => s + 1)
    setGameState('feedback')

    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }

    if (feedbackRef.current) clearTimeout(feedbackRef.current)
    feedbackRef.current = setTimeout(() => {
      const nextRound = roundIndex + 1
      if (nextRound < 3) {
        setRoundIndex(nextRound)
        buildRound()
      } else {
        setGameState('complete')
      }
    }, 1400)
  }, [answer, buildRound, gameState, roundIndex, story])

  useEffect(() => {
    if (gameState === 'study' && timeLeft === 0) {
      if (!story.length) return
      if (!studyTickedRef.current) return
      setGameState('test')
      setTimeLeft(selectedLevel.testTimeSec)
      return
    }
    if (gameState === 'test' && timeLeft === 0) {
      submit()
    }
  }, [gameState, selectedLevel.testTimeSec, submit, timeLeft])

  const onPick = (text: string) => {
    if (gameState !== 'test') return
    if (answer.length >= story.length) return
    if (answer.includes(text)) return
    setAnswer((prev) => [...prev, text])
  }

  const undo = () => {
    if (gameState !== 'test') return
    setAnswer((prev) => prev.slice(0, -1))
  }

  const reset = () => {
    if (gameState !== 'test') return
    setAnswer([])
  }

  const headerTitle = `Level ${selectedLevel.id}: ${selectedLevel.name}`
  const roundTitle = `Round ${Math.min(3, roundIndex + 1)}/3`

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.round}>{headerTitle}</Text>
              <Text style={styles.subround}>{roundTitle}</Text>
            </View>
            <TouchableOpacity onPress={onExit} style={styles.exitBtn}>
              <Text style={styles.exitText}>Exit</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoPill}><Text style={styles.infoText}>Score {score}/3</Text></View>
            <View style={styles.infoPill}><Text style={styles.infoText}>Time {timeLeft}s</Text></View>
            <View style={styles.infoPill}><Text style={styles.infoText}>Events {story.length}</Text></View>
          </View>

          {gameState === 'study' ? (
            <>
              <Text style={styles.prompt}>Study the story order:</Text>
              <View style={styles.storyBox}>
                {story.map((t, idx) => (
                  <Text key={idx} style={styles.storyLine}>{idx + 1}. {t}</Text>
                ))}
              </View>
              <Text style={styles.hint}>Memorize… switching to test soon.</Text>
            </>
          ) : null}

          {gameState === 'test' ? (
            <>
              <Text style={styles.prompt}>Tap events in the correct order:</Text>

              <View style={styles.answerBox}>
                {answer.length ? (
                  answer.map((t, idx) => (
                    <View key={idx} style={styles.answerPill}>
                      <Text style={styles.answerText}>{idx + 1}. {t}</Text>
                    </View>
                  ))
                ) : (
                  <Text style={styles.hint}>Your sequence will appear here…</Text>
                )}
              </View>

              <View style={styles.actionsRow}>
                <TouchableOpacity style={styles.secondaryBtn} activeOpacity={0.9} onPress={undo}>
                  <Text style={styles.secondaryText}>Undo</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.secondaryBtn} activeOpacity={0.9} onPress={reset}>
                  <Text style={styles.secondaryText}>Reset</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.primaryBtn, answer.length !== story.length && { opacity: 0.5 }]}
                  activeOpacity={0.9}
                  onPress={submit}
                  disabled={answer.length !== story.length}
                >
                  <Text style={styles.primaryText}>Submit</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.choiceGrid}>
                {choices.map((t) => {
                  const used = answer.includes(t)
                  return (
                    <TouchableOpacity
                      key={t}
                      style={[styles.choiceBtn, used && styles.choiceBtnUsed]}
                      activeOpacity={0.9}
                      onPress={() => onPick(t)}
                      disabled={used}
                    >
                      <Text style={[styles.choiceText, used && styles.choiceTextUsed]}>{t}</Text>
                    </TouchableOpacity>
                  )
                })}
              </View>
            </>
          ) : null}

          {gameState === 'feedback' && isCorrect != null ? (
            <View style={styles.feedbackBox}>
              <Text style={styles.feedbackTitle}>{isCorrect ? 'Correct! ✅' : 'Not quite ❌'}</Text>
              {!isCorrect ? <Text style={styles.feedbackSub}>Correct order: {story.join(' → ')}</Text> : <Text style={styles.feedbackSub}>Nice memory!</Text>}
            </View>
          ) : null}

          {gameState === 'complete' ? (
            <View style={styles.completeWrap}>
              <Text style={styles.completeTitle}>Session Complete! 🎉</Text>
              <Text style={styles.completeSubtitle}>Your score: {score}/3</Text>
              <TouchableOpacity
                style={styles.primaryBtn}
                activeOpacity={0.9}
                onPress={() => {
                  setRoundIndex(0)
                  setScore(0)
                  buildRound()
                }}
              >
                <Text style={styles.primaryText}>Play Again</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.linkBtn} activeOpacity={0.9} onPress={onExit}>
                <Text style={styles.linkText}>Back to Tasks</Text>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  container: { padding: 16 },
  card: { backgroundColor: Colors.card, borderRadius: 16, padding: 16, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 12, shadowOffset: { width: 0, height: 2 }, elevation: 3 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  round: { fontSize: 16, fontWeight: '900', color: Colors.textPrimary },
  subround: { marginTop: 2, color: Colors.textSecondary, fontWeight: '700' },
  exitBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, backgroundColor: Colors.background },
  exitText: { color: Colors.textPrimary, fontWeight: '700' },
  infoRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  infoPill: { backgroundColor: 'rgba(86, 204, 242, 0.10)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
  infoText: { color: Colors.navEnd, fontWeight: '800' },
  prompt: { color: Colors.textPrimary, marginBottom: 10, fontWeight: '800' },
  storyBox: { borderWidth: 1, borderColor: Colors.border, borderRadius: 14, padding: 12, backgroundColor: '#fff', marginBottom: 10 },
  storyLine: { color: Colors.textPrimary, fontWeight: '700', marginBottom: 6 },
  hint: { color: Colors.textSecondary, fontWeight: '700', textAlign: 'center', marginBottom: 10 },
  answerBox: { borderWidth: 1, borderColor: Colors.border, borderRadius: 14, padding: 12, backgroundColor: '#fff', marginBottom: 10 },
  answerPill: { backgroundColor: '#E7FBF2', borderRadius: 12, paddingVertical: 10, paddingHorizontal: 10, marginBottom: 8 },
  answerText: { color: Colors.navEnd, fontWeight: '800' },
  actionsRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  secondaryBtn: { flex: 1, backgroundColor: Colors.background, paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
  secondaryText: { color: Colors.textPrimary, fontWeight: '900' },
  primaryBtn: { flex: 1, backgroundColor: Colors.navEnd, paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
  primaryText: { color: '#fff', fontWeight: '900' },
  choiceGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between' },
  choiceBtn: { width: '48%', borderWidth: 1, borderColor: Colors.border, borderRadius: 14, backgroundColor: '#fff', paddingVertical: 12, paddingHorizontal: 10 },
  choiceBtnUsed: { backgroundColor: '#F3F4F6' },
  choiceText: { color: Colors.textPrimary, fontWeight: '800', textAlign: 'center' },
  choiceTextUsed: { color: Colors.textSecondary },
  feedbackBox: { alignItems: 'center', paddingVertical: 12 },
  feedbackTitle: { fontSize: 18, fontWeight: '900', color: Colors.textPrimary, marginBottom: 6 },
  feedbackSub: { color: Colors.textSecondary, fontWeight: '700', textAlign: 'center' },
  completeWrap: { alignItems: 'center', paddingVertical: 20 },
  completeTitle: { fontSize: 20, fontWeight: '900', color: Colors.textPrimary, marginBottom: 8 },
  completeSubtitle: { color: Colors.textSecondary, marginBottom: 16, fontWeight: '700' },
  linkBtn: { marginTop: 10, paddingVertical: 10 },
  linkText: { color: Colors.textSecondary, fontWeight: '800' },
})
