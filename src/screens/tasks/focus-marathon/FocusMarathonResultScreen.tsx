import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, ScrollView } from 'react-native'
import { Colors } from '../../../theme/colors'
import { useNavigation, useRoute } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'
import { useAppDispatch, useAppSelector } from '../../../store/Store'
import { exitFocusMarathon, selectFocusMarathon, startFocusMarathon } from '../../../store/slices/focusMarathonSlice'

export default function FocusMarathonResultScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const route = useRoute<any>()
  const dispatch = useAppDispatch()
  const st = useAppSelector(selectFocusMarathon)

  const summary = route.params?.summary as TasksStackParamList['FocusMarathonResult']['summary'] | undefined

  const difficulty = summary?.difficulty ?? st.difficulty
  const hits = summary?.hits ?? st.hits
  const misses = summary?.misses ?? st.misses
  const score = summary?.score ?? st.score
  const accuracyPct = summary?.accuracyPct ?? 0
  const distractionsCount = summary?.distractionsCount ?? st.distractions.length
  const points = summary?.points ?? score

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Focus Marathon</Text>
            <View style={styles.keepBadge}>
              <Text style={styles.keepBadgeText}>Keep Practicing</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Score</Text>
              <Text style={styles.statValue}>{score}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Accuracy</Text>
              <Text style={styles.statValue}>{accuracyPct}%</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Points</Text>
              <Text style={styles.statValue}>{points}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Hits / Misses</Text>
              <Text style={styles.statValue}>
                {hits} / {misses}
              </Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Level</Text>
              <Text style={styles.statValue}>{difficulty}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Distractions</Text>
              <Text style={styles.statValue}>{distractionsCount}</Text>
            </View>
          </View>

          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.primaryButton}
              activeOpacity={0.85}
              onPress={() => {
                dispatch(exitFocusMarathon())
                dispatch(startFocusMarathon({ difficulty }))
                navigation.replace('FocusMarathonGame', { difficulty })
              }}
            >
              <Text style={styles.primaryButtonIcon}>⟲</Text>
              <Text style={styles.primaryButtonText}>Play Again</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.secondaryButton}
            activeOpacity={0.85}
            onPress={() => {
              dispatch(exitFocusMarathon())
              navigation.navigate('CognitiveTasksHome')
            }}
          >
            <Text style={styles.secondaryButtonText}>Choose Another Game</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  content: { padding: 16 },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  title: { flex: 1, fontSize: 18, fontWeight: '800', color: Colors.textPrimary, marginRight: 8 },
  keepBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: '#FEF3C7' },
  keepBadgeText: { fontSize: 12, fontWeight: '600', color: '#92400E' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  statBox: { flex: 1, backgroundColor: Colors.neutral200, borderRadius: 12, padding: 12, marginHorizontal: 4 },
  statLabel: { fontSize: 12, color: Colors.textSecondary, marginBottom: 4 },
  statValue: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary },
  actionsRow: { marginTop: 20, marginBottom: 8 },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 999,
    backgroundColor: Colors.navEnd,
  },
  primaryButtonIcon: { fontSize: 16, color: '#fff', marginRight: 8 },
  primaryButtonText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  secondaryButton: { marginTop: 8, alignItems: 'center', paddingVertical: 12 },
  secondaryButtonText: { color: Colors.textSecondary, fontSize: 14, fontWeight: '600' },
})
