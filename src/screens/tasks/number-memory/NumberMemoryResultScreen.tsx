import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, StatusBar } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { Colors } from '../../../theme/colors'
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

type Props = {
  navigation: NativeStackNavigationProp<TasksStackParamList, 'NumberMemoryResult'>
}

export default function NumberMemoryResultScreen({ navigation }: Props) {
  const route = useRoute<RouteProp<TasksStackParamList, 'NumberMemoryResult'>>()
  const { summary } = route.params

  const goHome = () => navigation.navigate('CognitiveTasksHome')
  const retry = () => navigation.navigate('NumberMemoryLevel')

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <LinearGradient colors={[Colors.navStart, Colors.navEnd]} style={styles.header}>
          <Text style={styles.headerTitle}>Challenge Complete!</Text>
        </LinearGradient>

        <View style={styles.card}>
          <Text style={styles.title}>Number Memory</Text>
          <Text style={styles.subtitle}>Level {summary.levelId} • {summary.levelName}</Text>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Score</Text>
            <Text style={styles.statValue}>{summary.score}</Text>
          </View>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Correct</Text>
            <Text style={styles.statValue}>{summary.correct}</Text>
          </View>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Accuracy</Text>
            <Text style={styles.statValue}>{summary.accuracyPct}%</Text>
          </View>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Time</Text>
            <Text style={styles.statValue}>{(summary.timeMs / 1000).toFixed(1)}s</Text>
          </View>
        </View>

        <TouchableOpacity onPress={retry} activeOpacity={0.9}>
          <LinearGradient colors={[Colors.navStart, Colors.navEnd]} style={styles.ctaBtn}>
            <Text style={styles.ctaText}>Try Again</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity onPress={goHome} style={styles.secondaryBtn}>
          <Text style={styles.secondaryBtnText}>Back to Tasks</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  container: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 16 },
  header: { padding: 16, borderRadius: 16, marginBottom: 16 },
  headerTitle: { color: '#fff', fontWeight: '800', fontSize: 18 },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    marginBottom: 16,
  },
  title: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary, textAlign: 'center' },
  subtitle: { fontSize: 14, color: Colors.textSecondary, textAlign: 'center', marginTop: 4, marginBottom: 20 },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
  statLabel: { fontSize: 16, fontWeight: '700', color: Colors.textSecondary },
  statValue: { fontSize: 16, fontWeight: '800', color: Colors.textPrimary },
  ctaBtn: { paddingVertical: 14, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  ctaText: { color: '#fff', fontWeight: '800', fontSize: 16 },
  secondaryBtn: { paddingVertical: 12, alignItems: 'center' },
  secondaryBtnText: { color: Colors.navEnd, fontWeight: '700', fontSize: 16 },
})
