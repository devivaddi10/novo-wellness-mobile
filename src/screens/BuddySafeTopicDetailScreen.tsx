import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Linking,
  Pressable,
  Image,
  type ImageSourcePropType,
  Platform,
} from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native'
import { BUDDY_SAFE_TOPICS, hexToRgba, type BuddySafeTopic } from './BuddySafeScreen'
import type { BuddySafeStackParamList } from '../navigation/BuddySafeStack'

export default function BuddySafeTopicDetailScreen() {
  const navigation = useNavigation<any>()
  const insets = useSafeAreaInsets()
  const route = useRoute<RouteProp<BuddySafeStackParamList, 'BuddySafeTopicDetail'>>()

  const topicId = route.params?.topicId
  const topic = (BUDDY_SAFE_TOPICS as readonly BuddySafeTopic[]).find((t) => t.id === topicId) || null

  const callNumber = (num: string) => {
    const sanitized = String(num).replace(/[^\d+]/g, '')
    return Linking.openURL(`tel:${sanitized}`).catch(() => {})
  }

  const learnMore = (topic as any)?.learnMore as
    | {
        intro?: string
        helpNote?: string
        sections?: Array<{ title: string; body?: string[]; bullets?: string[] }>
      }
    | undefined

  if (!topic) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <StatusBar barStyle="dark-content" backgroundColor={styles.safeArea.backgroundColor} />
        <LinearGradient
          colors={['#F7F4FF', '#F1F7FF', '#F4FFFB']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <View style={[styles.headerWrap, { paddingTop: insets.top + 8 }]}>
          <TouchableOpacity activeOpacity={0.85} onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Safety Topic</Text>
          <View style={{ width: 36 }} />
        </View>
        <View style={styles.fallbackWrap}>
          <Text style={styles.fallbackText}>Content not available.</Text>
        </View>
      </SafeAreaView>
    )
  }

  const theme = React.useMemo(() => {
    const accent = ((topic as any).text as string | undefined) || '#1D4ED8'
    const surfaceTint = hexToRgba(accent, 0.07)
    const surfaceTint2 = hexToRgba(accent, 0.03)
    const surfaceBorder = hexToRgba(accent, 0.16)
    const surfaceShadow = hexToRgba(accent, 0.18)
    const inlineLink = accent
    const tipDot = hexToRgba(accent, 0.40)
    const avatarBorder = hexToRgba(accent, 0.18)
    return { accent, surfaceTint, surfaceTint2, surfaceBorder, surfaceShadow, inlineLink, tipDot, avatarBorder }
  }, [topic])

  const topicImageSource = React.useMemo(() => {
    const art = (topic as any).art as ImageSourcePropType | undefined
    const artUri = (topic as any).artUri as string | undefined
    return art ? art : artUri ? { uri: artUri } : undefined
  }, [topic])

  const surfaceOuterStyle = React.useMemo(
    () => [styles.topicSurfaceOuter, { borderColor: theme.surfaceBorder, shadowColor: theme.surfaceShadow }],
    [theme.surfaceBorder, theme.surfaceShadow]
  )

  const surfaceGradColors = React.useMemo(
    () => [theme.surfaceTint, theme.surfaceTint2, 'rgba(255,255,255,0.78)'],
    [theme.surfaceTint, theme.surfaceTint2]
  )

  const openLearnMore = React.useCallback(() => {
    if (learnMore?.sections?.length) {
      navigation.navigate('BuddySafeLearnMore', { topicId: topic.id })
    }
  }, [learnMore?.sections?.length, navigation, topic.id])

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor={styles.safeArea.backgroundColor} />
      <LinearGradient
        colors={['#F7F4FF', '#F1F7FF', '#F4FFFB']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.headerWrap, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity activeOpacity={0.85} onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          Back to BuddySafe
        </Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 22, paddingTop: 6 }}
      >
        <View style={surfaceOuterStyle}>
          <LinearGradient
            colors={surfaceGradColors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.topicSurfaceGrad}
          >
            <View style={styles.heroOuter}>
              {!!topicImageSource && (
                <Image source={topicImageSource as any} style={styles.heroImage} resizeMode="cover" />
              )}
              <LinearGradient
                colors={['rgba(255,255,255,0.00)', 'rgba(255,255,255,0.72)', 'rgba(255,255,255,0.96)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.heroFade}
              />
              <View style={styles.heroContent}>
                <Text style={styles.heroTitle} numberOfLines={2}>
                  {topic.title}
                </Text>
                <Text style={styles.heroSubtitle} numberOfLines={2}>
                  {(topic as any).subtitle || topic.description}
                </Text>
                {!!learnMore?.sections?.length && (
                  <Pressable
                    onPress={openLearnMore}
                    hitSlop={10}
                    android_ripple={{ color: 'rgba(220, 38, 38, 0.14)' }}
                    style={({ pressed }) => [styles.learnMoreCta, pressed && styles.learnMoreCtaPressed]}
                  >
                    <Text style={styles.learnMoreCtaText}>Learn More</Text>
                  </Pressable>
                )}
              </View>
            </View>

            <View style={styles.blockCard}>
              <View style={styles.sectionHeaderRow}>
                <Text style={styles.blockLabel}>📞 Get Help Now</Text>
              </View>
              {!!learnMore?.helpNote && (
                <View style={styles.helpNoteCard}>
                  <Text style={styles.helpNoteText}>
                    <Text style={styles.helpNoteStrong}>Remember:</Text> {learnMore.helpNote}
                  </Text>
                </View>
              )}
              <View style={styles.helpGrid}>
                {(topic.helpNow || []).map((h: BuddySafeTopic['helpNow'][number], idx: number) => (
                  <View key={`${topic.id}_help_${idx}`} style={styles.helpCardOuter}>
                    <View style={styles.helpCardInner}>
                      <Text style={styles.helpCardTitle} numberOfLines={2}>
                        {h.title}
                      </Text>
                      <Text style={styles.helpCardSubtitle} numberOfLines={2}>
                        {h.subtitle}
                      </Text>
                      <Pressable
                        onPress={() => callNumber(h.number)}
                        android_ripple={{ color: 'rgba(255,255,255,0.16)' }}
                        style={({ pressed }) => [styles.callBtn, pressed && styles.callBtnPressed]}
                      >
                        <Text style={styles.callBtnText} numberOfLines={1}>
                          Call {h.number}
                        </Text>
                      </Pressable>
                    </View>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.blockCard}>
              <View style={styles.sectionHeaderRow}>
                <Text style={styles.blockLabel}>🛡️ Prevention Tips</Text>
              </View>
              <View style={styles.tipListNew}>
                {(topic.preventionTips || []).map((tip: BuddySafeTopic['preventionTips'][number], idx: number) => (
                  <View key={`${topic.id}_tip_${idx}`} style={styles.tipRowNew}>
                    <View style={[styles.tipDotNew, { backgroundColor: theme.tipDot }]} />
                    <Text style={styles.tipTextNew}>{tip}</Text>
                  </View>
                ))}
              </View>
            </View>
          </LinearGradient>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F4FF' },
  scroll: { flex: 1 },

  pressed: { opacity: 0.92, transform: [{ scale: 0.99 }] },

  headerWrap: {
    paddingHorizontal: 16,
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(15, 23, 42, 0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: { fontSize: 22, fontWeight: '600', color: 'rgba(15, 23, 42, 0.78)', marginTop: -2 },
  headerTitle: { flex: 1, paddingHorizontal: 10, fontSize: 16, fontWeight: '600', color: '#0F172A', textAlign: 'center' },

  topicSurfaceOuter: {
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 18,
    borderWidth: 1.5,
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 1,
    shadowRadius: 26,
    elevation: 5,
  },
  topicSurfaceGrad: { borderRadius: 18, padding: 12, overflow: 'hidden' },

  heroOuter: {
    borderRadius: 16,
    overflow: 'hidden',
    minHeight: 168,
    backgroundColor: 'rgba(255, 255, 255, 0.82)',
    borderWidth: 1,
    borderColor: 'rgba(15, 23, 42, 0.06)',
  },
  heroImage: { ...StyleSheet.absoluteFillObject },
  heroFade: { ...StyleSheet.absoluteFillObject },
  heroContent: { padding: 14, paddingTop: 18 },
  heroTitle: { fontSize: 20, fontWeight: '900', color: '#0F172A', lineHeight: 24 },
  heroSubtitle: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15, 23, 42, 0.70)',
    lineHeight: 18,
  },
  learnMoreCta: {
    marginTop: 12,
    height: 38,
    borderRadius: 14,
    backgroundColor: '#16A34A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  learnMoreCtaPressed: { opacity: Platform.OS === 'ios' ? 0.92 : 1, transform: [{ scale: Platform.OS === 'ios' ? 0.99 : 1 }] },
  learnMoreCtaText: { fontSize: 12, fontWeight: '900', color: '#FFFFFF', letterSpacing: 0.2 },

  blockCard: {
    marginTop: 12,
    borderRadius: 18,
    padding: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
    borderWidth: 1,
    borderColor: 'rgba(15, 23, 42, 0.06)',
    shadowColor: 'rgba(15, 23, 42, 0.10)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 18,
    elevation: 4,
  },

  sectionHeaderRow: { marginTop: 0 },
  blockLabel: { fontSize: 12, fontWeight: '900', color: '#0F172A' },
  helpNoteCard: {
    marginTop: 10,
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderWidth: 1,
    borderColor: 'rgba(220, 38, 38, 0.18)',
  },
  helpNoteText: { fontSize: 11, fontWeight: '700', color: 'rgba(15, 23, 42, 0.72)', lineHeight: 16 },
  helpNoteStrong: { fontSize: 11, fontWeight: '900', color: '#B91C1C' },

  helpGrid: { marginTop: 12 },
  helpCardOuter: { width: '100%', marginBottom: 12 },
  helpCardInner: {
    borderRadius: 18,
    padding: 12,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderWidth: 1,
    borderColor: 'rgba(15, 23, 42, 0.06)',
    shadowColor: 'rgba(15, 23, 42, 0.10)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 18,
    elevation: 4,
    overflow: 'hidden',
  },
  helpCardTitle: { fontSize: 12, fontWeight: '900', color: '#0F172A' },
  helpCardSubtitle: { marginTop: 4, fontSize: 10, fontWeight: '700', color: 'rgba(15, 23, 42, 0.62)' },

  callBtn: {
    marginTop: 10,
    height: 34,
    borderRadius: 12,
    backgroundColor: '#16A34A',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  callBtnPressed: { opacity: Platform.OS === 'ios' ? 0.92 : 1, transform: [{ scale: Platform.OS === 'ios' ? 0.99 : 1 }] },
  callBtnText: { fontSize: 11, fontWeight: '900', color: '#FFFFFF', letterSpacing: 0.2 },

  tipListNew: { marginTop: 10 },
  tipRowNew: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 8 },
  tipDotNew: { width: 6, height: 6, borderRadius: 999, marginTop: 6, marginRight: 10 },
  tipTextNew: { flex: 1, fontSize: 11, fontWeight: '700', color: 'rgba(15, 23, 42, 0.74)', lineHeight: 17 },

  fallbackWrap: { flex: 1, paddingHorizontal: 16, alignItems: 'center', justifyContent: 'center' },
  fallbackText: { fontSize: 14, fontWeight: '600', color: 'rgba(15, 23, 42, 0.75)' },
})
