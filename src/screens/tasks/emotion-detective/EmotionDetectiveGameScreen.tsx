import React, { useEffect, useMemo } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native'
import { Colors } from '../../../theme/colors'
import { useNavigation, useRoute } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'
import { useAppDispatch, useAppSelector } from '../../../store/Store'
import { answerEmotion, scorePercent, selectEmotionDetective, startEmotionDetective, type Difficulty } from '../../../store/slices/emotionDetectiveSlice'

export default function EmotionDetectiveGameScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const route = useRoute<any>()
  const dispatch = useAppDispatch()
  const st = useAppSelector(selectEmotionDetective)

  const difficulty: Difficulty = route.params?.difficulty ?? st.difficulty

  useEffect(() => {
    if (st.status === 'idle') {
      dispatch(startEmotionDetective({ difficulty }))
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

      navigation.replace('EmotionDetectiveResult', {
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

  const q = st.questions[st.currentIndex]

  const progress = useMemo(() => {
    const total = st.totalQuestions || 1
    return `${Math.min(total, st.currentIndex + 1)}/${total}`
  }, [st.currentIndex, st.totalQuestions])

  const onAnswer = (choice: string) => {
    dispatch(answerEmotion(choice))
  }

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

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Emotion Recognition</Text>
          <Text style={styles.progress}>Question {progress}</Text>

          <Text style={styles.question}>What emotion does this face show?</Text>
          <Text style={styles.emoji}>{q.emoji}</Text>

          <View style={styles.optionsWrap}>
            {q.options.map((opt) => (
              <TouchableOpacity
                key={opt}
                style={styles.optionBtn}
                activeOpacity={0.85}
                onPress={() => onAnswer(opt)}
              >
                <Text style={styles.optionText}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.score}>Score: {st.correct}/{st.attempts}</Text>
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
  question: { color: Colors.textPrimary, fontWeight: '700', textAlign: 'center', marginBottom: 10 },
  emoji: { fontSize: 84, textAlign: 'center', marginBottom: 14 },
  optionsWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10 },
  optionBtn: {
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#fff',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 14,
    width: '48%',
  },
  optionText: { color: Colors.textPrimary, fontWeight: '700', textAlign: 'center' },
  score: { marginTop: 14, color: Colors.textSecondary, fontWeight: '700', textAlign: 'center' },
  loading: { color: Colors.textSecondary, textAlign: 'center' },
})
