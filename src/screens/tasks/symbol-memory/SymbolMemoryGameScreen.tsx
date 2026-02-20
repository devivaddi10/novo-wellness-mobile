import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet, TextInput, TouchableOpacity, StatusBar } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Colors } from '../../../theme/colors'
import { useAppDispatch, useAppSelector } from '../../../store/Store'
import { selectSymbolMemory, submitSymbolAnswer, exitSymbolChallenge } from '../../../store/slices/symbolMemorySlice'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function SymbolMemoryGameScreen() {
  const nav = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const dispatch = useAppDispatch()
  const st = useAppSelector(selectSymbolMemory)
  const [entry, setEntry] = useState('')
  const [show, setShow] = useState(true)

  useEffect(() => {
    setShow(true)
    const t = setTimeout(() => setShow(false), 2000)
    setEntry('')
    return () => clearTimeout(t)
  }, [st.symbols])

  const onSubmit = () => {
    if (!entry.trim()) return
    dispatch(submitSymbolAnswer(entry))
  }

  const onExit = () => {
    dispatch(exitSymbolChallenge())
    nav.navigate('CognitiveTasksHome')
  }

  const headerTitle = `Round ${st.currentRound}/${st.totalRounds}`
  const diffLabel = st.difficulty.charAt(0).toUpperCase() + st.difficulty.slice(1)

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.round}>{headerTitle}</Text>
          <TouchableOpacity onPress={onExit} style={styles.exitBtn}>
            <Text style={styles.exitText}>Exit</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoPill}><Text style={styles.infoText}>Difficulty: {diffLabel}</Text></View>
          <View style={styles.infoPill}><Text style={styles.infoText}>Score {st.score}/{st.attempts}</Text></View>
          <View style={styles.infoPill}><Text style={styles.infoText}>Rounds {st.totalRounds}</Text></View>
        </View>

        {st.status !== 'completed' ? (
          <>
            <Text style={styles.prompt}>Enter the symbols:</Text>
            <View style={styles.sequenceBox}>
              {show ? (
                <Text style={styles.sequenceText}>{st.symbols.join('  •  ')}</Text>
              ) : (
                <TextInput
                  value={entry}
                  onChangeText={setEntry}
                  keyboardType="default"
                  placeholder="Type symbols here separated by spaces . . ."
                  placeholderTextColor={Colors.textLight}
                  style={styles.input}
                />
              )}
            </View>

            {!show && (
              <TouchableOpacity style={styles.submitBtn} activeOpacity={0.9} onPress={onSubmit}>
                <Text style={styles.submitText}>Submit Answer</Text>
              </TouchableOpacity>
            )}
          </>
        ) : (
          <View style={styles.completeWrap}>
            <Text style={styles.completeTitle}>Great job! 🎉</Text>
            <Text style={styles.completeSubtitle}>Your score: {st.score}/{st.totalRounds}</Text>
            <TouchableOpacity style={styles.submitBtn} activeOpacity={0.9} onPress={onExit}>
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
  card: { backgroundColor: Colors.card, borderRadius: 16, padding: 16, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 12, shadowOffset: { width: 0, height: 2 }, elevation: 3 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  round: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary },
  exitBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, backgroundColor: Colors.background },
  exitText: { color: Colors.textPrimary },
  infoRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  infoPill: { backgroundColor: 'rgba(86, 204, 242, 0.10)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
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
})
