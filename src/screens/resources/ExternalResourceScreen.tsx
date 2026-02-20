import React from 'react'
import { View, Text, ActivityIndicator, Linking, StatusBar, TouchableOpacity } from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import Icon from 'react-native-vector-icons/Ionicons'
import { Colors } from '../../theme/colors'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import type { ResourcesStackParamList } from '../../navigation/ResourcesStack'

export default function ExternalResourceScreen({ route, navigation }: NativeStackScreenProps<ResourcesStackParamList, 'ExternalResource'>) {
  const { title, url } = route.params
  const insets = useSafeAreaInsets()

  const WebView = React.useMemo(() => {
    try {
      return require('react-native-webview').WebView as any
    } catch {
      return null
    }
  }, [])

  React.useEffect(() => {
    if (!WebView) {
      Linking.openURL(url).catch(() => {})
    }
  }, [WebView, url])

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }} edges={['bottom']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      <LinearGradient
        colors={[Colors.primary, Colors.primary]}
        style={{ paddingTop: insets.top + 6, paddingHorizontal: 16, paddingBottom: 12 }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.goBack()}
            style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.22)' }}
          >
            <Icon name="chevron-back" size={20} color="#FFF" />
          </TouchableOpacity>
          <Text style={{ color: '#FFF', fontSize: 18, fontWeight: '800', flex: 1 }} numberOfLines={1}>
            {title}
          </Text>
        </View>
      </LinearGradient>

      {WebView ? (
        <WebView
          source={{ uri: url }}
          style={{ flex: 1, backgroundColor: Colors.background }}
          startInLoadingState
          renderLoading={() => (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
              <ActivityIndicator color={Colors.primaryLavenderDeep} />
              <Text style={{ marginTop: 8, color: Colors.textMuted }}>Loading…</Text>
            </View>
          )}
          allowsBackForwardNavigationGestures
          javaScriptEnabled
          domStorageEnabled
          scalesPageToFit
        />
      ) : (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 }}>
          <Text style={{ color: Colors.textMuted, textAlign: 'center' }}>Opening in your browser…</Text>
        </View>
      )}
    </SafeAreaView>
  )
}
