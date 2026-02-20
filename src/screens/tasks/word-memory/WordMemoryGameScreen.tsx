import React, { useEffect, useMemo, useRef, useState } from 'react'
import { View, Text, StyleSheet, TextInput, TouchableOpacity, StatusBar } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Colors } from '../../../theme/colors'
import { useAppDispatch, useAppSelector } from '../../../store/Store'
import {
  advanceWordMemoryDisplay,
  exitWordMemory,
  getDisplayTimeMs,
  selectWordMemory,
  selectWordMemoryLevel,
  startWordMemory,
  submitWordMemoryAnswer,
  tickWordMemoryCountdown,
  tickWordMemoryRecall,
} from '../../../store/slices/wordMemorySlice'
import { useNavigation, useRoute } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function WordMemoryGameScreen() {
  const nav = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const route = useRoute<any>()
  const dispatch = useAppDispatch()
  const wm = useAppSelector(selectWordMemory)
  const lv = useAppSelector(selectWordMemoryLevel)
  const [entry, setEntry] = useState('')
  const autoSubmittedRef = useRef(false)

  useEffect(() => {
    const levelId: number = route.params?.levelId ?? wm.levelId ?? 1

    if (wm.status === 'idle' || wm.levelId !== levelId) {
      dispatch(startWordMemory({ levelId, mode: 'classic', category: 'general', startedAtMs: Date.now() }))
      setEntry('')
      autoSubmittedRef.current = false
    }
  }, [dispatch, route.params, wm.levelId, wm.status])

  useEffect(() => {
    if (wm.status !== 'in_progress') return
    if (wm.phase !== 'countdown') return
    const id = setInterval(() => dispatch(tickWordMemoryCountdown()), 1000)
    return () => clearInterval(id)
  }, [dispatch, wm.phase, wm.status])

  useEffect(() => {
    if (wm.status !== 'in_progress') return
    if (wm.phase !== 'display') return
    const delay = getDisplayTimeMs(wm.levelId, wm.mode)
    const t = setTimeout(() => dispatch(advanceWordMemoryDisplay()), delay)
    return () => clearTimeout(t)
  }, [dispatch, wm.displayIdx, wm.levelId, wm.mode, wm.phase, wm.sequence.length, wm.status])

  useEffect(() => {
    if (wm.status !== 'in_progress') return
    if (wm.phase !== 'recall') return
    const id = setInterval(() => dispatch(tickWordMemoryRecall()), 1000)
    return () => clearInterval(id)
  }, [dispatch, wm.phase, wm.status])

  useEffect(() => {
    if (wm.status !== 'in_progress') return
    if (wm.phase !== 'recall') return
    if (wm.recallTimeSec == null) return
    if (wm.recallTimeSec > 0) return
    if (autoSubmittedRef.current) return

    autoSubmittedRef.current = true
    const timeMs = wm.startedAtMs ? Date.now() - wm.startedAtMs : 0
    dispatch(submitWordMemoryAnswer({ answer: entry, timeMs }))
  }, [dispatch, entry, wm.phase, wm.recallTimeSec, wm.startedAtMs, wm.status])

  useEffect(() => {
    if (wm.status === 'completed' && wm.lastSummary) {
      nav.replace('WordMemoryResult', { summary: wm.lastSummary })
    }
  }, [nav, wm.lastSummary, wm.status])

  const onSubmit = () => {
    if (wm.status !== 'in_progress') return
    if (wm.phase !== 'recall') return
    if (!entry.trim()) return
    const timeMs = wm.startedAtMs ? Date.now() - wm.startedAtMs : 0
    dispatch(submitWordMemoryAnswer({ answer: entry, timeMs }))
  }

  const onExit = () => {
    dispatch(exitWordMemory())
    nav.navigate('CognitiveTasksHome')
  }

  const displayWord = useMemo(() => {
    if (wm.phase !== 'display') return ''
    if (wm.displayIdx >= wm.sequence.length) return ''
    return wm.sequence[wm.displayIdx] ?? ''
  }, [wm.displayIdx, wm.phase, wm.sequence])

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.round}>{lv.name}</Text>
          <TouchableOpacity onPress={onExit} style={styles.exitBtn}>
            <Text style={styles.exitText}>Exit</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoPill}><Text style={styles.infoText}>Level {wm.levelId}</Text></View>
        </View>

        {wm.phase === 'countdown' ? (
          <View style={styles.completeWrap}>
            <Text style={styles.completeTitle}>Get Ready</Text>
            <Text style={styles.countdownText}>{wm.countdown}</Text>
            <Text style={styles.completeSubtitle}>Memorize the words as they appear</Text>
          </View>
        ) : wm.phase === 'display' ? (
          <View style={styles.completeWrap}>
            <Text style={styles.prompt}>Memorize:</Text>
            <View style={styles.sequenceBox}>
              <Text style={styles.sequenceText}>{displayWord}</Text>
            </View>
            <Text style={styles.completeSubtitle}>{Math.min(wm.displayIdx + 1, wm.sequence.length)}/{wm.sequence.length}</Text>
          </View>
        ) : (
          <>
            <View style={styles.timerRow}>
              <Text style={styles.timerText}>
                {wm.recallTimeSec == null ? 'No timer' : `${wm.recallTimeSec}s`}
              </Text>
              <Text style={styles.timerHint}>Enter words separated by spaces</Text>
            </View>

            <Text style={styles.prompt}>Recall:</Text>
            <View style={styles.sequenceBox}>
              <TextInput
                value={entry}
                onChangeText={(t) => {
                  setEntry(t)
                  autoSubmittedRef.current = false
                }}
                keyboardType="default"
                placeholder="Type words here separated by spaces . . ."
                placeholderTextColor={Colors.textLight}
                style={styles.input}
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <TouchableOpacity style={styles.submitBtn} activeOpacity={0.9} onPress={onSubmit}>
              <Text style={styles.submitText}>{wm.mode === 'chain' ? 'Submit / Next' : 'Submit Answer'}</Text>
            </TouchableOpacity>
          </>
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
  infoRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 },
  infoPill: { backgroundColor: 'rgba(86, 204, 242, 0.10)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, marginRight: 8, marginBottom: 8 },
  infoText: { color: Colors.navEnd, fontWeight: '700' },
  prompt: { color: Colors.textPrimary, marginBottom: 8 },
  sequenceBox: { borderWidth: 1, borderColor: Colors.border, borderRadius: 12, minHeight: 64, alignItems: 'center', justifyContent: 'center', padding: 12, marginBottom: 16 },
  sequenceText: { fontSize: 18, color: Colors.textPrimary, fontWeight: '700', textAlign: 'center' },
  input: { fontSize: 16, width: '100%', textAlign: 'center', color: Colors.textPrimary },
  submitBtn: { backgroundColor: Colors.navEnd, height: 48, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  submitText: { color: '#fff', fontWeight: '700' },
  completeWrap: { alignItems: 'center', paddingVertical: 24 },
  completeTitle: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary, marginBottom: 8 },
  completeSubtitle: { color: Colors.textSecondary, marginBottom: 16 },
  countdownText: { fontSize: 48, fontWeight: '900', color: Colors.navEnd, marginBottom: 10 },
  timerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  timerText: { color: Colors.textPrimary, fontWeight: '900' },
  timerHint: { color: Colors.textSecondary, fontWeight: '700' },
})
