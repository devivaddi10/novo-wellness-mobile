import React, { useEffect, useMemo, useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native'
import { Colors } from '../../../theme/colors'
import { useNavigation, useRoute } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'
import { useAppDispatch, useAppSelector } from '../../../store/Store'
import { answerStroop, endStroop, getStroopLevel, selectColorHex, selectStroop, startStroop, timeoutStroop, type StroopColorKey } from '../../../store/slices/stroopSlice'

const StroopGameScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const route = useRoute<any>()
  const dispatch = useAppDispatch()
  const st = useAppSelector(selectStroop)

  const levelId: number = route.params?.levelId ?? 1
  const level = useMemo(() => getStroopLevel(levelId), [levelId])
  const [timeLeftMs, setTimeLeftMs] = useState<number>(Math.round(level.timePerTrialSec * 1000))
  const timeoutFiredForTrial = useRef<number | null>(null)

  useEffect(() => {
    if (st.status === 'idle') dispatch(startStroop({ levelId }))
  }, [dispatch, levelId, st.status])

  useEffect(() => {
    if (st.status !== 'in_progress') return
    if (!st.trialStartedAtMs) return

    timeoutFiredForTrial.current = null
    setTimeLeftMs(Math.round(level.timePerTrialSec * 1000))

    const intervalId = setInterval(() => {
      const now = Date.now()
      const elapsed = Math.max(0, now - st.trialStartedAtMs!)
      const left = Math.max(0, Math.round(level.timePerTrialSec * 1000 - elapsed))
      setTimeLeftMs(left)

      if (left <= 0) {
        if (timeoutFiredForTrial.current !== st.trialIndex) {
          timeoutFiredForTrial.current = st.trialIndex
          dispatch(timeoutStroop())
        }
      }
    }, 100)

    return () => clearInterval(intervalId)
  }, [dispatch, level.timePerTrialSec, st.status, st.trialIndex, st.trialStartedAtMs])

  useEffect(() => {
    if (st.status === 'completed') {
      const totalTrials = st.totalTrials || level.trials
      const correct = st.correct
      const incorrect = st.incorrect
      const accuracyPct = totalTrials > 0 ? Math.round((correct / totalTrials) * 100) : 0
      const totalReactionMs = st.reactionTimesMs.reduce((acc, v) => acc + v, 0)
      const avgReactionMs = st.reactionTimesMs.length > 0 ? Math.round(totalReactionMs / st.reactionTimesMs.length) : 0
      const totalTimeSec = Math.round(totalReactionMs / 100) / 10
      const points = correct * 2

      navigation.replace('StroopResult', {
        summary: {
          levelId: level.id,
          levelName: level.name,
          totalTrials,
          correct,
          incorrect,
          accuracyPct,
          avgReactionMs,
          totalTimeSec,
          points,
        },
      })
    }
  }, [level.id, level.name, level.trials, navigation, st.correct, st.incorrect, st.reactionTimesMs, st.status, st.totalTrials])

  const trialIndex = st.trialIndex || 1
  const totalTrials = st.totalTrials || level.trials
  const progressPct = Math.min(100, Math.max(0, Math.round((trialIndex / totalTrials) * 100)))

  const timerPct = Math.min(100, Math.max(0, Math.round((timeLeftMs / (level.timePerTrialSec * 1000)) * 100)))

  const stimulusText = useMemo(() => {
    if (!st.currentTrial) return ''
    return st.currentTrial.word.toUpperCase()
  }, [st.currentTrial])

  const stimulusColor = useMemo(() => {
    if (!st.currentTrial) return Colors.textPrimary
    return selectColorHex(st.currentTrial.ink)
  }, [st.currentTrial])

  const attempts = st.reactionTimesMs.length

  const onAnswer = (key: StroopColorKey) => {
    dispatch(answerStroop(key))
  }

  const colorButtons = useMemo(() => {
    const buttons = level.colors
    const rows: Array<Array<StroopColorKey>> = []
    for (let i = 0; i < buttons.length; i += 3) rows.push(buttons.slice(i, i + 3))
    return rows
  }, [level.colors])

  const labelFor = (k: StroopColorKey) => k.charAt(0).toUpperCase() + k.slice(1)

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.trialTitle}>
            Stroop Test - Trial {trialIndex}/{totalTrials}
          </Text>
          <View style={styles.progressBarBackground}>
            <View style={[styles.progressBarFill, { width: `${progressPct}%` }]} />
          </View>

          <View style={styles.timerRow}>
            <Text style={styles.timerText}>{(timeLeftMs / 1000).toFixed(1)}s</Text>
            <View style={styles.timerBarBackground}>
              <View style={[styles.timerBarFill, { width: `${timerPct}%` }]} />
            </View>
          </View>

          <Text style={styles.question}>What color is this word?</Text>
          <Text style={[styles.stimulus, { color: stimulusColor }]}>{stimulusText}</Text>

          {colorButtons.map((row, idx) => (
            <View key={idx} style={styles.optionsRow}>
              {row.map((key) => (
                <TouchableOpacity
                  key={key}
                  style={[styles.optionButton, { backgroundColor: selectColorHex(key) }]}
                  activeOpacity={0.85}
                  onPress={() => onAnswer(key)}
                >
                  <Text style={styles.optionText}>{labelFor(key)}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}

          <Text style={styles.scoreLabel}>
            Score: {st.correct}/{attempts}
          </Text>

          <TouchableOpacity
            style={styles.endButton}
            activeOpacity={0.85}
            onPress={() => {
              dispatch(endStroop())
              const totalTrials2 = st.totalTrials || level.trials
              const correct2 = st.correct
              const incorrect2 = st.incorrect
              const accuracyPct2 = totalTrials2 > 0 ? Math.round((correct2 / totalTrials2) * 100) : 0
              const totalReactionMs2 = st.reactionTimesMs.reduce((acc, v) => acc + v, 0)
              const avgReactionMs2 = st.reactionTimesMs.length > 0 ? Math.round(totalReactionMs2 / st.reactionTimesMs.length) : 0
              const totalTimeSec2 = Math.round(totalReactionMs2 / 100) / 10
              const points2 = correct2 * 2

              navigation.replace('StroopResult', {
                summary: {
                  levelId: level.id,
                  levelName: level.name,
                  totalTrials: totalTrials2,
                  correct: correct2,
                  incorrect: incorrect2,
                  accuracyPct: accuracyPct2,
                  avgReactionMs: avgReactionMs2,
                  totalTimeSec: totalTimeSec2,
                  points: points2,
                },
              })
            }}
          >
            <Text style={styles.endButtonText}>End Test & View Result</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  trialTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  progressBarBackground: {
    height: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(86, 204, 242, 0.10)',
    marginBottom: 24,
  },
  progressBarFill: {
    width: '5%',
    height: '100%',
    borderRadius: 999,
    backgroundColor: Colors.navEnd,
  },
  timerRow: {
    marginTop: -12,
    marginBottom: 18,
  },
  timerText: {
    textAlign: 'center',
    color: Colors.textSecondary,
    marginBottom: 6,
    fontWeight: '600',
  },
  timerBarBackground: {
    height: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(86, 204, 242, 0.10)',
  },
  timerBarFill: {
    width: '100%',
    height: '100%',
    borderRadius: 999,
    backgroundColor: Colors.navEnd,
  },
  question: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: 16,
  },
  stimulus: {
    fontSize: 40,
    fontWeight: '800',
    color: '#FBBF24',
    textAlign: 'center',
    marginBottom: 24,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  optionButton: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  optionText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  scoreLabel: {
    marginTop: 8,
    textAlign: 'center',
    color: Colors.textSecondary,
  },
  endButton: {
    marginTop: 16,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: Colors.navEnd,
    alignItems: 'center',
  },
  endButtonText: {
    color: '#fff',
    fontWeight: '700',
  },
})

export default StroopGameScreen
