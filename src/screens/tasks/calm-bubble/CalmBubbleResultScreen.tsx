import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, ScrollView } from 'react-native'
import { Colors } from '../../../theme/colors'
import { useNavigation, useRoute } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { RouteProp } from '@react-navigation/native'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

function formatSeconds(sec: number) {
  const s = Math.max(0, Math.floor(sec))
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${m}:${r.toString().padStart(2, '0')}`
}

export default function CalmBubbleResultScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const route = useRoute<RouteProp<TasksStackParamList, 'CalmBubbleResult'>>()
  const { summary } = route.params

  const points = summary.calmMeter

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Bubble Breathing</Text>
            <View style={styles.keepBadge}>
              <Text style={styles.keepBadgeText}>Keep Practicing</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Level</Text>
              <Text style={styles.statValue}>{summary.levelName}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Time</Text>
              <Text style={styles.statValue}>{formatSeconds(summary.totalTimeSec)}</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Points</Text>
              <Text style={styles.statValue}>{points}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Cycles</Text>
              <Text style={styles.statValue}>
                {summary.cyclesCompleted}/{summary.totalCycles}
              </Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Pattern</Text>
              <Text style={styles.statValue}>{summary.patternLabel}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Calm</Text>
              <Text style={styles.statValue}>{summary.calmMeter}%</Text>
            </View>
          </View>

          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.primaryButton}
              activeOpacity={0.85}
              onPress={() => {
                navigation.replace('CalmBubbleGame', { levelId: summary.levelId })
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
  statValue: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary, textTransform: 'capitalize' },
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
