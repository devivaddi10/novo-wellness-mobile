import React, { useEffect, useMemo, useRef } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, ScrollView } from 'react-native'
import { Colors } from '../../../theme/colors'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'
import { useAppDispatch, useAppSelector } from '../../../store/Store'
import { answerEmpathy, nextEmpathyScenario, selectEmpathyRolePlay, startEmpathyRolePlay } from '../../../store/slices/empathyRolePlaySlice'

export default function EmpathyRolePlayGameScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const dispatch = useAppDispatch()
  const st = useAppSelector(selectEmpathyRolePlay)
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const advanceDelayMs = useMemo(() => {
    if (st.difficulty === 'easy') return 6500
    if (st.difficulty === 'hard') return 4500
    return 5500
  }, [st.difficulty])

  useEffect(() => {
    if (st.status === 'idle') {
      dispatch(startEmpathyRolePlay(st.difficulty))
    }
  }, [dispatch, st.difficulty, st.status])

  useEffect(() => {
    if (st.status === 'completed') {
      navigation.replace('EmpathyRolePlayResult')
    }
  }, [navigation, st.status])

  useEffect(() => {
    if (st.status !== 'in_progress') return
    if (!st.selectedResponseText) return

    if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current)
    advanceTimerRef.current = setTimeout(() => {
      dispatch(nextEmpathyScenario())
    }, advanceDelayMs)

    return () => {
      if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current)
      advanceTimerRef.current = null
    }
  }, [advanceDelayMs, dispatch, st.selectedResponseText, st.status])

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current)
      advanceTimerRef.current = null
    }
  }, [])

  const scenario = st.scenarios[st.currentIndex]

  const progress = useMemo(() => {
    const total = st.totalScenarios || 1
    return {
      label: `${Math.min(total, st.currentIndex + 1)}/${total}`,
      percent: Math.round((Math.min(total, st.currentIndex + 1) / total) * 100),
    }
  }, [st.currentIndex, st.totalScenarios])

  if (!scenario) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
        <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
        <View style={styles.container}>
          <Text style={styles.loading}>Preparing…</Text>
        </View>
      </SafeAreaView>
    )
  }

  const selectedResponse = st.selectedResponseText
    ? scenario.responses.find((r) => r.text === st.selectedResponseText)
    : undefined

  const advanceDelaySecLabel = Math.max(1, Math.round(advanceDelayMs / 1000))

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{scenario.title}</Text>
              <Text style={styles.progress}>Question {progress.label}</Text>
            </View>
            <View style={styles.progressPill}>
              <Text style={styles.progressPillText}>{progress.percent}%</Text>
            </View>
          </View>

          <View style={styles.promptBox}>
            <View style={styles.emotionRow}>
              <Text style={styles.emotionIcon}>{scenario.emotion.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.sectionTitle}>Situation</Text>
                <Text style={styles.emotionLabel}>{scenario.emotion.label}</Text>
              </View>
            </View>
            <Text style={styles.prompt}>{scenario.situation}</Text>
          </View>

          {selectedResponse && (
            <View
              style={[
                styles.feedbackBox,
                selectedResponse.type === 'best'
                  ? styles.feedbackBest
                  : selectedResponse.type === 'good'
                    ? styles.feedbackGood
                    : selectedResponse.type === 'neutral'
                      ? styles.feedbackNeutral
                      : styles.feedbackPoor,
              ]}
            >
              <Text style={styles.feedbackTitle}>
                {selectedResponse.type === 'best'
                  ? 'Excellent choice'
                  : selectedResponse.type === 'good'
                    ? 'Good response'
                    : selectedResponse.type === 'neutral'
                      ? 'Consider this'
                      : "Let's reflect"}
              </Text>
              <Text style={styles.feedbackBody}>{selectedResponse.feedback}</Text>

              <View style={styles.feedbackDivider} />

              <View style={styles.explainBlock}>
                <Text style={styles.explainTitle}>Why empathy matters here</Text>
                <Text style={styles.explainText}>{scenario.correctExplanation}</Text>
              </View>

              <View style={styles.explainBlock}>
                <Text style={styles.tipTitle}>Tip</Text>
                <Text style={styles.tipText}>{scenario.tip}</Text>
              </View>

              {selectedResponse.type !== 'best' && (
                <View style={styles.explainBlock}>
                  <Text style={styles.altTitle}>Another way you could respond</Text>
                  <Text style={styles.altText}>“{scenario.correctAnswer}”</Text>
                </View>
              )}

              <Text style={styles.advanceHint}>Next question in {advanceDelaySecLabel} seconds…</Text>
            </View>
          )}

          {!selectedResponse && (
            <View style={styles.optionsWrap}>
              <Text style={styles.sectionTitle}>How would you respond?</Text>
              {scenario.responses.map((opt, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={styles.optionBtn}
                  activeOpacity={0.85}
                  onPress={() => dispatch(answerEmpathy(opt.text))}
                >
                  <Text style={styles.optionText}>“{opt.text}”</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <Text style={styles.score}>Points: {st.points}</Text>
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
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  title: { fontSize: 18, fontWeight: '900', color: Colors.textPrimary, marginBottom: 2 },
  progress: { color: Colors.textSecondary, fontWeight: '700' },
  progressPill: { backgroundColor: 'rgba(86, 204, 242, 0.10)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999 },
  progressPillText: { color: Colors.navEnd, fontWeight: '900' },
  promptBox: { backgroundColor: 'rgba(86, 204, 242, 0.10)', borderRadius: 14, padding: 14, marginBottom: 14 },
  emotionRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  emotionIcon: { fontSize: 36, marginRight: 10 },
  emotionLabel: { color: Colors.textSecondary, fontWeight: '800' },
  prompt: { color: Colors.textPrimary, fontWeight: '700', marginTop: 4 },
  sectionTitle: { color: Colors.textPrimary, fontWeight: '900' },
  optionsWrap: { gap: 10 },
  optionBtn: {
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#fff',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 14,
  },
  optionText: { color: Colors.textPrimary, fontWeight: '700', textAlign: 'center' },
  score: { marginTop: 14, color: Colors.textSecondary, fontWeight: '700', textAlign: 'center' },
  loading: { color: Colors.textSecondary, textAlign: 'center' },

  feedbackBox: { borderRadius: 14, padding: 14, borderWidth: 1 },
  feedbackBest: { backgroundColor: '#ECFDF5', borderColor: '#34D399' },
  feedbackGood: { backgroundColor: '#EFF6FF', borderColor: '#60A5FA' },
  feedbackNeutral: { backgroundColor: '#FFFBEB', borderColor: '#FBBF24' },
  feedbackPoor: { backgroundColor: '#FFF7ED', borderColor: '#FB923C' },
  feedbackTitle: { color: Colors.textPrimary, fontWeight: '900', marginBottom: 6 },
  feedbackBody: { color: Colors.textPrimary, fontWeight: '700' },
  feedbackDivider: { height: 1, backgroundColor: 'rgba(0,0,0,0.08)', marginVertical: 12 },
  explainBlock: { marginBottom: 10 },
  explainTitle: { color: Colors.navEnd, fontWeight: '900', marginBottom: 4 },
  explainText: { color: Colors.textPrimary, fontWeight: '700' },
  tipTitle: { color: Colors.navEnd, fontWeight: '900', marginBottom: 4 },
  tipText: { color: Colors.textPrimary, fontWeight: '700' },
  altTitle: { color: '#15803D', fontWeight: '900', marginBottom: 4 },
  altText: { color: Colors.textPrimary, fontWeight: '700', fontStyle: 'italic' },
  advanceHint: { marginTop: 6, color: Colors.textSecondary, fontWeight: '700', textAlign: 'center' },
})
