import React from 'react'
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, Linking, Platform, ScrollView, Pressable, Image, type ImageSourcePropType } from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native'
import { WebView } from 'react-native-webview'

import type { BuddySafeStackParamList } from '../navigation/BuddySafeStack'
import { BUDDY_SAFE_TOPICS, hexToRgba, type BuddySafeTopic, type BuddySafeTopicId } from './BuddySafeScreen'

export default function BuddySafeWebViewScreen() {
  const navigation = useNavigation<any>()
  const insets = useSafeAreaInsets()
  const route = useRoute<RouteProp<BuddySafeStackParamList, 'BuddySafeWebView'>>()

  const url = route.params.url
  const title = route.params.title
  const topicId = route.params.topicId as BuddySafeTopicId | undefined

  const [progress, setProgress] = React.useState(0)
  const [failed, setFailed] = React.useState(false)

  const topic = React.useMemo(() => {
    if (!topicId) return null
    return (BUDDY_SAFE_TOPICS as readonly BuddySafeTopic[]).find((t) => t.id === topicId) || null
  }, [topicId])

  const learnMore = (topic as any)?.learnMore as
    | {
        intro?: string
        sections?: Array<{ title: string; body?: string[]; bullets?: string[] }>
      }
    | undefined

  const topicImageSource = React.useMemo(() => {
    const art = (topic as any)?.art as ImageSourcePropType | undefined
    const artUri = (topic as any)?.artUri as string | undefined
    return art ? art : artUri ? { uri: artUri } : undefined
  }, [topic])

  const openExternal = React.useCallback(() => {
    Linking.openURL(url).catch(() => {})
  }, [url])

  const userAgent = React.useMemo(() => {
    return Platform.select({
      ios: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1',
      android:
        'Mozilla/5.0 (Linux; Android 13; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
      default: undefined,
    })
  }, [])

  const injectedCss = React.useMemo(() => {
    return [
      'html, body { background: #F7F4FF !important; }',
      'header, nav, footer, .navbar, .header, .footer, .site-header, .site-footer { display: none !important; }',
      'main { padding-top: 8px !important; }',
      'a { -webkit-tap-highlight-color: transparent; }',
    ].join('\n')
  }, [])

  const injectedJavaScript = React.useMemo(() => {
    const css = JSON.stringify(injectedCss)
    return `
      (function () {
        try {
          var meta = document.querySelector('meta[name=viewport]');
          if (!meta) {
            meta = document.createElement('meta');
            meta.setAttribute('name', 'viewport');
            document.head.appendChild(meta);
          }
          meta.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1');

          var style = document.createElement('style');
          style.innerHTML = ${css};
          document.head.appendChild(style);

          function check404() {
            var t = (document.title || '').toLowerCase();
            var txt = (document.body && document.body.innerText ? document.body.innerText : '').toLowerCase();
            var is404 = t.includes('404') || txt.includes('404') || txt.includes('page not found') || txt.includes('oops! page not found');
            if (is404) {
              window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'page', status: 404 }));
            }
          }

          setTimeout(check404, 300);
          setTimeout(check404, 900);
          setTimeout(check404, 1600);
        } catch (e) {
          window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'page', status: 500 }));
        }
      })();
      true;
    `
  }, [injectedCss])

  const onMessage = React.useCallback((e: any) => {
    try {
      const data = JSON.parse(e?.nativeEvent?.data || '{}')
      if (data?.type === 'page' && Number(data?.status) >= 400) setFailed(true)
    } catch {
      // ignore
    }
  }, [])

  const allowRequest = React.useCallback((request: any) => {
    const reqUrl = String(request?.url || '')
    if (!reqUrl) return false
    if (reqUrl.startsWith('about:')) return true
    if (reqUrl.startsWith('blob:')) return true

    const isTopFrame = request?.isTopFrame !== false
    if (!isTopFrame) return true

    if (!reqUrl.includes('novowellness.ai')) return false
    return true
  }, [])

  const theme = React.useMemo(() => {
    const accent = ((topic as any)?.text as string | undefined) || '#1D4ED8'
    return {
      accent,
      cardBorder: hexToRgba(accent, 0.16),
      cardShadow: hexToRgba(accent, 0.18),
      softTint: hexToRgba(accent, 0.07),
    }
  }, [topic])

  const showFallback = failed || !url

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
          {title || 'Learn More'}
        </Text>
       
      </View>

      {!showFallback && (
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${Math.max(0, Math.min(1, progress)) * 100}%` }]} />
        </View>
      )}

      {showFallback ? (
        <ScrollView
          style={styles.scroll}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: insets.bottom + 22 }}
        >
          <View style={styles.titleWrap}>
            {topicImageSource ? (
              <View style={[styles.heroAvatar, { borderColor: theme.cardBorder }]}> 
                <Image source={topicImageSource as any} style={styles.heroImg} resizeMode="cover" />
              </View>
            ) : null}
            <Text style={styles.pageTitle}>{topic?.title || title || 'Safety Topic'}</Text>
            <Text style={styles.pageSubtitle}>{(learnMore?.intro as any) || topic?.description || ''}</Text>
          </View>

          {((learnMore?.sections as any) || []).map((s: any, idx: number) => (
            <View
              key={`${topicId || 'topic'}_fallback_${idx}`}
              style={[
                styles.sectionCard,
                {
                  borderColor: theme.cardBorder,
                  shadowColor: theme.cardShadow,
                  backgroundColor: 'rgba(255, 255, 255, 0.88)',
                },
              ]}
            >
              <Text style={[styles.sectionTitle, { color: theme.accent }]}>{s.title}</Text>
              {(s.body || []).map((p: string, pIdx: number) => (
                <Text key={`${topicId || 'topic'}_fallback_${idx}_p_${pIdx}`} style={styles.sectionText}>
                  {p}
                </Text>
              ))}
              {!!(s.bullets && s.bullets.length) && (
                <View style={styles.bulletList}>
                  {s.bullets.map((b: string, bIdx: number) => (
                    <View key={`${topicId || 'topic'}_fallback_${idx}_b_${bIdx}`} style={styles.bulletRow}>
                      <View style={[styles.bulletDot, { backgroundColor: hexToRgba(theme.accent, 0.45) }]} />
                      <Text style={styles.bulletText}>{b}</Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
          ))}

          {!!url && (
            <Pressable
              onPress={() => setFailed(false)}
              android_ripple={{ color: 'rgba(29, 78, 216, 0.12)' }}
              style={({ pressed }) => [styles.tryAgainBtn, pressed && styles.tryAgainBtnPressed]}
            >
              <Text style={styles.tryAgainText}>Try Website View</Text>
            </Pressable>
          )}
        </ScrollView>
      ) : (
        <View style={styles.webWrap}>
          <WebView
            source={{ uri: url }}
            userAgent={userAgent}
            injectedJavaScript={injectedJavaScript}
            onMessage={onMessage}
            onLoadProgress={(e) => setProgress(e.nativeEvent.progress || 0)}
            onHttpError={() => setFailed(true)}
            onError={() => setFailed(true)}
            onShouldStartLoadWithRequest={allowRequest}
            startInLoadingState
            javaScriptEnabled
            domStorageEnabled
            allowsBackForwardNavigationGestures
          />
        </View>
      )}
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
  headerTitle: { flex: 1, paddingHorizontal: 10, fontSize: 15, fontWeight: '800', color: '#0F172A', textAlign: 'center' },

  openBtn: {
    height: 36,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(37, 99, 235, 0.10)',
    borderWidth: 1,
    borderColor: 'rgba(37, 99, 235, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  openText: { fontSize: 12, fontWeight: '900', color: '#1D4ED8' },

  progressTrack: {
    height: 2,
    backgroundColor: 'rgba(15, 23, 42, 0.06)',
    marginHorizontal: 16,
    borderRadius: 999,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: 2,
    backgroundColor: '#1D4ED8',
  },

  webWrap: {
    flex: 1,
    borderTopWidth: 1,
    borderTopColor: 'rgba(15, 23, 42, 0.06)',
    overflow: Platform.OS === 'android' ? 'hidden' : 'visible',
  },

  titleWrap: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 6, alignItems: 'center' },
  heroAvatar: {
    width: 58,
    height: 58,
    borderRadius: 999,
    overflow: 'hidden',
    borderWidth: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.90)',
    marginBottom: 10,
  },
  heroImg: { width: '100%', height: '100%' },
  pageTitle: { fontSize: 22, fontWeight: '900', color: '#0F172A', textAlign: 'center', lineHeight: 28 },
  pageSubtitle: { marginTop: 8, fontSize: 12, fontWeight: '700', color: 'rgba(15, 23, 42, 0.70)', textAlign: 'center', lineHeight: 18 },

  sectionCard: {
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1.5,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 4,
  },
  sectionTitle: { fontSize: 15, fontWeight: '900' },
  sectionText: { marginTop: 10, fontSize: 13, fontWeight: '700', color: 'rgba(15, 23, 42, 0.76)', lineHeight: 19 },

  bulletList: { marginTop: 10 },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 10 },
  bulletDot: { width: 6, height: 6, borderRadius: 999, marginTop: 7, marginRight: 10 },
  bulletText: { flex: 1, fontSize: 13, fontWeight: '700', color: 'rgba(15, 23, 42, 0.74)', lineHeight: 19 },

  tryAgainBtn: {
    marginTop: 16,
    marginHorizontal: 16,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(29, 78, 216, 0.10)',
    borderWidth: 1,
    borderColor: 'rgba(29, 78, 216, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  tryAgainBtnPressed: { opacity: Platform.OS === 'ios' ? 0.92 : 1, transform: [{ scale: Platform.OS === 'ios' ? 0.99 : 1 }] },
  tryAgainText: { fontSize: 13, fontWeight: '900', color: '#1D4ED8' },
})
