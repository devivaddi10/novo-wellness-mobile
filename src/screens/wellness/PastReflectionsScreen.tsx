import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  FlatList,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import { RootState } from '../../store/Store';

const PASTEL_ROTATION = [
  { bg: 'rgba(237,233,254,0.92)', ring: 'rgba(167,139,250,0.28)' },
  { bg: 'rgba(219,234,254,0.92)', ring: 'rgba(96,165,250,0.25)' },
  { bg: 'rgba(220,252,231,0.92)', ring: 'rgba(34,197,94,0.22)' },
  { bg: 'rgba(255,237,213,0.92)', ring: 'rgba(251,146,60,0.22)' },
  { bg: 'rgba(254,249,195,0.92)', ring: 'rgba(250,204,21,0.22)' },
  { bg: 'rgba(252,231,243,0.92)', ring: 'rgba(244,114,182,0.22)' },
];

const TIP_EMOJI_FALLBACK = '🙂';

const moodEmojiMap: Record<string, string> = {
  terrible: '😫',
  bad: '😞',
  meh: '😐',
  okay: '🙂',
  good: '😄',
  great: '😁',
  super: '🤩',
  amazing: '😎',
  awesome: '🥳',
  perfect: '✨',
  sad: '😞',
  anxious: '😟',
  happy: '😄',
};

const PastReflectionsScreen = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const { entries } = useSelector((state: RootState) => state.journal);

  const journalStatus = (useSelector((state: RootState) => (state.journal as any)?.status) as
    | 'idle'
    | 'loading'
    | 'failed'
    | undefined) ?? 'idle';
  const journalError = useSelector((state: RootState) => (state.journal as any)?.error) as string | undefined;

  const PAGE_SIZE = 10;
  const totalPages = Math.max(1, Math.ceil(entries.length / PAGE_SIZE));
  const [page, setPage] = useState(1);

  const endReachedDuringMomentum = useRef(false);

  const listEnterAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    listEnterAnim.setValue(0);
    Animated.timing(listEnterAnim, {
      toValue: 1,
      duration: 240,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [listEnterAnim]);

  useEffect(() => {
    setPage((p) => Math.min(p, totalPages));
  }, [totalPages]);

  const visibleEntries = useMemo(() => {
    const max = page * PAGE_SIZE;
    return entries.slice(0, max);
  }, [entries, page]);

  const [expandedId, setExpandedId] = useState<string | null>(null);
  const modalAnim = useRef(new Animated.Value(0)).current;

  const expandedEntry = useMemo(() => {
    if (!expandedId) return null;
    return entries.find(e => e.id === expandedId) || null;
  }, [entries, expandedId]);

  const openEntry = (id: string) => {
    setExpandedId(id);
    modalAnim.setValue(0);
    Animated.spring(modalAnim, { toValue: 1, useNativeDriver: true, speed: 16, bounciness: 8 }).start();
  };

  const closeEntry = () => {
    Animated.timing(modalAnim, { toValue: 0, duration: 180, useNativeDriver: true }).start(() => setExpandedId(null));
  };

  return (
    <LinearGradient colors={['#F5F3FF', '#ECFEFF', '#F0F9FF']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.container}>
      <View style={[styles.topBar, { paddingTop: Math.max(12, insets.top + 8) }]}>
        <TouchableOpacity activeOpacity={0.85} onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Past Reflections</Text>
          <Text style={styles.subtitle}>
            Showing {Math.min(entries.length, page * PAGE_SIZE)} of {entries.length}
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        {journalStatus === 'failed' ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>⚠️</Text>
            <Text style={styles.emptyText}>{journalError || 'Something went wrong. Please try again.'}</Text>
          </View>
        ) : journalStatus === 'loading' ? (
          <View>
            {[0, 1, 2, 3, 4].map((i) => (
              <View key={`sk-${i}`} style={styles.skeletonCard} />
            ))}
          </View>
        ) : entries.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIlloCircle}>
              <LinearGradient
                colors={['rgba(167,139,250,0.28)', 'rgba(96,165,250,0.18)', 'rgba(34,197,94,0.10)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.emptyIlloGradient}
              />
              <Text style={styles.emptyEmoji}>📝</Text>
            </View>
            <Text style={styles.emptyText}>No reflections yet — your first entry will appear here.</Text>
          </View>
        ) : (
          <Animated.View
            style={{
              flex: 1,
              opacity: listEnterAnim,
              transform: [
                {
                  translateY: listEnterAnim.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }),
                },
              ],
            }}
          >
            <FlatList
              data={visibleEntries}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: Math.max(16, insets.bottom + 88) }}
              onMomentumScrollBegin={() => {
                endReachedDuringMomentum.current = false;
              }}
              onEndReachedThreshold={0.35}
              onEndReached={() => {
                if (endReachedDuringMomentum.current) return;
                if (page >= totalPages) return;
                endReachedDuringMomentum.current = true;
                setPage((p) => Math.min(totalPages, p + 1));
              }}
              ListFooterComponent={
                page < totalPages ? (
                  <View style={styles.footerRow}>
                    <Pressable
                      onPress={() => setPage((p) => Math.min(totalPages, p + 1))}
                      style={({ pressed }) => [styles.pageNavBtn, pressed && { transform: [{ scale: 0.98 }] }]}
                    >
                      <Text style={styles.pageNavText}>Load more</Text>
                    </Pressable>
                  </View>
                ) : (
                  <View style={styles.footerRow}>
                    <Text style={styles.footerText}>You’re all caught up.</Text>
                  </View>
                )
              }
              renderItem={({ item, index }) => {
                const dateObj = new Date(item.date);
                const accent = PASTEL_ROTATION[index % PASTEL_ROTATION.length];
                const moodEmoji = item.mood ? moodEmojiMap[item.mood] || TIP_EMOJI_FALLBACK : TIP_EMOJI_FALLBACK;

                return (
                  <TouchableOpacity
                    activeOpacity={0.92}
                    onPress={() => openEntry(item.id)}
                    style={[styles.card, { backgroundColor: accent.bg, borderColor: accent.ring }]}
                  >
                    <View style={styles.cardTopRow}>
                      <Text style={styles.cardDate}>{dateObj.toLocaleString()}</Text>
                      <Text style={styles.cardMood}>{moodEmoji}</Text>
                    </View>
                    <Text style={styles.cardPrompt} numberOfLines={1}>
                      {item.prompt || 'Free Reflection'}
                    </Text>
                    <Text style={styles.cardPreview} numberOfLines={4}>
                      {item.content}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
          </Animated.View>
        )}
      </View>

      <Modal visible={!!expandedEntry} transparent animationType="none" onRequestClose={closeEntry}>
        <Pressable style={styles.backdrop} onPress={closeEntry}>
          <Animated.View
            style={{
              ...StyleSheet.absoluteFillObject,
              backgroundColor: 'rgba(15,23,42,0.26)',
              opacity: modalAnim,
            }}
          />
        </Pressable>

        {expandedEntry ? (
          <Animated.View
            style={[
              styles.modalCard,
              {
                top: insets.top + 26,
                left: 16,
                right: 16,
                bottom: Math.max(16, insets.bottom + 24),
                opacity: modalAnim,
                transform: [
                  { scale: modalAnim.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1] }) },
                  { translateY: modalAnim.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) },
                ],
              },
            ]}
          >
            <View style={styles.modalHeaderRow}>
              <Text style={styles.modalTitle}>{expandedEntry.prompt || 'Free Reflection'}</Text>
              <TouchableOpacity activeOpacity={0.85} onPress={closeEntry} style={styles.modalCloseBtn}>
                <Text style={styles.modalCloseText}>✕</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.modalMeta}>
              {new Date(expandedEntry.date).toLocaleString()} • {expandedEntry.mood ? moodEmojiMap[expandedEntry.mood] || TIP_EMOJI_FALLBACK : TIP_EMOJI_FALLBACK}
            </Text>
            <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 12 }}>
              <Text style={styles.modalBody}>{expandedEntry.content}</Text>
            </ScrollView>
          </Animated.View>
        ) : null}
      </Modal>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.78)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  backText: {
    fontSize: 20,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.75)',
    marginTop: -2,
  },
  title: {
    fontSize: 18,
    fontWeight: '900',
    color: '#0F172A',
  },
  subtitle: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.55)',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  card: {
    borderRadius: 22,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 14,
    elevation: 2,
    overflow: 'hidden',
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  cardDate: {
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.55)',
  },
  cardMood: {
    fontSize: 14,
    color: 'rgba(15,23,42,0.55)',
  },
  cardPrompt: {
    fontSize: 13,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 6,
  },
  cardPreview: {
    fontSize: 13,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.72)',
    lineHeight: 19,
  },
  skeletonCard: {
    height: 92,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.72)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    marginBottom: 12,
    overflow: 'hidden',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.10)',
    borderStyle: 'dashed',
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.72)',
    overflow: 'hidden',
  },
  emptyIlloCircle: {
    width: 84,
    height: 84,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(99,102,241,0.16)',
    backgroundColor: 'rgba(255,255,255,0.72)',
    overflow: 'hidden',
  },
  emptyIlloGradient: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.9,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 14,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.72)',
    textAlign: 'center',
  },
  footerRow: {
    paddingTop: 6,
    paddingBottom: 12,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.55)',
  },
  pageNavBtn: {
    paddingHorizontal: 12,
    height: 34,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.72)',
    borderWidth: 1,
    borderColor: 'rgba(99,102,241,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageNavBtnDisabled: {
    opacity: 0.5,
  },
  pageNavText: {
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(79,70,229,0.95)',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  modalCard: {
    position: 'absolute',
    borderRadius: 26,
    padding: 16,
    backgroundColor: 'rgba(255,255,255,0.94)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 6,
    overflow: 'hidden',
  },
  modalHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  modalTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '900',
    color: '#0F172A',
    paddingRight: 10,
  },
  modalCloseBtn: {
    width: 34,
    height: 34,
    borderRadius: 999,
    backgroundColor: 'rgba(15,23,42,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCloseText: {
    fontSize: 14,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.65)',
  },
  modalMeta: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.55)',
  },
  modalBody: {
    fontSize: 14,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.78)',
    lineHeight: 21,
  },
});

export default PastReflectionsScreen;
