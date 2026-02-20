import React, { useMemo, useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Modal,
  Dimensions,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Vibration,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { setMood } from '../../store/slices/moodSlice';
import { RootState } from '../../store/Store';
import Svg, { Line, Rect } from 'react-native-svg';
import { Colors } from '../../theme/colors';
import Icon from 'react-native-vector-icons/Ionicons';

const MOODS = [
  { id: 'happy', emoji: '😀', label: 'Happy', ring: '#FBBF24', bg: '#FEF3C7', icon: 'sunny' },
  { id: 'calm', emoji: '😌', label: 'Calm', ring: '#60A5FA', bg: '#DBEAFE', icon: 'leaf' },
  { id: 'sad', emoji: '😔', label: 'Sad', ring: '#A78BFA', bg: '#EDE9FE', icon: 'rainy' },
  { id: 'angry', emoji: '😡', label: 'Angry', ring: '#FB7185', bg: '#FFE4E6', icon: 'flame' },
  { id: 'anxious', emoji: '😟', label: 'Anxious', ring: '#FB923C', bg: '#FFEDD5', icon: 'alert-circle' },
  { id: 'depressed', emoji: '😞', label: 'Depressed', ring: '#818CF8', bg: '#E0E7FF', icon: 'cloud' },
  { id: 'tired', emoji: '🥱', label: 'Tired', ring: '#94A3B8', bg: '#F1F5F9', icon: 'battery-dead' },
  { id: 'okay', emoji: '🙂', label: 'Okay', ring: '#22C55E', bg: '#DCFCE7', icon: 'checkmark-circle' },
  { id: 'meh', emoji: '😐', label: 'Neutral', ring: '#A3A3A3', bg: '#F3F4F6', icon: 'remove-circle' },
  { id: 'excited', emoji: '🤩', label: 'Excited', ring: '#34D399', bg: '#D1FAE5', icon: 'star' },
  { id: 'grateful', emoji: '🙏', label: 'Grateful', ring: '#F472B6', bg: '#FCE7F3', icon: 'heart' },
  { id: 'terrible', emoji: '😫', label: 'Overwhelmed', ring: '#F87171', bg: '#FEE2E2', icon: 'thunderstorm' },
  { id: 'amazing', emoji: '😎', label: 'Energized', ring: '#06B6D4', bg: '#CFFAFE', icon: 'flash' },
];

const MOOD_SCALE: Record<string, number> = {
  terrible: 1,
  anxious: 2.4,
  depressed: 2.8,
  sad: 3,
  angry: 3.4,
  tired: 4,
  meh: 5.2,
  okay: 6.4,
  calm: 7.2,
  happy: 8.2,
  excited: 9.2,
  grateful: 9.6,
  amazing: 10,
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const barColorFor = (score: number) => {
  if (score <= 3) return '#F97316';
  if (score <= 6.2) return '#F59E0B';
  return '#22C55E';
};

const barBgFor = (score: number) => {
  if (score <= 3) return 'rgba(249, 115, 22, 0.18)';
  if (score <= 6.2) return 'rgba(245, 158, 11, 0.18)';
  return 'rgba(34, 197, 94, 0.18)';
};

const barFillForMood = (moodId: string) => {
  return MOODS.find(m => m.id === moodId)?.ring || 'rgba(79, 70, 229, 0.92)';
};

const barBgForMood = (moodId: string) => {
  return MOODS.find(m => m.id === moodId)?.bg || 'rgba(79, 70, 229, 0.10)';
};

const toDayKey = (d: Date) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const sameDay = (a: Date, b: Date) => toDayKey(a) === toDayKey(b);

const encourageForMood = (moodId: string) => {
  switch (moodId) {
    case 'happy':
      return 'So glad to hear that. Keep doing what’s working.';
    case 'calm':
      return 'Beautiful. Protect this calm with a small pause today.';
    case 'depressed':
      return 'You’re not alone. Consider reaching out to someone you trust today.';
    case 'sad':
      return 'I’m here with you. Gentle steps are enough for today.';
    case 'angry':
      return 'That’s valid. A few slow breaths can help your body settle.';
    case 'anxious':
      return 'You’re safe. Try grounding: name 3 things you can see.';
    case 'tired':
      return 'Be kind to yourself. Rest is productive, too.';
    case 'grateful':
      return 'That’s wonderful. Savor it for a moment.';
    case 'excited':
      return 'Love this energy. Channel it into one small win today.';
    case 'terrible':
      return 'You’re not alone. Small support counts—one step at a time.';
    case 'meh':
      return 'Neutral days are normal. A tiny check-in is still progress.';
    case 'okay':
      return 'Steady is good. Keep taking care of yourself.';
    case 'amazing':
      return 'Amazing. Celebrate it and share that energy with your day.';
    default:
      return 'Thank you for checking in with yourself today.';
  }
};

const MoodScreen = ({ onScrollY }: { onScrollY?: (y: number) => void }) => {
  const dispatch = useDispatch();
  const insets = useSafeAreaInsets();
  const [pendingMood, setPendingMood] = useState<string | null>(null);
  const [sheetVisible, setSheetVisible] = useState(false);
  const [pickerMode] = useState<'quick'>('quick');
  const [snackbarText, setSnackbarText] = useState<string | null>(null);
  const [successPulse, setSuccessPulse] = useState(false);
  const [successLabel, setSuccessLabel] = useState('Saved');
  const [activePointIdx, setActivePointIdx] = useState<number | null>(null);
  const [range, setRange] = useState<7 | 14 | 30 | 'monthly'>(7);
  const [loggingDateISO, setLoggingDateISO] = useState<string | null>(null);
  const [calendarMonth, setCalendarMonth] = useState(() => new Date());
  const [calendarSelectedISO, setCalendarSelectedISO] = useState(() => new Date().toISOString());
  const [rangeTrackW, setRangeTrackW] = useState(0);
  const [historyView, setHistoryView] = useState<'list' | 'calendar'>('list');

  const chartW = Math.min(360, Math.max(300, Dimensions.get('window').width - 32 - 32));
  const chartH = 140;

  const snackbarAnim = useRef(new Animated.Value(0)).current;
  const pickerAnim = useRef(new Animated.Value(0)).current;
  const successAnim = useRef(new Animated.Value(0)).current;
  const heroAnim = useRef(new Animated.Value(0)).current;
  const heroConfirmAnim = useRef(new Animated.Value(0)).current;
  const heroEmojiInAnim = useRef(new Animated.Value(0)).current;
  const rangeAnim = useRef(new Animated.Value(0)).current;
  const moodPress = useRef(MOODS.map(() => new Animated.Value(1))).current;
  const insightPress = useRef([new Animated.Value(1), new Animated.Value(1), new Animated.Value(1)]).current;
  const streakPress = useRef([new Animated.Value(1), new Animated.Value(1), new Animated.Value(1)]).current;
  const boostPress = useRef([new Animated.Value(1), new Animated.Value(1), new Animated.Value(1)]).current;
  const moodHistory = useSelector((state: RootState) => state.mood.moodHistory);

  const todayKey = useMemo(() => toDayKey(new Date()), []);
  const todayEntry = useMemo(() => {
    const idx = moodHistory.findIndex(e => toDayKey(new Date(e.date)) === todayKey);
    return idx >= 0 ? moodHistory[idx] : undefined;
  }, [moodHistory, todayKey]);

  const moodByDayKey = useMemo(() => {
    const map = new Map<string, { mood: string; date: string; note?: string }>();
    moodHistory.forEach(e => {
      map.set(toDayKey(new Date(e.date)), e);
    });
    return map;
  }, [moodHistory]);

  const calendarSelectedDate = useMemo(() => new Date(calendarSelectedISO), [calendarSelectedISO]);
  const calendarSelectedEntry = useMemo(() => {
    return moodByDayKey.get(toDayKey(calendarSelectedDate));
  }, [moodByDayKey, calendarSelectedDate]);

  const rangeIdx = range === 7 ? 0 : range === 14 ? 1 : range === 30 ? 2 : 3;

  useEffect(() => {
    Animated.spring(rangeAnim, { toValue: rangeIdx, useNativeDriver: true, speed: 18, bounciness: 6 }).start();
  }, [rangeIdx, rangeAnim]);

  useEffect(() => {
    if (!sheetVisible) return;
    pickerAnim.setValue(0);
    Animated.spring(pickerAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 18,
      bounciness: 6,
    }).start();
  }, [sheetVisible, pickerAnim]);

  useEffect(() => {
    heroAnim.setValue(0);
    Animated.timing(heroAnim, { toValue: 1, duration: 300, useNativeDriver: true }).start();
  }, [heroAnim]);

  useEffect(() => {
    heroEmojiInAnim.setValue(0);
    Animated.timing(heroEmojiInAnim, { toValue: 1, duration: 240, useNativeDriver: true }).start();
  }, [heroEmojiInAnim]);

  const openPickerForDate = (d: Date, mode: 'quick' | 'edit' = 'edit') => {
    setActivePointIdx(null);
    const key = toDayKey(d);
    const existing = moodByDayKey.get(key);
    setLoggingDateISO(d.toISOString());
    setPendingMood(existing?.mood || null);
    setSheetVisible(true);
  };

  const triggerSuccess = (label: string) => {
    setSnackbarText(null);
    setSuccessLabel(label);
    setSuccessPulse(true);
    successAnim.setValue(0);
    Animated.sequence([
      Animated.spring(successAnim, { toValue: 1, useNativeDriver: true, speed: 22, bounciness: 10 }),
      Animated.delay(900),
      Animated.timing(successAnim, { toValue: 0, duration: 220, useNativeDriver: true }),
    ]).start(() => setSuccessPulse(false));
  };

  const closeSheet = () => {
    Animated.timing(pickerAnim, { toValue: 0, duration: 160, useNativeDriver: true }).start(() => {
      setSheetVisible(false);
      setPendingMood(null);
      setLoggingDateISO(null);
    });
  };

  const showSnackbar = (text: string) => {
    setSnackbarText(text);
    snackbarAnim.setValue(0);
    Animated.timing(snackbarAnim, {
      toValue: 1,
      duration: 260,
      useNativeDriver: true,
    }).start();

    setTimeout(() => {
      Animated.timing(snackbarAnim, {
        toValue: 0,
        duration: 220,
        useNativeDriver: true,
      }).start(() => setSnackbarText(null));
    }, 1600);
  };

  const handleMoodPick = (moodId: string) => {
    setPendingMood(moodId);
    Vibration.vibrate(8);

    heroConfirmAnim.setValue(0);
    Animated.sequence([
      Animated.timing(heroConfirmAnim, { toValue: 1, duration: 120, useNativeDriver: true }),
      Animated.timing(heroConfirmAnim, { toValue: 0, duration: 160, useNativeDriver: true }),
    ]).start();

    dispatch(setMood({ mood: moodId, dateISO: loggingDateISO || undefined }));
    Vibration.vibrate(10);
    triggerSuccess('Mood Updated');
    setTimeout(() => closeSheet(), 160);
  };

  const animatePress = (anim: Animated.Value, toValue = 0.97) => {
    Animated.spring(anim, { toValue, useNativeDriver: true, speed: 26, bounciness: 0 }).start();
  };

  const animateRelease = (anim: Animated.Value) => {
    Animated.spring(anim, { toValue: 1, useNativeDriver: true, speed: 18, bounciness: 6 }).start();
  };

  const todayLabel = useMemo(
    () => new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    []
  );

  const heroDay = useMemo(() => new Date().toLocaleDateString('en-US', { weekday: 'short' }), []);

  const heroShortDate = useMemo(
    () => new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short' }),
    []
  );

  const todayEncouragement = useMemo(() => {
    if (!todayEntry?.mood) return 'No pressure. A quick check-in can help you feel supported.';
    return encourageForMood(todayEntry.mood);
  }, [todayEntry?.mood]);

  const loggingLabel = useMemo(() => {
    const d = loggingDateISO ? new Date(loggingDateISO) : new Date();
    return sameDay(d, new Date()) ? 'Today' : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }, [loggingDateISO]);

  const series = useMemo(() => {
    const end = new Date();
    const start = new Date(end);
    start.setHours(0, 0, 0, 0);

    if (range === 'monthly') {
      start.setFullYear(end.getFullYear(), end.getMonth(), 1);
    } else {
      start.setDate(start.getDate() - (range - 1));
    }

    const filtered = moodHistory
      .filter(e => {
        const t = new Date(e.date);
        return t.getTime() >= start.getTime();
      })
      .slice()
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    const byDay = new Map<string, { mood: string; date: string; note?: string }>();
    filtered.forEach(e => {
      byDay.set(toDayKey(new Date(e.date)), e);
    });

    return Array.from(byDay.values()).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [moodHistory, range]);

  const moodMeta = useMemo(() => {
    const map: Record<string, { emoji: string; label: string; ring: string; bg: string }> = {};
    MOODS.forEach(m => {
      map[m.id] = { emoji: m.emoji, label: m.label, ring: m.ring, bg: m.bg };
    });
    return map;
  }, []);

  const calendarCells = useMemo(() => {
    const y = calendarMonth.getFullYear();
    const m = calendarMonth.getMonth();
    const monthStart = new Date(y, m, 1);
    const startDow = monthStart.getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const cells: Array<Date | null> = [];

    for (let i = 0; i < startDow; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(y, m, d));

    const remainder = (7 - (cells.length % 7)) % 7;
    for (let i = 0; i < remainder; i++) cells.push(null);

    return cells;
  }, [calendarMonth]);

  const monthLabel = useMemo(() => {
    return calendarMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }, [calendarMonth]);

  const weeklyStats = useMemo(() => {
    const end = new Date();
    end.setHours(0, 0, 0, 0);
    const start = new Date(end);
    start.setDate(start.getDate() - 6);

    const entries = moodHistory.filter(e => {
      const d = new Date(e.date);
      d.setHours(0, 0, 0, 0);
      return d.getTime() >= start.getTime() && d.getTime() <= end.getTime();
    });

    const scores = entries.map(e => MOOD_SCALE[e.mood] || 0).filter(v => v > 0);
    const avg = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
    const vibe = avg ? Math.round(avg * 10) / 10 : 0;

    let trend: 'Positive' | 'Neutral' | 'Negative' = 'Neutral';
    if (avg >= 7.2) trend = 'Positive';
    else if (avg <= 4.2) trend = 'Negative';

    return {
      vibe,
      checkIns: entries.length,
      trend,
    };
  }, [moodHistory]);

  const streaks = useMemo(() => {
    const keys = Array.from(moodByDayKey.keys()).sort();

    let longest = 0;
    let curRun = 0;
    let prev: Date | null = null;

    keys.forEach(k => {
      const d = new Date(k);
      d.setHours(0, 0, 0, 0);
      if (prev && d.getTime() - prev.getTime() === 86400000) curRun += 1;
      else curRun = 1;
      longest = Math.max(longest, curRun);
      prev = d;
    });

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let current = 0;
    for (let i = 0; i < 365; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = toDayKey(d);
      if (moodByDayKey.has(key)) current += 1;
      else break;
    }

    return { current, longest };
  }, [moodByDayKey]);

  const mostCommonMood = useMemo(() => {
    const counts: Record<string, number> = {};
    moodHistory.forEach(e => {
      counts[e.mood] = (counts[e.mood] || 0) + 1;
    });
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    if (!top) return null;
    const mood = MOODS.find(m => m.id === top[0]);
    return mood ? { id: mood.id, label: mood.label, emoji: mood.emoji, ring: mood.ring, bg: mood.bg } : null;
  }, [moodHistory]);

  const heatmapData = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(today);
    start.setDate(today.getDate() - 34);
    const data: Array<{ key: string; mood?: string; level: number }> = [];
    for (let i = 0; i < 35; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      const key = toDayKey(d);
      const entry = moodByDayKey.get(key);
      const score = entry ? (MOOD_SCALE[entry.mood] || 0) : 0;
      const level = !score ? 0 : score <= 4.2 ? 1 : score <= 7.2 ? 2 : 3;
      data.push({ key, mood: entry?.mood, level });
    }
    return data;
  }, [moodByDayKey]);

  const barPoints = useMemo(() => {
    if (!series.length) return [] as Array<{ x: number; y: number; h: number; w: number; dateLabel: string; moodId: string; score: number }>;
    const padX = 12;
    const padY = 14;
    const innerW = chartW - padX * 2;
    const innerH = chartH - padY * 2;
    const gap = series.length >= 12 ? 6 : 8;
    const bw = Math.max(10, Math.min(22, (innerW - gap * (series.length - 1)) / series.length));
    const maxV = 10;
    const minV = 0;

    return series.map((e, idx) => {
      const score = MOOD_SCALE[e.mood] || 0;
      const t = clamp01((score - minV) / (maxV - minV));
      const h = Math.max(6, t * innerH);
      const x = padX + idx * (bw + gap);
      const y = padY + (innerH - h);
      const d = new Date(e.date);
      const dateLabel = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      return { x, y, h, w: bw, dateLabel, moodId: e.mood, score };
    });
  }, [series, chartW, chartH]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <View style={styles.container}>
        <Modal transparent visible={sheetVisible} animationType="none" onRequestClose={closeSheet}>
          <Animated.View
            style={[
              styles.pickerBackdrop,
              { opacity: pickerAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 1] }) },
            ]}
          >
            <TouchableOpacity activeOpacity={1} style={styles.pickerBackdropTouch} onPress={closeSheet} />
            <Animated.View
              style={[
                styles.pickerCardWrap,
                {
                  opacity: pickerAnim,
                  transform: [
                    { translateY: pickerAnim.interpolate({ inputRange: [0, 1], outputRange: [34, 0] }) },
                    { scale: pickerAnim.interpolate({ inputRange: [0, 1], outputRange: [0.98, 1] }) },
                  ],
                  paddingBottom: Math.max(18, insets.bottom + 18),
                },
              ]}
            >
              <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                <View style={styles.pickerCard}>
                  <View style={styles.pickerHandle} />

                  <View style={styles.pickerHeaderRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.pickerTitle}>How are you feeling?</Text>
                      <Text style={styles.pickerSub}>Every feeling matters • {loggingLabel}</Text>
                    </View>
                    <TouchableOpacity activeOpacity={0.85} onPress={closeSheet} style={styles.pickerX}>
                      <Icon name="close" size={18} color={'rgba(15,23,42,0.72)'} />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.pickerGrid}>
                    {MOODS.map((m, idx) => {
                      const active = pendingMood === m.id;
                      const press = moodPress[idx] || moodPress[0];
                      return (
                        <Animated.View key={m.id} style={[styles.pickerItem, { transform: [{ scale: press }] }]}>
                          <TouchableOpacity
                            activeOpacity={0.92}
                            onPress={() => handleMoodPick(m.id)}
                            onPressIn={() => {
                              Animated.spring(press, { toValue: 0.96, useNativeDriver: true, speed: 26, bounciness: 0 }).start();
                            }}
                            onPressOut={() => {
                              Animated.spring(press, { toValue: 1, useNativeDriver: true, speed: 18, bounciness: 6 }).start();
                            }}
                          >
                            <View
                              style={[
                                styles.pickerMoodCard,
                                { backgroundColor: m.bg },
                                active && styles.pickerMoodCardActive,
                                active && { borderColor: m.ring, shadowColor: m.ring },
                              ]}
                            >
                              <View style={[styles.pickerMoodIconWrap, { backgroundColor: 'rgba(255,255,255,0.6)' }]}>
                                <Text style={[styles.pickerMoodEmoji, { color: m.ring }]}>{m.emoji}</Text>
                              </View>
                              <Text style={[styles.pickerMoodLabel, { color: m.ring }]} numberOfLines={1}>
                                {m.label}
                              </Text>
                            </View>
                          </TouchableOpacity>
                        </Animated.View>
                      );
                    })}
                  </View>

                  {null}
                </View>
              </KeyboardAvoidingView>
            </Animated.View>
          </Animated.View>
        </Modal>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.scrollContent, { paddingBottom: Math.max(170, insets.bottom + 120) }]}
          scrollEventThrottle={16}
          onScroll={(e) => {
            const y = e.nativeEvent.contentOffset?.y ?? 0;
            onScrollY?.(y);
          }}
        >
          <Animated.View style={{ opacity: heroAnim }}>
            <View
              style={[
                styles.primaryMoodCard,
                todayEntry?.mood && {
                  backgroundColor: moodMeta[todayEntry.mood]?.bg || 'rgba(255,255,255,0.98)',
                  borderColor: 'rgba(0,0,0,0.05)',
                },
              ]}
            >
              <View style={styles.heroTopRow}>
                <Text style={styles.heroQuestion}>How are you feeling today?</Text>
                <Text style={styles.heroDayText}>{heroShortDate}</Text>
              </View>

              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => openPickerForDate(new Date(), 'quick')}
                style={styles.heroEmojiTap}
              >
                <View pointerEvents="none" style={styles.heroBubbles}>
                  <View style={styles.heroBubbleA} />
                  <View style={styles.heroBubbleB} />
                  <View style={styles.heroBubbleC} />
                </View>
                <Animated.View
                  style={{
                    transform: [
                      {
                        scale: heroEmojiInAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0.98, 1],
                        }),
                      },
                      {
                        scale: heroConfirmAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [1, 1.03],
                        }),
                      },
                    ],
                  }}
                >
                  <View
                    style={[
                      styles.heroEmojiCircle,
                      {
                        backgroundColor: todayEntry?.mood ? moodMeta[todayEntry.mood]?.bg || '#F5F3FF' : '#F5F3FF',
                        borderColor: todayEntry?.mood ? moodMeta[todayEntry.mood]?.ring || 'rgba(0,0,0,0.04)' : 'rgba(0,0,0,0.04)',
                      },
                    ]}
                  >
                    <Text style={styles.heroEmojiText}>
                      {todayEntry?.mood ? moodMeta[todayEntry.mood]?.emoji || '😌' : '😌'}
                    </Text>
                  </View>
                  {todayEntry?.mood && (
                    <Text style={[styles.heroMoodLabel, { color: moodMeta[todayEntry.mood]?.ring || '#0F172A' }]}>
                      {moodMeta[todayEntry.mood]?.label}
                    </Text>
                  )}
                </Animated.View>
              </TouchableOpacity>

              {!todayEntry?.mood && (
                <Text style={styles.heroTapHint}>Tap to select your mood</Text>
              )}

              {successPulse ? <Text style={styles.heroUpdatedLabel}>Mood Updated</Text> : null}
            </View>
          </Animated.View>

          <View style={styles.insightsRow}>
            {[
              { card: styles.insightCardMint, kicker: 'MOOD TREND', icon: 'trending-up', iconColor: '#16A34A', iconBg: 'rgba(34,197,94,0.15)', value: weeklyStats.trend, unit: '', helper: 'Staying steady' },
              { card: styles.insightCardSky, kicker: 'TOTAL CHECK-INS', icon: 'calendar', iconColor: '#0EA5E9', iconBg: 'rgba(14,165,233,0.15)', value: weeklyStats.checkIns || 0, unit: '', helper: weeklyStats.checkIns ? 'Keep it going!' : 'Start with one check-in today.' },
            ].map((item, idx) => (
              <Animated.View key={idx} style={[{ transform: [{ scale: insightPress[idx] }] }, { flex: 1, marginRight: idx === 0 ? 4 : 0 }]}>
                <TouchableOpacity
                  activeOpacity={0.92}
                  onPressIn={() => animatePress(insightPress[idx])}
                  onPressOut={() => animateRelease(insightPress[idx])}
                  style={[styles.insightCard, item.card]}
                >
                  <View style={styles.insightTopRow}>
                    <Text style={styles.insightKicker}>{item.kicker}</Text>
                    <View style={[styles.insightIconCircle, { backgroundColor: item.iconBg }]}>
                      <Icon name={item.icon as any} size={18} color={item.iconColor} />
                    </View>
                  </View>
                  <Text style={styles.insightValue}>{item.value}<Text style={styles.insightUnit}>{item.unit}</Text></Text>
                  <Text style={styles.insightHelper}>{item.helper}</Text>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>

          <View style={styles.trendRow}>
            <Animated.View style={[{ transform: [{ scale: insightPress[2] }] }, { flex: 1 }]}>
              <TouchableOpacity
                activeOpacity={0.92}
                onPressIn={() => animatePress(insightPress[2])}
                onPressOut={() => animateRelease(insightPress[2])}
                style={[styles.insightCard, styles.insightCardLavender, { marginRight: 0 }]}
              >
                <View style={styles.insightTopRow}>
                  <Text style={styles.insightKicker}>WEEKLY VIBE</Text>
                  <View style={[styles.insightIconCircle, { backgroundColor: 'rgba(139,92,246,0.15)' }]}>
                    <Icon name="happy" size={18} color="#8B5CF6" />
                  </View>
                </View>
                <Text style={styles.insightValue}>{weeklyStats.vibe ? weeklyStats.vibe.toFixed(1) : '—'}<Text style={styles.insightUnit}>/10</Text></Text>
                <Text style={styles.insightHelper}>{weeklyStats.vibe ? 'Hanging in there. We see you!' : 'Log a mood to see your vibe.'}</Text>
              </TouchableOpacity>
            </Animated.View>
          </View>

          <View style={styles.sectionCard}>
            <View style={styles.chartHeaderRow}>
              <Text style={styles.chartTitle}>Mood Flow</Text>
              <Text style={styles.chartHint}>{barPoints.length ? 'Tap a day' : 'No data yet'}</Text>
            </View>

            <View
              style={styles.rangeTrack}
              onLayout={(e) => setRangeTrackW(e.nativeEvent.layout.width)}
            >
              <Animated.View
                pointerEvents="none"
                style={[
                  styles.rangeIndicator,
                  {
                    width: Math.max(0, (rangeTrackW - 4) / 4),
                    transform: [
                      {
                        translateX: rangeAnim.interpolate({
                          inputRange: [0, 1, 2, 3],
                          outputRange: [
                            2,
                            2 + Math.max(0, (rangeTrackW - 4) / 4),
                            2 + Math.max(0, (rangeTrackW - 4) / 4) * 2,
                            2 + Math.max(0, (rangeTrackW - 4) / 4) * 3,
                          ],
                        }),
                      },
                    ],
                  },
                ]}
              />

              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => setRange(7)}
                style={styles.rangeOption}
              >
                <Text style={[styles.rangeOptionText, range === 7 && styles.rangeOptionTextActive]}>7 days</Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => setRange(14)}
                style={styles.rangeOption}
              >
                <Text style={[styles.rangeOptionText, range === 14 && styles.rangeOptionTextActive]}>14 days</Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => setRange(30)}
                style={styles.rangeOption}
              >
                <Text style={[styles.rangeOptionText, range === 30 && styles.rangeOptionTextActive]}>30 days</Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => setRange('monthly')}
                style={styles.rangeOption}
              >
                <Text style={[styles.rangeOptionText, range === 'monthly' && styles.rangeOptionTextActive]}>Monthly</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.chartWrap}>
              <Svg width={chartW} height={chartH}>
                <Line x1={10} y1={chartH - 18} x2={chartW - 10} y2={chartH - 18} stroke={'rgba(15,23,42,0.08)'} strokeWidth={1} />

                {barPoints.map((b, idx) => {
                  const active = activePointIdx === idx;
                  const fill = barFillForMood(b.moodId);
                  const bg = barBgForMood(b.moodId);
                  const r = Math.min(10, b.w / 2);
                  return (
                    <React.Fragment key={idx}>
                      <Rect x={b.x} y={14} width={b.w} height={chartH - 28} rx={r} ry={r} fill={bg} />
                      <Rect x={b.x} y={b.y} width={b.w} height={b.h} rx={r} ry={r} fill={fill} opacity={active ? 1 : 0.92} />
                      <Rect x={b.x - 2} y={12} width={b.w + 4} height={chartH - 24} rx={r} ry={r} fill={'rgba(0,0,0,0)'} onPress={() => setActivePointIdx(idx)} />
                    </React.Fragment>
                  );
                })}
              </Svg>

              {activePointIdx !== null && barPoints[activePointIdx] ? (
                <View style={styles.tooltip}>
                  <Text style={styles.tooltipDate}>{barPoints[activePointIdx].dateLabel}</Text>
                  <Text style={styles.tooltipValue}>
                    {moodMeta[barPoints[activePointIdx].moodId]?.emoji || '🙂'} {moodMeta[barPoints[activePointIdx].moodId]?.label || barPoints[activePointIdx].moodId}{' '}
                    ({(MOOD_SCALE[barPoints[activePointIdx].moodId] || 0).toFixed(1)}/10)
                  </Text>
                </View>
              ) : null}
            </View>
          </View>

          

          {historyView === 'calendar' ? (
          <View style={styles.sectionCard}>
            <View style={styles.calendarHeaderRow}>
              <Text style={styles.chartTitle}>Calendar</Text>
              <View style={styles.calendarMonthRow}>
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => setCalendarMonth(d => new Date(d.getFullYear(), d.getMonth() - 1, 1))}
                  style={styles.calendarNavBtn}
                >
                  <Icon name="chevron-back" size={16} color={'rgba(15,23,42,0.72)'} />
                </TouchableOpacity>
                <Text style={styles.calendarMonthText}>{monthLabel}</Text>
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => setCalendarMonth(d => new Date(d.getFullYear(), d.getMonth() + 1, 1))}
                  style={styles.calendarNavBtn}
                >
                  <Icon name="chevron-forward" size={16} color={'rgba(15,23,42,0.72)'} />
                </TouchableOpacity>
              </View>
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => setHistoryView('list')}
                style={styles.listIconBtn}
              >
                <Icon name="list-outline" size={20} color={'rgba(79, 70, 229, 0.95)'} />
              </TouchableOpacity>
            </View>

            <View style={styles.calendarWeekRow}>
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((w, i) => (
                <Text key={`week-${i}`} style={styles.calendarWeekText}>
                  {w}
                </Text>
              ))}
            </View>

            <View style={styles.calendarGrid}>
              {calendarCells.map((d, i) => {
                if (!d) return <View key={`e-${i}`} style={styles.calendarCell} />;

                const key = toDayKey(d);
                const entry = moodByDayKey.get(key);
                const isSelected = sameDay(d, calendarSelectedDate);
                const isToday = sameDay(d, new Date());
                const mood = entry?.mood;
                const meta = mood ? moodMeta[mood] : undefined;

                return (
                  <TouchableOpacity
                    key={key}
                    activeOpacity={0.85}
                    onPress={() => {
                      if (d && d instanceof Date && !isNaN(d.getTime())) {
                        setCalendarSelectedISO(d.toISOString());
                      }
                    }}
                    style={styles.calendarCell}
                  >
                    <View style={[
                      styles.calendarDayCircle,
                      isToday && styles.calendarDayCircleToday,
                      isSelected && styles.calendarDayCircleSelected,
                    ]}>
                      <Text style={[
                        styles.calendarDayText,
                        isToday && styles.calendarDayTextToday,
                        isSelected && styles.calendarDayTextSelected,
                      ]}>{d.getDate()}</Text>
                    </View>
                    {meta ? (
                      <View style={styles.calendarMoodEmojiWrap}>
                        <Text style={styles.calendarMoodEmoji}>{meta.emoji}</Text>
                      </View>
                    ) : null}
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.calendarDetailCard}>
              <View style={{ flex: 1 }}>
                <Text style={styles.calendarDetailDate}>
                  {sameDay(calendarSelectedDate, new Date())
                    ? 'Today'
                    : calendarSelectedDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                </Text>
                {calendarSelectedEntry?.mood ? (
                  <Text style={styles.calendarDetailMood}>
                    {moodMeta[calendarSelectedEntry.mood]?.emoji || '🙂'} {moodMeta[calendarSelectedEntry.mood]?.label || calendarSelectedEntry.mood}
                  </Text>
                ) : (
                  <Text style={styles.calendarDetailMood}>No mood logged</Text>
                )}
              </View>

              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.calendarCta}
                onPress={() => openPickerForDate(calendarSelectedDate, 'edit')}
              >
                <Text style={styles.calendarCtaText}>{calendarSelectedEntry?.mood ? 'Update' : 'Log'}</Text>
              </TouchableOpacity>
            </View>

            {calendarSelectedEntry?.note ? (
              <View style={[styles.notePreview, { marginTop: 10, marginBottom: 0 }]}>
                <Text style={styles.notePreviewLabel}>Note</Text>
                <Text style={styles.notePreviewText} numberOfLines={3}>
                  {calendarSelectedEntry.note}
                </Text>
              </View>
            ) : null}
          </View>
          ) : null}

          {historyView === 'list' ? (
          <View style={styles.sectionWrap}>
            <View style={styles.reflectionsHeader}>
              <Text style={styles.reflectionsTitle}>Recent Reflections</Text>
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => setHistoryView('calendar')}
                style={styles.calendarIconBtn}
              >
                <Icon name="calendar-outline" size={20} color={'rgba(79, 70, 229, 0.95)'} />
              </TouchableOpacity>
            </View>

            {moodHistory
              .slice()
              .reverse()
              .slice(0, 10)
              .map((entry, idx) => {
                const meta = moodMeta[entry.mood];
                const d = new Date(entry.date);
                const dateLabel = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
                const moodBg = MOODS.find(m => m.id === entry.mood)?.bg || 'rgba(99,102,241,0.10)';
                const moodRing = MOODS.find(m => m.id === entry.mood)?.ring || 'rgba(99,102,241,0.22)';
                return (
                  <TouchableOpacity
                    key={`${entry.date}-${idx}`}
                    activeOpacity={0.92}
                    onPress={() => openPickerForDate(new Date(entry.date), 'edit')}
                    style={styles.reflectionCard}
                  >
                    <View style={styles.reflectionLeft}>
                      <View style={[styles.reflectionEmojiCircle, { backgroundColor: moodBg, borderColor: moodRing }]}>
                        <Text style={styles.reflectionEmoji}>{meta?.emoji || '🙂'}</Text>
                      </View>
                      <View style={styles.reflectionText}>
                        <Text style={styles.reflectionMood}>{meta?.label || entry.mood}</Text>
                        <Text style={styles.reflectionNote} numberOfLines={1}>
                          {dateLabel}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.reflectionDate}>{(MOOD_SCALE[entry.mood] || 0).toFixed(1)}/10</Text>
                  </TouchableOpacity>
                );
              })}
          </View>
          ) : null}
        </ScrollView>

        {snackbarText ? (
          <Animated.View
            style={[
              styles.snackbar,
              {
                transform: [
                  {
                    translateY: snackbarAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [14, 0],
                    }),
                  },
                ],
                opacity: snackbarAnim,
              },
            ]}
          >
            <Text style={styles.snackbarText}>✓ {snackbarText}</Text>
          </Animated.View>
        ) : null}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F6F7FF',
  },
  container: {
    flex: 1,
    backgroundColor: '#F6F7FF',
  },
  pickerBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pickerBackdropTouch: {
    ...StyleSheet.absoluteFillObject,
  },
  pickerCardWrap: {
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickerCard: {
    backgroundColor: 'rgba(255,255,255,0.97)',
    borderRadius: 28,
    padding: 20,
    shadowColor: 'rgba(0, 0, 0, 0.12)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 24,
    elevation: 4,
    width: '100%',
    maxWidth: 320,
  },
  pickerHandle: {
    alignSelf: 'center',
    width: 44,
    height: 5,
    borderRadius: 99,
    backgroundColor: 'rgba(15,23,42,0.14)',
    marginBottom: 10,
  },
  pickerTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 4,
  },
  pickerHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  pickerX: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: 'rgba(15,23,42,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  pickerSub: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.62)',
    marginBottom: 12,
  },
  pickerMoodCard: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  pickerMoodCardActive: {
    backgroundColor: 'rgba(99,102,241,0.12)',
    borderColor: 'rgba(99,102,241,0.4)',
    transform: [{ scale: 1.05 }],
  },
  pickerMoodIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.6)',
  },
  pickerMoodLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.78)',
  },
  pickerMoodEmoji: {
    fontSize: 26,
  },
  pickerGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
  },
  pickerItem: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickerEmojiCircle: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.14,
    shadowRadius: 16,
    elevation: 2,
  },
  pickerEmojiCircleActive: {
    backgroundColor: 'rgba(99,102,241,0.08)',
  },
  pickerEmoji: {
    fontSize: 24,
  },
  pickerLabel: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.72)',
  },
  pickerCloseBtn: {
    marginTop: 8,
    borderRadius: 16,
    backgroundColor: 'rgba(99,102,241,0.10)',
    paddingVertical: 12,
    alignItems: 'center',
  },
  pickerCloseText: {
    fontSize: 13,
    fontWeight: '900',
    color: 'rgba(79, 70, 229, 0.92)',
  },
  sheetTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sheetEmojiCircle: {
    width: 62,
    height: 62,
    borderRadius: 22,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    shadowColor: 'rgba(16, 24, 40, 0.18)',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 1,
    shadowRadius: 18,
    elevation: 3,
  },
  sheetEmoji: {
    fontSize: 30,
  },
  sheetTextWrap: {
    flex: 1,
  },
  sheetNote: {
    minHeight: 110,
    borderRadius: 18,
    padding: 14,
    backgroundColor: 'rgba(15,23,42,0.03)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
    lineHeight: 18,
    marginBottom: 12,
  },
  sheetSaveBtn: {
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: 'rgba(99,102,241,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(99,102,241,0.14)',
  },
  sheetSaveText: {
    fontSize: 13,
    fontWeight: '900',
    color: 'rgba(79, 70, 229, 0.94)',
  },
  sheetQuickHint: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.60)',
    textAlign: 'center',
    paddingVertical: 10,
  },
  sheetCloseBtn: {
    marginTop: 10,
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: 'rgba(15,23,42,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
  },
  sheetCloseText: {
    fontSize: 13,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.70)',
  },
  scrollContent: {
    paddingBottom: 170,
  },
  headerCard: {
    marginTop: 12,
    marginHorizontal: 16,
    borderRadius: 24,
    padding: 20,
    backgroundColor: 'rgba(255,255,255,0.97)',
    borderWidth: 1,
    borderColor: 'rgba(99,102,241,0.15)',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 4,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  headerTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: 'rgba(99,102,241,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(99,102,241,0.20)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0F172A',
    letterSpacing: -0.3,
  },
  headerSub: {
    fontSize: 13,
    fontWeight: '600',
    color: 'rgba(15,23,42,0.55)',
    marginLeft: 50,
  },
  datePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    gap: 6,
  },
  datePillText: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.72)',
  },
  sectionCard: {
    marginTop: 20,
    marginHorizontal: 16,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.05)',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 3,
  },
  primaryMoodCard: {
    marginTop: 12,
    marginHorizontal: 16,
    backgroundColor: 'rgba(255,255,255,0.98)',
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.05)',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 2,
    minHeight: 130,
    maxHeight: 140,
    overflow: 'hidden',
  },
  primaryMoodTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  primaryMoodHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  todayLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  todayLabelText: {
    fontSize: 13,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.6)',
  },
  todayDatePill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(15,23,42,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
  },
  todayDateText: {
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.72)',
  },
  primaryMoodTextWrap: {
    flex: 1,
    paddingRight: 12,
  },
  primaryMoodTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 6,
  },
  primaryMoodSub: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(15,23,42,0.55)',
  },
  primaryMoodEmojiCircle: {
    width: 56,
    height: 56,
    borderRadius: 20,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  primaryMoodEmoji: {
    fontSize: 28,
  },
  primaryMoodEncourage: {
    marginTop: 14,
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(15,23,42,0.55)',
    lineHeight: 20,
  },

  heroDateBlock: {
    alignSelf: 'flex-end',
  },
  heroDateRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  heroQuestion: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0F172A',
    letterSpacing: -0.3,
    flex: 1,
    paddingRight: 12,
  },
  heroDayText: {
    fontSize: 13,
    fontWeight: '500',
    color: 'rgba(15,23,42,0.65)',
  },
  heroEmojiTap: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 64,
    marginTop: 0,
  },
  heroEmojiCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F3FF',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  heroEmojiText: {
    fontSize: 40,
    lineHeight: 56,
    textAlign: 'center',
    textAlignVertical: 'center',
  },
  heroMoodLabel: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '500',
    color: '#0F172A',
    textAlign: 'center',
  },
  heroUpdatedLabel: {
    marginTop: 8,
    fontSize: 11,
    fontWeight: '600',
    color: 'rgba(34,197,94,0.95)',
    textAlign: 'center',
  },
  heroTapHint: {
    marginTop: 2,
    fontSize: 12,
    fontWeight: '500',
    color: 'rgba(15,23,42,0.5)',
    textAlign: 'center',
  },
  heroBubbles: {
    ...StyleSheet.absoluteFillObject,
  },
  heroBubbleA: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    right: -30,
    top: -10,
    backgroundColor: 'rgba(99,102,241,0.03)',
  },
  heroBubbleB: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    left: -20,
    bottom: 0,
    backgroundColor: 'rgba(34,197,94,0.02)',
  },
  heroBubbleC: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    right: 40,
    bottom: 10,
    backgroundColor: 'rgba(14,165,233,0.02)',
  },

  insightsRow: {
    marginTop: 12,
    marginHorizontal: 16,
    flexDirection: 'row',
    gap: 12,
  },
  insightCard: {
    flex: 1,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.04)',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
    minHeight: 100,
    justifyContent: 'space-between',
  },
  insightCardLavender: {
    backgroundColor: 'rgba(245,243,255,0.98)',
    borderColor: 'rgba(139,92,246,0.15)',
  },
  insightCardSky: {
    backgroundColor: 'rgba(240,249,255,0.98)',
    borderColor: 'rgba(14,165,233,0.15)',
  },
  insightCardMint: {
    backgroundColor: 'rgba(240,253,244,0.98)',
    borderColor: 'rgba(34,197,94,0.15)',
  },
  trendRow: {
    marginTop: 12,
    marginHorizontal: 16,
    flexDirection: 'row',
  },
  insightTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  insightKicker: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.4,
    color: 'rgba(15,23,42,0.62)',
  },
  insightIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  insightValue: {
    fontSize: 20,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 4,
  },
  insightUnit: {
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.55)',
  },
  insightHelper: {
    fontSize: 11,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.62)',
  },

  streakHeaderRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  streakCountersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  streakCounterCard: {
    flex: 1,
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.05)',
    alignItems: 'center',
    marginRight: 10,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  streakCounterCardLast: {
    marginRight: 0,
  },
  streakNumber: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 4,
  },
  streakLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.62)',
  },
  heatmapWrap: {
    borderRadius: 18,
    padding: 12,
    backgroundColor: 'rgba(255,255,255,0.55)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
  },
  heatmapGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  heatmapCell: {
    width: '12.8%',
    aspectRatio: 1,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  heatmapEmoji: {
    fontSize: 10,
  },
  insightPill: {
    marginTop: 12,
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  insightPillText: {
    marginLeft: 8,
    fontSize: 12,
    fontWeight: '900',
  },

  boostRow: {
    paddingRight: 6,
  },
  boostCard: {
    width: 220,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2,
  },
  boostIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  boostTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 4,
  },
  boostHelper: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.62)',
  },

  historyToggleRow: {
    marginTop: 12,
    marginHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 2,
    borderRadius: 999,
    backgroundColor: 'rgba(15,23,42,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
  },
  historyTogglePill: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 999,
  },
  historyTogglePillActive: {
    backgroundColor: 'rgba(99,102,241,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(99,102,241,0.22)',
  },
  historyToggleText: {
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.62)',
  },
  historyToggleTextActive: {
    color: 'rgba(79, 70, 229, 0.95)',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 12,
  },
  moodPromptTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 4,
  },
  moodPromptSub: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.62)',
    marginBottom: 12,
  },
  todayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    color: 'rgba(15,23,42,0.62)',
  },
  todayEncourage: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.70)',
    lineHeight: 18,
  },
  successPill: {
    marginTop: 10,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(34,197,94,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.18)',
  },
  successText: {
    marginLeft: 8,
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(22,163,74,0.95)',
  },
  selectMoodBtn: {
    marginTop: 12,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(99,102,241,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(99,102,241,0.16)',
  },
  selectMoodBtnPrimary: {
    backgroundColor: 'rgba(79,70,229,0.12)',
    borderColor: 'rgba(79,70,229,0.22)',
    shadowColor: 'rgba(79,70,229,0.22)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 18,
    elevation: 3,
  },
  selectMoodBtnText: {
    fontSize: 13,
    fontWeight: '900',
    color: 'rgba(79, 70, 229, 0.95)',
  },
  notePreview: {
    marginTop: 12,
    borderRadius: 16,
    padding: 12,
    backgroundColor: 'rgba(15,23,42,0.03)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
  },
  notePreviewLabel: {
    fontSize: 11,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.72)',
    marginBottom: 6,
  },
  notePreviewText: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.64)',
    lineHeight: 18,
  },
  primaryActionBtn: {
    marginTop: 10,
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: 'rgba(99,102,241,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(99,102,241,0.14)',
  },
  primaryActionText: {
    fontSize: 13,
    fontWeight: '900',
    color: 'rgba(79, 70, 229, 0.94)',
  },
  inlinePickTitle: {
    marginTop: 12,
    fontSize: 13,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 10,
  },
  inlineMoodRow: {
    paddingRight: 6,
  },
  inlineMoodChip: {
    width: 84,
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginRight: 10,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inlineMoodEmoji: {
    fontSize: 30,
    marginBottom: 8,
  },
  inlineMoodLabel: {
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.68)',
  },
  moodRow: {
    paddingVertical: 6,
    paddingRight: 8,
  },
  moodItem: {
    width: 76,
    marginRight: 10,
    alignItems: 'center',
  },
  moodCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 2,
  },
  moodCircleSelected: {
    shadowOpacity: 0.18,
    elevation: 4,
  },
  moodEmoji: {
    fontSize: 30,
  },
  moodLabel: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.62)',
  },
  moodLabelActive: {
    color: '#0F172A',
  },
  noteToggleRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: 'rgba(15,23,42,0.04)',
  },
  noteToggleText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.72)',
    paddingRight: 8,
  },
  noteToggleChevron: {
    fontSize: 14,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.6)',
  },
  noteArea: {
    overflow: 'hidden',
  },
  noteInput: {
    minHeight: 120,
    borderRadius: 16,
    padding: 14,
    backgroundColor: 'rgba(99,102,241,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(99,102,241,0.12)',
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },

  sectionWrap: {
    marginTop: 12,
    paddingHorizontal: 16,
  },
  statsRow: {
    paddingRight: 10,
  },
  statCard: {
    width: 168,
    borderRadius: 18,
    padding: 14,
    marginRight: 12,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 14,
    elevation: 2,
  },
  statCardLavender: {
    backgroundColor: 'rgba(237,233,254,0.95)',
  },
  statCardSky: {
    backgroundColor: 'rgba(219,234,254,0.95)',
  },
  statCardMint: {
    backgroundColor: 'rgba(220,252,231,0.95)',
  },
  statTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  statKicker: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.4,
    color: 'rgba(15,23,42,0.62)',
  },
  statIcon: {
    fontSize: 16,
    opacity: 0.9,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 6,
  },
  statHelper: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.62)',
  },

  chartHeaderRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  rangeTrack: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    padding: 2,
    backgroundColor: 'rgba(15,23,42,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    marginBottom: 10,
    overflow: 'hidden',
  },
  rangeIndicator: {
    position: 'absolute',
    top: 2,
    bottom: 2,
    left: 0,
    borderRadius: 999,
    backgroundColor: 'rgba(99,102,241,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(99,102,241,0.20)',
  },
  rangeOption: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rangeOptionText: {
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.62)',
  },
  rangeOptionTextActive: {
    color: 'rgba(79, 70, 229, 0.95)',
  },
  rangeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  rangePill: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: 'rgba(15,23,42,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
  },
  rangePillActive: {
    backgroundColor: 'rgba(99,102,241,0.12)',
    borderColor: 'rgba(99,102,241,0.22)',
  },
  rangeText: {
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.62)',
  },
  rangeTextActive: {
    color: 'rgba(79, 70, 229, 0.95)',
  },
  chartTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#0F172A',
  },
  chartHint: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.55)',
  },
  chartWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.55)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    paddingVertical: 12,
  },
  calendarHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  calendarMonthRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  calendarNavBtn: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: 'rgba(15,23,42,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  calendarMonthText: {
    marginHorizontal: 10,
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.78)',
  },
  calendarWeekRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  calendarWeekText: {
    width: `${100 / 7}%`,
    textAlign: 'center',
    fontSize: 11,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.45)',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  calendarCell: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  calendarDayCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  calendarDayCircleToday: {
    backgroundColor: 'rgba(99,102,241,0.12)',
  },
  calendarDayCircleSelected: {
    backgroundColor: 'rgba(15,23,42,0.08)',
  },
  calendarDayText: {
    fontSize: 13,
    fontWeight: '600',
    color: 'rgba(15,23,42,0.72)',
  },
  calendarDayTextToday: {
    color: '#6366F1',
    fontWeight: '700',
  },
  calendarDayTextSelected: {
    color: '#0F172A',
    fontWeight: '700',
  },
  calendarMoodEmojiWrap: {
    marginTop: 2,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.8)',
  },
  calendarMoodEmoji: {
    fontSize: 14,
  },
  calendarDetailCard: {
    marginTop: 10,
    borderRadius: 18,
    padding: 12,
    backgroundColor: 'rgba(15,23,42,0.03)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    flexDirection: 'row',
    alignItems: 'center',
  },
  calendarDetailDate: {
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.72)',
    marginBottom: 6,
  },
  calendarDetailMood: {
    fontSize: 13,
    fontWeight: '900',
    color: '#0F172A',
  },
  calendarCta: {
    marginLeft: 10,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: 'rgba(99,102,241,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(99,102,241,0.20)',
  },
  calendarCtaText: {
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(79, 70, 229, 0.95)',
  },
  tooltip: {
    position: 'absolute',
    left: 18,
    top: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },
  tooltipDate: {
    fontSize: 12,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 4,
  },
  tooltipValue: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.70)',
  },

  reflectionsHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingHorizontal: 2,
  },
  reflectionsTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#0F172A',
  },
  reflectionsHint: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.55)',
  },
  calendarIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: 'rgba(99,102,241,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(99,102,241,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  listIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: 'rgba(99,102,241,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(99,102,241,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reflectionCard: {
    backgroundColor: 'rgba(255,255,255,0.98)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.04)',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  reflectionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 10,
  },
  reflectionEmojiCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
  },
  reflectionEmoji: {
    fontSize: 26,
  },
  reflectionText: {
    flex: 1,
  },
  reflectionMood: {
    fontSize: 14,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 2,
  },
  reflectionNote: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.62)',
    lineHeight: 18,
  },
  reflectionDate: {
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.55)',
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 16,
    paddingBottom: 18,
    paddingTop: 10,
    backgroundColor: 'rgba(246,247,255,0.86)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(15,23,42,0.06)',
  },
  primaryButton: {
    borderRadius: 999,
    overflow: 'hidden',
  },
  primaryButtonDisabled: {
    opacity: 0.6,
  },
  primaryButtonInner: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '900',
    color: Colors.white,
  },
  snackbar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 90,
    backgroundColor: 'rgba(15,23,42,0.92)',
    borderRadius: 18,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  snackbarText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
    textAlign: 'center',
  },
});
export default MoodScreen;