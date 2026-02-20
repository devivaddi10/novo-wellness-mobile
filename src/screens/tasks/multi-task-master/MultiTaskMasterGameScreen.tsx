import React, { useEffect, useMemo } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native'
import { Colors } from '../../../theme/colors'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'
import { useAppDispatch, useAppSelector } from '../../../store/Store'
import {
  selectMultiTaskMaster,
  selectColor,
  selectSum,
  startMultiTask,
  submitMultiTaskAnswer,
} from '../../../store/slices/multiTaskMasterSlice'

const colorToHex = {
  red: '#EF4444',
  green: '#22C55E',
  blue: '#3B82F6',
  yellow: '#F59E0B',
} as const

const colorLabel = {
  red: 'Red',
  green: 'Green',
  blue: 'Blue',
  yellow: 'Yellow',
} as const

export default function MultiTaskMasterGameScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const dispatch = useAppDispatch()
  const st = useAppSelector(selectMultiTaskMaster)

  useEffect(() => {
    if (st.status === 'idle') {
      dispatch(startMultiTask(st.difficulty))
    }
  }, [dispatch, st.difficulty, st.status])

  useEffect(() => {
    if (st.status === 'completed') {
      navigation.replace('MultiTaskMasterResult')
    }
  }, [navigation, st.status])

  const round = st.rounds[st.currentIndex]

  const progress = useMemo(() => {
    const total = st.totalRounds || 1
    return `${Math.min(total, st.currentIndex + 1)}/${total}`
  }, [st.currentIndex, st.totalRounds])

  const canSubmit = typeof st.selectedColor !== 'undefined' && typeof st.selectedSum !== 'undefined'

  if (!round) {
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
          <Text style={styles.title}>Multi-task Master</Text>
          <Text style={styles.progress}>Round {progress}</Text>

          <View style={styles.panel}>
            <Text style={styles.panelTitle}>Task 1: Choose the color</Text>
            <Text style={styles.colorPrompt}>{round.colorPrompt}</Text>
            <View style={styles.row}>
              {round.colorOptions.map((c) => {
                const active = st.selectedColor === c
                return (
                  <TouchableOpacity
                    key={c}
                    style={[styles.chip, active && styles.chipActive, { borderColor: colorToHex[c] }]}
                    onPress={() => dispatch(selectColor(c))}
                    activeOpacity={0.85}
                  >
                    <Text style={[styles.chipText, active && { color: '#fff' }]}>{colorLabel[c]}</Text>
                  </TouchableOpacity>
                )
              })}
            </View>
          </View>

          <View style={styles.panel}>
            <Text style={styles.panelTitle}>Task 2: Solve the math</Text>
            <Text style={styles.mathPrompt}>
              {round.a} + {round.b} = ?
            </Text>
            <View style={styles.row}>
              {round.sumOptions.map((v) => {
                const active = st.selectedSum === v
                return (
                  <TouchableOpacity
                    key={v}
                    style={[styles.chip, active && styles.chipActivePurple]}
                    onPress={() => dispatch(selectSum(v))}
                    activeOpacity={0.85}
                  >
                    <Text style={[styles.chipText, active && { color: '#fff' }]}>{v}</Text>
                  </TouchableOpacity>
                )
              })}
            </View>
          </View>

          <TouchableOpacity
            style={[styles.submitBtn, !canSubmit && styles.submitBtnDisabled]}
            disabled={!canSubmit}
            onPress={() => dispatch(submitMultiTaskAnswer())}
            activeOpacity={0.85}
          >
            <Text style={styles.submitText}>Submit</Text>
          </TouchableOpacity>

          <Text style={styles.score}>Score: {st.correct}/{st.attempts}</Text>

          <TouchableOpacity style={styles.exitBtn} onPress={() => navigation.navigate('CognitiveTasksHome')}>
            <Text style={styles.exitText}>Exit</Text>
          </TouchableOpacity>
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
  progress: { color: Colors.textSecondary, fontWeight: '700', marginBottom: 12 },
  panel: { backgroundColor: 'rgba(86, 204, 242, 0.10)', borderRadius: 14, padding: 14, marginBottom: 12 },
  panelTitle: { color: Colors.textPrimary, fontWeight: '800', marginBottom: 8 },
  colorPrompt: { textAlign: 'center', fontSize: 20, fontWeight: '900', color: Colors.textPrimary, marginBottom: 10 },
  mathPrompt: { textAlign: 'center', fontSize: 18, fontWeight: '900', color: Colors.textPrimary, marginBottom: 10 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#fff',
    minWidth: 72,
    alignItems: 'center',
  },
  chipActive: { backgroundColor: Colors.textPrimary, borderColor: Colors.textPrimary },
  chipActivePurple: { backgroundColor: Colors.navEnd, borderColor: Colors.navEnd },
  chipText: { color: Colors.textPrimary, fontWeight: '800' },
  submitBtn: { marginTop: 4, backgroundColor: Colors.navEnd, borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  submitBtnDisabled: { opacity: 0.5 },
  submitText: { color: '#fff', fontWeight: '800' },
  score: { marginTop: 12, color: Colors.textSecondary, fontWeight: '700', textAlign: 'center' },
  exitBtn: { marginTop: 10, alignItems: 'center', paddingVertical: 10 },
  exitText: { color: Colors.textSecondary, fontWeight: '700' },
  loading: { color: Colors.textSecondary, textAlign: 'center' },
})
