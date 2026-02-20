import React, { useMemo } from 'react'
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, StatusBar, Platform, ImageBackground, Dimensions } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import { Colors } from '../../theme/colors'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import type { ResourcesStackParamList } from '../../navigation/ResourcesStack'
import { resourcesData } from './resourcesData'

const { width } = Dimensions.get('window')

export default function ResourceDetailScreen({ route }: NativeStackScreenProps<ResourcesStackParamList, 'ResourceDetail'>) {
  const { id } = route.params
  const resource = useMemo(() => resourcesData.find(r => r.id === id), [id])

  const readMinutes = useMemo(() => {
    if (!resource) return 0
    const bulletsText = resource.sections.flatMap(s => s.bullets).join(' ')
    const text = `${resource.title} ${resource.description} ${bulletsText}`
    const words = text.trim().split(/\s+/).filter(Boolean).length
    return Math.max(2, Math.round(words / 160))
  }, [resource])

  if (!resource) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.missing}>Resource not found.</Text>
      </View>
    )
  }

  const openWeb = () => {
    Linking.openURL('https://www.novowellness.ai/resources')
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={Colors.primary} barStyle="light-content" translucent={false} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Image with Overlay */}
        <View style={styles.heroWrap}>
          <ImageBackground
            source={resource.image}
            style={styles.heroImage}
            imageStyle={styles.heroImageInner}
          >
            <LinearGradient
              colors={['rgba(0,0,0,0.08)', 'rgba(0,0,0,0.65)']}
              style={styles.heroOverlay}
            >
              <View style={styles.heroContent}>
                <View style={styles.heroMetaRow}>
                  <View style={styles.heroChip}>
                    <Text style={styles.heroChipText}>{resource.category}</Text>
                  </View>
                  <View style={styles.heroChip}>
                    <Text style={styles.heroChipText}>{`Guide • ${readMinutes} min`}</Text>
                  </View>
                </View>
                <Text style={styles.heroTitle} numberOfLines={2} ellipsizeMode="tail">{resource.title}</Text>
                <Text style={styles.heroDescription} numberOfLines={3} ellipsizeMode="tail">{resource.description}</Text>
                <TouchableOpacity style={styles.webButton} onPress={openWeb} activeOpacity={0.9}>
                  <Text style={styles.webButtonText}>Open on web</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </ImageBackground>
        </View>

        {/* Content Sections */}
        <View style={styles.contentContainer}>
          {resource.sections.map((s, idx) => (
            <View key={idx} style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionIconCircle}>
                  <Text style={styles.sectionIcon}>{idx === 0 ? '📚' : idx === 1 ? '💡' : '✨'}</Text>
                </View>
                <Text style={styles.sectionTitle}>{s.title}</Text>
              </View>
              {s.bullets.map((b, i) => (
                <View key={i} style={styles.bulletRow}>
                  <View style={styles.bulletDotContainer}>
                    <View style={styles.bulletDot} />
                  </View>
                  <Text style={styles.bulletText}>{b}</Text>
                </View>
              ))}
            </View>
          ))}
          <View style={styles.bottomSpacer} />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  heroWrap: {
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    overflow: 'hidden',
    backgroundColor: Colors.primary,
  },
  heroImage: {
    width: width,
    height: 280,
  },
  heroImageInner: {
    resizeMode: 'cover',
  },
  heroOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    paddingBottom: 18,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 16,
  },
  heroContent: {
    gap: 10,
  },
  heroMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  heroChip: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
  },
  heroChipText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '800',
  },
  heroTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 28,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  heroDescription: {
    color: '#fff',
    fontSize: 13,
    lineHeight: 18,
    opacity: 0.95,
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  webButton: {
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    alignSelf: 'flex-start',
    marginTop: 2,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 10,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  webButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '800',
  },
  contentContainer: {
    padding: 16,
    paddingTop: 20,
  },
  sectionCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(86,204,242,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  sectionIcon: {
    fontSize: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    flex: 1,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  bulletDotContainer: {
    paddingTop: 6,
    marginRight: 12,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
  },
  bulletText: {
    color: Colors.textSecondary,
    flex: 1,
    lineHeight: 20,
    fontSize: 14,
  },
  missing: { color: Colors.textSecondary },
  center: { alignItems: 'center', justifyContent: 'center' },
  bottomSpacer: { height: 40 },
})
