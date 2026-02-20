import React, { useEffect, useMemo, useRef } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native'
import { Colors } from '../../../theme/colors'
import { useNavigation, useRoute } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'
import { useAppDispatch, useAppSelector } from '../../../store/Store'
import { advanceLogic, answerLogic, scorePercent, selectLogicPuzzle, startLogicPuzzle, type Difficulty } from '../../../store/slices/logicPuzzleSlice'

export default function LogicPuzzleGameScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const route = useRoute<any>()
  const dispatch = useAppDispatch()
  const st = useAppSelector(selectLogicPuzzle)

  const difficulty: Difficulty = route.params?.difficulty ?? st.difficulty
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (st.status === 'idle') {
      dispatch(startLogicPuzzle({ difficulty }))
    }
  }, [difficulty, dispatch, st.status])

  useEffect(() => {
    if (st.status === 'completed') {
      const total = st.totalQuestions || st.questions.length || 0
      const correct = st.correct
      const accuracyPct = scorePercent(correct, total)
      const totalReactionMs = st.reactionTimesMs.reduce((acc, v) => acc + v, 0)
      const avgReactionMs = st.reactionTimesMs.length > 0 ? Math.round(totalReactionMs / st.reactionTimesMs.length) : 0
      const points = accuracyPct

      navigation.replace('LogicPuzzleResult', {
        summary: {
          difficulty,
          totalQuestions: total,
          correct,
          accuracyPct,
          avgReactionMs,
          points,
        },
      })
    }
  }, [difficulty, navigation, st.correct, st.questions.length, st.reactionTimesMs, st.status, st.totalQuestions])

  useEffect(() => {
    if (st.status !== 'in_progress') return
    if (st.phase !== 'feedback') return

    if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current)
    advanceTimerRef.current = setTimeout(() => {
      dispatch(advanceLogic())
    }, 3000)

    return () => {
      if (advanceTimerRef.current) {
        clearTimeout(advanceTimerRef.current)
        advanceTimerRef.current = null
      }
    }
  }, [dispatch, st.phase, st.status])

  const q = st.questions[st.currentIndex]

  const progress = useMemo(() => {
    const total = st.totalQuestions || 1
    return `${Math.min(total, st.currentIndex + 1)}/${total}`
  }, [st.currentIndex, st.totalQuestions])

  if (!q) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
        <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
        <View style={styles.container}>
          <Text style={styles.loading}>Preparing…</Text>
        </View>
      </SafeAreaView>
    )
  }

  const showFeedback = st.phase === 'feedback'
  const selectedIdx = st.lastSelectedIndex
  const isCorrect = st.lastWasCorrect

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Logic Puzzle Quest</Text>
          <Text style={styles.progress}>Question {progress}</Text>

          <View style={styles.promptBox}>
            <Text style={styles.prompt}>{q.prompt}</Text>
          </View>

          {showFeedback ? (
            <View style={[styles.feedbackBox, isCorrect ? styles.feedbackCorrect : styles.feedbackWrong]}>
              <Text style={styles.feedbackTitle}>{isCorrect ? 'Correct!' : 'Incorrect'}</Text>
              <Text style={styles.feedbackBody}>Explanation: {q.explanation}</Text>
              {!isCorrect ? (
                <Text style={styles.feedbackBody}>Correct answer: {q.options[q.correctIndex]}</Text>
              ) : null}
            </View>
          ) : null}

          <View style={styles.optionsWrap}>
            {q.options.map((opt, idx) => (
              <TouchableOpacity
                key={idx}
                style={[
                  styles.optionBtn,
                  showFeedback && selectedIdx === idx ? (isCorrect ? styles.optionSelectedCorrect : styles.optionSelectedWrong) : null,
                ]}
                activeOpacity={0.85}
                onPress={() => dispatch(answerLogic(idx))}
                disabled={showFeedback}
              >
                <Text style={styles.optionText}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.score}>
            Score: {st.correct}/{st.attempts}
          </Text>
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
  title: { fontSize: 18, fontWeight: '800', color: Colors.textPrimary, marginBottom: 4 },
  progress: { color: Colors.textSecondary, marginBottom: 12, fontWeight: '600' },
  promptBox: { backgroundColor: 'rgba(86, 204, 242, 0.10)', borderRadius: 14, padding: 14, marginBottom: 14 },
  prompt: { color: Colors.textPrimary, fontWeight: '700' },
  feedbackBox: { borderWidth: 2, borderRadius: 14, padding: 12, marginBottom: 12 },
  feedbackCorrect: { backgroundColor: '#DCFCE7', borderColor: '#22C55E' },
  feedbackWrong: { backgroundColor: '#FEE2E2', borderColor: '#EF4444' },
  feedbackTitle: { fontWeight: '900', color: Colors.textPrimary, marginBottom: 6 },
  feedbackBody: { color: Colors.textSecondary, fontWeight: '600', marginBottom: 4 },
  optionsWrap: { gap: 10 },
  optionBtn: {
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#fff',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 14,
  },
  optionSelectedCorrect: { borderColor: '#22C55E', backgroundColor: '#ECFDF5' },
  optionSelectedWrong: { borderColor: '#EF4444', backgroundColor: '#FEF2F2' },
  optionText: { color: Colors.textPrimary, fontWeight: '700', textAlign: 'center' },
  score: { marginTop: 14, color: Colors.textSecondary, fontWeight: '700', textAlign: 'center' },
  loading: { color: Colors.textSecondary, textAlign: 'center' },
})
