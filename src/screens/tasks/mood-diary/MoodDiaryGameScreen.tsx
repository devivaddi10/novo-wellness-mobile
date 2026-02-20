import React, { useEffect, useMemo } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, TextInput, ScrollView } from 'react-native'
import { Colors } from '../../../theme/colors'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'
import { useAppDispatch, useAppSelector } from '../../../store/Store'
import {
  MOOD_TRACKER_EMOTIONS,
  getMoodTrackerQuestionText,
  nextMoodStep,
  selectMoodDiary,
  setMoodEmotion,
  setMoodNote,
  startMoodDiary,
} from '../../../store/slices/moodDiarySlice'

export default function MoodDiaryGameScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const dispatch = useAppDispatch()
  const st = useAppSelector(selectMoodDiary)

  useEffect(() => {
    if (st.status === 'idle') {
      dispatch(startMoodDiary(st.difficulty))
    }
  }, [dispatch, st.difficulty, st.status])

  useEffect(() => {
    if (st.status === 'completed') {
      navigation.replace('MoodDiaryResult')
    }
  }, [navigation, st.status])

  const progress = useMemo(() => {
    const total = st.totalQuestions || 1
    return `${Math.min(total, st.currentIndex + 1)}/${total}`
  }, [st.currentIndex, st.totalQuestions])

  const questionText = useMemo(() => {
    const qid = st.questionIds[st.currentIndex]
    if (!qid) return 'Preparing…'
    return getMoodTrackerQuestionText(qid)
  }, [st.currentIndex, st.questionIds])

  const nextDisabled = !st.selectedEmotionId

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Mood Tracker</Text>
          <Text style={styles.progress}>Question {progress}</Text>

          <View style={styles.stepBox}>
            <Text style={styles.label}>{questionText}</Text>

            <View style={styles.emotionsGrid}>
              {MOOD_TRACKER_EMOTIONS.map((e) => {
                const active = st.selectedEmotionId === e.id
                return (
                  <TouchableOpacity
                    key={e.id}
                    style={[styles.emotionBtn, active && styles.emotionBtnActive]}
                    activeOpacity={0.85}
                    onPress={() => dispatch(setMoodEmotion(e.id))}
                  >
                    <Text style={styles.emotionEmoji}>{e.emoji}</Text>
                    <Text style={[styles.emotionLabel, active && styles.emotionLabelActive]}>{e.label}</Text>
                  </TouchableOpacity>
                )
              })}
            </View>

            <Text style={styles.noteLabel}>Optional note</Text>
            <TextInput
              value={st.note}
              onChangeText={(t) => dispatch(setMoodNote(t))}
              placeholder="What’s on your mind?"
              placeholderTextColor={Colors.textSecondary}
              style={styles.input}
              multiline
            />
          </View>

          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={[styles.primaryBtn, nextDisabled && styles.primaryBtnDisabled]}
              disabled={nextDisabled}
              onPress={() => dispatch(nextMoodStep())}
              activeOpacity={0.9}
            >
              <Text style={styles.primaryText}>{st.currentIndex + 1 >= st.totalQuestions ? 'Finish' : 'Next'}</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.exitBtn} onPress={() => navigation.navigate('CognitiveTasksHome')}>
            <Text style={styles.exitText}>Exit</Text>
          </TouchableOpacity>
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
  title: { fontSize: 18, fontWeight: '800', color: Colors.textPrimary, marginBottom: 4 },
  progress: { color: Colors.textSecondary, fontWeight: '700', marginBottom: 12 },
  stepBox: { backgroundColor: 'rgba(86, 204, 242, 0.10)', borderRadius: 14, padding: 14, marginBottom: 14 },
  label: { color: Colors.textPrimary, fontWeight: '800', marginBottom: 10 },
  emotionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between', marginBottom: 12 },
  emotionBtn: {
    width: '48%',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  emotionBtnActive: { borderColor: Colors.navEnd, backgroundColor: 'rgba(86, 204, 242, 0.10)' },
  emotionEmoji: { fontSize: 22, marginBottom: 4 },
  emotionLabel: { color: Colors.textPrimary, fontWeight: '800' },
  emotionLabelActive: { color: Colors.navEnd },
  noteLabel: { color: Colors.textPrimary, fontWeight: '800', marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: Colors.textPrimary,
    minHeight: 84,
    textAlignVertical: 'top',
  },
  actionsRow: { flexDirection: 'row', gap: 10 },
  primaryBtn: { flex: 1, backgroundColor: Colors.navEnd, paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  primaryBtnDisabled: { opacity: 0.5 },
  primaryText: { color: '#fff', fontWeight: '800' },
  exitBtn: { marginTop: 14, alignItems: 'center', paddingVertical: 10 },
  exitText: { color: Colors.textSecondary, fontWeight: '700' },
})
