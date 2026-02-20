import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { Colors } from '../theme/colors'

export default function AssessmentsScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient colors={[Colors.primaryLavender, Colors.primaryLavenderDeep]} style={styles.header}>
        <Text style={styles.headerTitle}>My Assessments</Text>
      </LinearGradient>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.title}>Weekly Mental Health Check</Text>
          <Text style={styles.meta}>Saturday • 4:30 PM • 5 min</Text>
          <TouchableOpacity style={styles.cta} activeOpacity={0.85}>
            <LinearGradient colors={[Colors.purple, '#6B3CF7']} style={styles.ctaBtn}>
              <Text style={styles.ctaText}>Reschedule</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
        <View style={styles.card}>
          <Text style={styles.title}>Stress & Coping Survey</Text>
          <Text style={styles.meta}>On demand • 8-10 min</Text>
          <TouchableOpacity style={styles.cta} activeOpacity={0.85}>
            <LinearGradient colors={[Colors.purple, '#6B3CF7']} style={styles.ctaBtn}>
              <Text style={styles.ctaText}>Start</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: 16, paddingVertical: 16, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '800' },
  content: { padding: 16 },
  card: { backgroundColor: Colors.card, borderRadius: 16, padding: 16, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 12, shadowOffset: { width: 0, height: 2 }, elevation: 3 },
  title: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary },
  meta: { color: Colors.textSecondary, marginTop: 4 },
  cta: { marginTop: 12 },
  ctaBtn: { height: 42, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: '#fff', fontWeight: '700' },
})
