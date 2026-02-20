import React, { useMemo } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, ScrollView } from 'react-native'
import { Colors } from '../../../theme/colors'
import { useNavigation, useRoute } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { RouteProp } from '@react-navigation/native'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function BloxorzResultScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const route = useRoute<RouteProp<TasksStackParamList, 'BloxorzResult'>>()

  const summary = route.params?.summary

  const safe = useMemo(() => {
    return (
      summary ?? {
        levelId: 1,
        levelName: 'Stage 1',
        moves: 0,
        timeSec: 0,
        score: 0,
      }
    )
  }, [summary])

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Bloxorz</Text>
            <View style={styles.keepBadge}>
              <Text style={styles.keepBadgeText}>Stage Complete</Text>
            </View>
          </View>

          <Text style={styles.subtitle}>{safe.levelName}</Text>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Score</Text>
              <Text style={styles.statValue}>{safe.score}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Moves</Text>
              <Text style={styles.statValue}>{safe.moves}</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Time</Text>
              <Text style={styles.statValue}>{safe.timeSec}s</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Level</Text>
              <Text style={styles.statValue}>#{safe.levelId}</Text>
            </View>
          </View>

          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.primaryButton}
              activeOpacity={0.85}
              onPress={() => {
                navigation.replace('BloxorzGame', { levelId: safe.levelId })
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
              navigation.navigate('BloxorzLevel')
            }}
          >
            <Text style={styles.secondaryButtonText}>Choose Another Stage</Text>
          </TouchableOpacity>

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
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  title: { flex: 1, fontSize: 18, fontWeight: '900', color: Colors.textPrimary, marginRight: 8 },
  keepBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: 'rgba(86, 204, 242, 0.10)' },
  keepBadgeText: { fontSize: 12, fontWeight: '700', color: Colors.navEnd },
  subtitle: { color: Colors.textSecondary, fontWeight: '800', marginBottom: 16 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  statBox: { flex: 1, backgroundColor: Colors.neutral200, borderRadius: 12, padding: 12, marginHorizontal: 4 },
  statLabel: { fontSize: 12, color: Colors.textSecondary, marginBottom: 4 },
  statValue: { fontSize: 18, fontWeight: '800', color: Colors.textPrimary },
  actionsRow: { marginTop: 14, marginBottom: 8 },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 999,
    backgroundColor: Colors.navEnd,
  },
  primaryButtonIcon: { fontSize: 16, color: '#fff', marginRight: 8 },
  primaryButtonText: { color: '#fff', fontSize: 15, fontWeight: '800' },
  secondaryButton: { marginTop: 8, alignItems: 'center', paddingVertical: 12 },
  secondaryButtonText: { color: Colors.textSecondary, fontSize: 14, fontWeight: '700' },
})














