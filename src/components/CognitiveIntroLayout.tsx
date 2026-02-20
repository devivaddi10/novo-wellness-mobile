import React from 'react'
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import Icon from 'react-native-vector-icons/Ionicons'
import { Colors } from '../theme/colors'

type IntroSection = {
  title: string
  items?: string[]
  body?: React.ReactNode
  backgroundColor?: string
}

type CognitiveIntroLayoutProps = {
  title: string
  subtitle?: string
  badge?: string
  gradientColors: string[]
  sections: IntroSection[]
  ctaLabel: string
  onPressCta: () => void
  ctaIconName?: string
}

export default function CognitiveIntroLayout({
  title,
  subtitle,
  badge,
  gradientColors,
  sections,
  ctaLabel,
  onPressCta,
  ctaIconName,
}: CognitiveIntroLayoutProps) {
  const colors = gradientColors.length >= 2 ? gradientColors : [Colors.primaryLavender, Colors.primaryLavenderDeep]

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
          <View style={styles.heroTopRow}>
            {badge ? (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{badge}</Text>
              </View>
            ) : null}
          </View>
          <Text style={styles.heroTitle}>{title}</Text>
          {subtitle ? <Text style={styles.heroSubtitle}>{subtitle}</Text> : null}
        </LinearGradient>

        <View style={styles.card}>
          {sections.map((section, idx) => (
            <View
              key={`${section.title}-${idx}`}
              style={[styles.section, section.backgroundColor ? { backgroundColor: section.backgroundColor } : null]}
            >
              <Text style={styles.sectionTitle}>{section.title}</Text>
              {section.items
                ? section.items.map((item, i) => (
                  <Text key={`${idx}-${i}`} style={styles.bullet}>
                    {`• ${item}`}
                  </Text>
                ))
                : null}
              {section.body
                ? typeof section.body === 'string'
                  ? <Text style={styles.sectionBody}>{section.body}</Text>
                  : section.body
                : null}
            </View>
          ))}

          <TouchableOpacity onPress={onPressCta} activeOpacity={0.9} style={styles.ctaWrap}>
            <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.ctaBtn}>
              {ctaIconName ? <Icon name={ctaIconName} size={18} color="#fff" style={styles.ctaIcon} /> : null}
              <Text style={styles.ctaText}>{ctaLabel}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 28,
  },
  hero: {
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  badge: {
    minWidth: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  badgeText: {
    color: '#fff',
    fontWeight: '800',
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 6,
  },
  heroSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.92)',
    lineHeight: 20,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  section: {
    backgroundColor: '#F6F7FB',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  bullet: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
    marginBottom: 4,
  },
  sectionBody: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
    marginTop: 6,
  },
  ctaWrap: {
    marginTop: 6,
  },
  ctaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
  },
  ctaIcon: {
    marginRight: 8,
  },
  ctaText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 14,
  },
})
