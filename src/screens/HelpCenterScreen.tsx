import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { Colors } from '../theme/colors'

const HelpCenterScreen = () => {
  const helpItems = [
    { title: 'FAQs', emoji: '❓', description: 'Frequently asked questions' },
    { title: 'Contact Support', emoji: '📧', description: 'Get in touch with our team', action: () => Linking.openURL('mailto:support@novowellness.ai') },
    { title: 'User Guide', emoji: '📖', description: 'Learn how to use the app' },
    { title: 'Report Issue', emoji: '🐛', description: 'Report a bug or problem' },
    { title: 'Privacy Policy', emoji: '🔒', description: 'Read our privacy policy' },
    { title: 'Terms of Service', emoji: '📜', description: 'View terms and conditions' },
  ]

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient colors={['#06B6D4', '#0891B2']} style={styles.header}>
        <Text style={styles.headerTitle}>Help Center</Text>
        <Text style={styles.headerSubtitle}>We're here to help you</Text>
      </LinearGradient>
      <ScrollView contentContainerStyle={styles.content}>
        {helpItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            activeOpacity={0.7}
            onPress={item.action}
          >
            <View style={styles.cardIcon}>
              <Text style={styles.emoji}>{item.emoji}</Text>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription}>{item.description}</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  header: { 
    paddingHorizontal: 20, 
    paddingVertical: 24, 
    borderBottomLeftRadius: 24, 
    borderBottomRightRadius: 24,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  headerTitle: { color: '#fff', fontSize: 24, fontWeight: '800', marginBottom: 4 },
  headerSubtitle: { color: 'rgba(255,255,255,0.9)', fontSize: 14, fontWeight: '500' },
  content: { padding: 16 },
  card: { 
    backgroundColor: Colors.card, 
    borderRadius: 16, 
    padding: 16, 
    marginBottom: 12, 
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000', 
    shadowOpacity: 0.08, 
    shadowRadius: 12, 
    shadowOffset: { width: 0, height: 2 }, 
    elevation: 3,
  },
  cardIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F0F9FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  emoji: { fontSize: 24 },
  cardContent: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary, marginBottom: 2 },
  cardDescription: { fontSize: 13, color: Colors.textSecondary },
  arrow: { fontSize: 24, color: '#06B6D4', fontWeight: '300' },
})
export default HelpCenterScreen