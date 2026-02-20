import React from 'react'
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, StatusBar } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'
import LinearGradient from 'react-native-linear-gradient'
import { Colors } from '../../../theme/colors'
import { useAppDispatch, useAppSelector } from '../../../store/Store'
import {
  WORD_MEMORY_LEVELS,
  selectWordMemory,
  setWordMemorySelection,
} from '../../../store/slices/wordMemorySlice'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'

export default function WordMemoryLevelScreen() {
  const dispatch = useAppDispatch()
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const wm = useAppSelector(selectWordMemory)
  const tabBarHeight = useBottomTabBarHeight()

  const currentLevelId = Math.min(wm.levelId ?? 1, 6)
  const levels = WORD_MEMORY_LEVELS.slice(0, 6)

  const startChallenge = () => {
    dispatch(
      setWordMemorySelection({
        levelId: currentLevelId,
        mode: 'classic',
        category: 'general',
      })
    )
    navigation.navigate('WordMemoryGame', { levelId: currentLevelId })
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <View style={styles.screen}>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
          <LinearGradient colors={[Colors.navStart, Colors.navEnd]} style={styles.header}>
            <Text style={styles.headerTitle}>Choose Your Challenge Level</Text>
          </LinearGradient>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Level</Text>
            {levels.map((lv) => {
              const active = currentLevelId === lv.id
              return (
                <TouchableOpacity
                  key={lv.id}
                  style={[styles.option, active && styles.optionActive]}
                  onPress={() => {
                    dispatch(
                      setWordMemorySelection({
                        levelId: lv.id,
                        mode: 'classic',
                        category: 'general',
                      })
                    )
                  }}
                  activeOpacity={0.8}
                >
                  <View style={[styles.dot, { backgroundColor: active ? Colors.navEnd : Colors.border }]} />
                  <View style={styles.optionTextWrap}>
                    <Text style={[styles.optionTitle, active && styles.optionTitleActive]}>{`Level ${lv.id} · ${lv.name}`}</Text>
                    <Text style={styles.optionDesc}>{`${lv.wordCount} words · ${(lv.displayTime / 1000).toFixed(1)}s display`}</Text>
                  </View>
                </TouchableOpacity>
              )
            })}
          </View>
        </ScrollView>

        <View style={[styles.footer, { paddingBottom: tabBarHeight + 16 }]}>
          <TouchableOpacity style={styles.ctaBtn} onPress={startChallenge} activeOpacity={0.9}>
            <LinearGradient colors={[Colors.navStart, Colors.navEnd]} style={styles.ctaGradient}>
              <Text style={styles.ctaText}>Start Memory Challenge</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  screen: { flex: 1 },
  scroll: { flex: 1 },
  container: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 16 },
  header: { padding: 16, borderRadius: 16, marginBottom: 16 },
  headerTitle: { color: '#fff', fontWeight: '800', fontSize: 18 },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    paddingVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    marginBottom: 16,
  },
  sectionTitle: { marginTop: 10, marginBottom: 6, marginHorizontal: 12, fontWeight: '800', color: Colors.textPrimary },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 14,
    marginHorizontal: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#fff',
    marginTop: 8,
  },
  optionActive: { borderColor: Colors.navEnd, backgroundColor: 'rgba(86, 204, 242, 0.10)' },
  dot: { width: 14, height: 14, borderRadius: 7, marginRight: 12 },
  optionTextWrap: { flex: 1 },
  optionTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary },
  optionTitleActive: { color: Colors.navEnd },
  optionDesc: { color: Colors.textSecondary, marginTop: 2 },
  footer: { padding: 16 },
  ctaBtn: { borderRadius: 14, overflow: 'hidden' },
  ctaGradient: { paddingVertical: 14, alignItems: 'center' },
  ctaText: { color: '#fff', fontWeight: '800', fontSize: 16 },
})
