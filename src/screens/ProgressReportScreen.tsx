import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, ScrollView } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { Colors } from '../theme/colors'

export default function ProgressReportScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient colors={[Colors.primaryLavender, Colors.primaryLavenderDeep]} style={styles.header}>
        <Text style={styles.headerTitle}>Progress report</Text>
      </LinearGradient>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.title}>Report</Text>
          <Text style={styles.meta}>Coming soon</Text>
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
})
