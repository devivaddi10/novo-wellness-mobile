import React from 'react'
import { View, Text, StyleSheet, ScrollView, StatusBar, TouchableOpacity, Platform, Animated, Easing, Linking, Pressable, Image, type ImageSourcePropType } from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native'

import { AnimatedPressable, BUDDY_SAFE_TOPICS, type BuddySafeTopic, type BuddySafeTopicId, hexToRgba } from './BuddySafeScreen'
import type { BuddySafeStackParamList } from '../navigation/BuddySafeStack'

export default function BuddySafeLearnMoreScreen() {
  const navigation = useNavigation<any>()
  const insets = useSafeAreaInsets()
  const route = useRoute<RouteProp<BuddySafeStackParamList, 'BuddySafeLearnMore'>>()

  const enterOpacity = React.useRef(new Animated.Value(0)).current
  const enterY = React.useRef(new Animated.Value(14)).current

  const topicId = route.params.topicId as BuddySafeTopicId
  const topic = (BUDDY_SAFE_TOPICS as readonly BuddySafeTopic[]).find((t) => t.id === topicId) || null
  const learnMore = (topic as any)?.learnMore as
    | {
        intro?: string
        helpNote?: string
        remember?: string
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
          <Text style={styles.headerTitle}>Learn More</Text>
          <View style={{ width: 36 }} />
        </View>
        <View style={styles.fallbackWrap}>
          <Text style={styles.fallbackText}>Content not available.</Text>
        </View>
      </SafeAreaView>
    )
  }

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(enterOpacity, {
        toValue: 1,
        duration: 260,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(enterY, {
        toValue: 0,
        duration: 260,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start()
  }, [enterOpacity, enterY])

  const pastelCards = React.useMemo(
    () => [
      { bg: '#EEF2FF', tint: '#6366F1' },
      { bg: '#E0F2FE', tint: '#0284C7' },
      { bg: '#ECFDF5', tint: '#059669' },
      { bg: '#FFF7ED', tint: '#EA580C' },
      { bg: '#FFF1F2', tint: '#E11D48' },
      { bg: '#F5F3FF', tint: '#7C3AED' },
    ],
    []
  )

  const accent = ((topic as any).text as string | undefined) || '#1D4ED8'
  const cardShadow = Platform.select({
    ios: { shadowColor: hexToRgba((topic as any).text, 0.18) },
    android: {},
  })

  const topicImageSource = React.useMemo(() => {
    const art = (topic as any).art as ImageSourcePropType | undefined
    const artUri = (topic as any).artUri as string | undefined
    return art ? art : artUri ? { uri: artUri } : undefined
  }, [topic])

  const callNumber = (num: string) => {
    const sanitized = String(num).replace(/[^\d+]/g, '')
    return Linking.openURL(`tel:${sanitized}`).catch(() => {})
  }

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
        contentContainerStyle={{ paddingBottom: insets.bottom + 22 }}
      >
        <Animated.View style={{ opacity: enterOpacity, transform: [{ translateY: enterY }] }}>
          <View style={styles.heroOuter}>
            {!!topicImageSource && <Image source={topicImageSource as any} style={styles.heroImage} resizeMode="cover" />}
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
              <Text style={styles.heroSubtitle} numberOfLines={3}>
                {learnMore?.intro || topic.description}
              </Text>
            </View>
          </View>

          {(learnMore?.sections || []).map((s, idx) => {
            const palette = pastelCards[idx % pastelCards.length]
            const tint = palette.tint
            const border = hexToRgba(tint, 0.22)
            return (
              <AnimatedPressable
                key={`${topic.id}_learn_${idx}`}
                onPress={() => {}}
                rippleColor="rgba(15, 23, 42, 0.06)"
                outerStyle={[styles.sectionCardShadow, { ...(cardShadow as any) }]}
                outerStylePressed={styles.sectionCardShadowPressed}
                radius={18}
              >
                {({ highlightOpacity, sweep }) => {
                  const sweepX = sweep.interpolate({ inputRange: [0, 1], outputRange: [-220, 220] })
                  return (
                    <View
                      style={[
                        styles.sectionCardPremium,
                        {
                          backgroundColor: palette.bg,
                          borderColor: border,
                        },
                      ]}
                    >
                      <Animated.View style={[styles.pressHighlight, { opacity: highlightOpacity }]} pointerEvents="none">
                        <LinearGradient
                          colors={['rgba(255,255,255,0.32)', 'rgba(255,255,255,0.00)', 'rgba(255,255,255,0.16)']}
                          start={{ x: 0, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          style={styles.pressHighlightGrad}
                        />
                        <Animated.View
                          style={[styles.pressSweepBand, { transform: [{ translateX: sweepX }, { rotate: '-20deg' }] }]}
                        >
                          <LinearGradient
                            colors={['rgba(255,255,255,0.00)', 'rgba(255,255,255,0.28)', 'rgba(255,255,255,0.00)']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.pressSweepGrad}
                          />
                        </Animated.View>
                      </Animated.View>

                      <Text style={[styles.sectionCardTitle, { color: (topic as any).text }]}>{s.title}</Text>
                      {(s.body || []).map((p, pIdx) => (
                        <Text key={`${topic.id}_learn_${idx}_p_${pIdx}`} style={styles.sectionCardText}>
                          {p}
                        </Text>
                      ))}
                      {!!(s.bullets && s.bullets.length) && (
                        <View style={styles.bulletList}>
                          {s.bullets.map((b, bIdx) => (
                            <View key={`${topic.id}_learn_${idx}_b_${bIdx}`} style={styles.bulletRow}>
                              <View style={[styles.bulletDot, { backgroundColor: hexToRgba((topic as any).text, 0.45) }]} />
                              <Text style={styles.bulletText}>{b}</Text>
                            </View>
                          ))}
                        </View>
                      )}
                    </View>
                  )
                }}
              </AnimatedPressable>
            )
          })}

          {!!(topic.helpNow && topic.helpNow.length) && (
            <View style={styles.helpNowWrap}>
              <Text style={styles.helpNowTitle}>Get Help Now</Text>
              {!!learnMore?.helpNote && (
                <View style={styles.helpNoteCard}>
                  <Text style={styles.helpNoteText}>
                    <Text style={styles.helpNoteStrong}>Remember:</Text> {learnMore.helpNote}
                  </Text>
                </View>
              )}
              <View style={styles.helpGrid}>
                {topic.helpNow.map((h: any, hIdx: number) => (
                  <View key={`${topic.id}_learn_help_${hIdx}`} style={styles.helpCardOuter}>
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
                        style={({ pressed }) => [
                          styles.callBtn,
                          { backgroundColor: '#16A34A' },
                          pressed && styles.callBtnPressed,
                        ]}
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
          )}

          {!!learnMore?.remember && (
            <View style={styles.rememberWrap}>
              <View style={[styles.rememberCard, { borderColor: hexToRgba(accent, 0.16) }]}>
                <Text style={[styles.rememberTitle, { color: accent }]}>Remember</Text>
                <Text style={styles.rememberText}>{learnMore.remember}</Text>
              </View>
            </View>
          )}
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F4FF' },
  scroll: { flex: 1 },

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
  headerTitle: { flex: 1, paddingHorizontal: 10, fontSize: 14, fontWeight: '700', color: '#1D4ED8', textAlign: 'center' },

  heroOuter: {
    marginHorizontal: 16,
    marginTop: 6,
    borderRadius: 18,
    overflow: 'hidden',
    minHeight: 178,
    backgroundColor: 'rgba(255, 255, 255, 0.82)',
    borderWidth: 1,
    borderColor: 'rgba(15, 23, 42, 0.06)',
    shadowColor: 'rgba(15, 23, 42, 0.10)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 18,
    elevation: 4,
  },
  heroImage: { ...StyleSheet.absoluteFillObject },
  heroFade: { ...StyleSheet.absoluteFillObject },
  heroContent: { padding: 14, paddingTop: 18 },
  heroTitle: { fontSize: 20, fontWeight: '900', color: '#0F172A', lineHeight: 24 },
  heroSubtitle: {
    marginTop: 10,
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15, 23, 42, 0.70)',
    lineHeight: 18,
  },

  sectionCardShadow: {
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 18,
    shadowColor: 'rgba(15, 23, 42, 0.12)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 5,
  },
  sectionCardShadowPressed: {
    shadowColor: 'rgba(15, 23, 42, 0.16)',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 1,
    shadowRadius: 24,
    elevation: 8,
  },

  sectionCardPremium: {
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    overflow: 'hidden',
  },
  sectionCardTitle: { fontSize: 16, fontWeight: '900' },
  sectionCardText: { marginTop: 10, fontSize: 13, fontWeight: '700', color: 'rgba(15, 23, 42, 0.74)', lineHeight: 19 },

  bulletList: { marginTop: 10 },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 10 },
  bulletDot: { width: 6, height: 6, borderRadius: 999, marginTop: 7, marginRight: 10 },
  bulletText: { flex: 1, fontSize: 13, fontWeight: '700', color: 'rgba(15, 23, 42, 0.74)', lineHeight: 19 },

  pressHighlight: {
    ...StyleSheet.absoluteFillObject,
  },
  pressHighlightGrad: {
    flex: 1,
  },
  pressSweepBand: {
    position: 'absolute',
    top: -70,
    bottom: -70,
    width: 120,
  },
  pressSweepGrad: {
    flex: 1,
    borderRadius: 24,
  },

  helpNowWrap: { marginTop: 16, paddingHorizontal: 16 },
  helpNowTitle: { fontSize: 14, fontWeight: '900', color: '#0F172A', marginBottom: 10 },
  helpNoteCard: {
    marginBottom: 12,
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderWidth: 1,
    borderColor: 'rgba(220, 38, 38, 0.18)',
  },
  helpNoteText: { fontSize: 11, fontWeight: '700', color: 'rgba(15, 23, 42, 0.72)', lineHeight: 16 },
  helpNoteStrong: { fontSize: 11, fontWeight: '900', color: '#B91C1C' },
  helpGrid: { marginTop: 2 },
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
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  callBtnPressed: { opacity: Platform.OS === 'ios' ? 0.92 : 1, transform: [{ scale: Platform.OS === 'ios' ? 0.99 : 1 }] },
  callBtnText: { fontSize: 11, fontWeight: '900', color: '#FFFFFF', letterSpacing: 0.2 },

  rememberWrap: { marginTop: 6, paddingHorizontal: 16, paddingBottom: 8 },
  rememberCard: {
    borderRadius: 18,
    padding: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
    borderWidth: 1,
    shadowColor: 'rgba(15, 23, 42, 0.10)',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 4,
  },
  rememberTitle: { fontSize: 14, fontWeight: '900' },
  rememberText: { marginTop: 10, fontSize: 12, fontWeight: '700', color: 'rgba(15, 23, 42, 0.72)', lineHeight: 18 },

  fallbackWrap: { flex: 1, paddingHorizontal: 16, alignItems: 'center', justifyContent: 'center' },
  fallbackText: { fontSize: 14, fontWeight: '600', color: 'rgba(15, 23, 42, 0.75)' },
})
