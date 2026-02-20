import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  Modal,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store/Store';
import { selectWellness } from '../../store/slices/wellnessSlice';
import { setMood } from '../../store/slices/moodSlice';
import { Colors } from '../../theme/colors';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';

const { width, height } = Dimensions.get('window');

const withAlpha = (hex: string, alpha: string) => {
  if (!hex) return hex;
  if (hex.startsWith('#') && hex.length === 7) return `${hex}${alpha}`;
  return hex;
};

const DASH_COLORS = {
  screenBg: '#F7F8FC',
  headerBg: '#EEF2FF',
  accent: 'rgba(79, 70, 229, 0.92)',
  accentSolid: '#4F46E5',
  chipNeutralBg: '#FFFFFF',
  chipNeutralBorder: 'rgba(15,23,42,0.08)',
  chipPrimaryBg: '#EEF2FF',
  chipPrimaryBorder: 'rgba(79, 70, 229, 0.20)',
  chipAccentBg: '#FFEDD5',
  chipAccentBorder: 'rgba(245, 158, 11, 0.22)',
  moodCardBg: '#FFEDD5',
  streakCardBg: '#E0F2FE',
  goalsCardBg: '#EDE9FE',
  badgesCardBg: '#DCFCE7',
  boostPurple: '#F3E8FF',
  boostGreen: '#DCFCE7',
  boostPeach: '#FFEDD5',
};

const DashboardScreen = ({ onScrollY }: { onScrollY?: (y: number) => void }) => {
  const dispatch = useDispatch();
  const wellness = useSelector(selectWellness);
  const { weeklyMood, userName } = wellness;
  const goals = useSelector((state: RootState) => state.goals.goals);
  const { badges } = useSelector((state: RootState) => state.achievements);
  const currentMood = useSelector((state: RootState) => state.mood.currentMood);
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();

  const entrance = useRef([
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
  ]).current;

  const headerEntrance = useRef(new Animated.Value(0)).current;
 
  const headerFloat = useRef(new Animated.Value(0)).current;

  const statPress = useRef([
    new Animated.Value(1),
    new Animated.Value(1),
    new Animated.Value(1),
    new Animated.Value(1),
  ]).current;

  const boostModalAnim = useRef(new Animated.Value(0)).current;
  const statModalAnim = useRef(new Animated.Value(0)).current;
  const moodModalAnim = useRef(new Animated.Value(0)).current;
  const trophyExpandAnim = useRef(new Animated.Value(0)).current;

  const badgeEntrance = useRef<Animated.Value[]>([]);
  if (badgeEntrance.current.length !== badges.length) {
    badgeEntrance.current = badges.map(() => new Animated.Value(0));
  }

  const badgePress = useRef<Animated.Value[]>([]);
  if (badgePress.current.length !== 6) {
    badgePress.current = Array.from({ length: 6 }, (_, i) => badgePress.current[i] || new Animated.Value(1));
  }

  useEffect(() => {
    const anims = entrance.map(v =>
      Animated.timing(v, {
        toValue: 1,
        duration: 420,
        useNativeDriver: true,
      })
    );
    Animated.stagger(80, anims).start();

    Animated.timing(headerEntrance, {
      toValue: 1,
      duration: 520,
      useNativeDriver: true,
    }).start();
  }, [entrance]);

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(headerFloat, { toValue: 1, duration: 5200, useNativeDriver: true }),
        Animated.timing(headerFloat, { toValue: 0, duration: 5200, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [headerFloat]);

  useEffect(() => {
    if (!badges.length) return;
    badgeEntrance.current.forEach(v => v.setValue(0));
    const anims = badgeEntrance.current.map(v =>
      Animated.spring(v, {
        toValue: 1,
        useNativeDriver: true,
        speed: 14,
        bounciness: 10,
      })
    );
    Animated.stagger(70, anims).start();
  }, [badges.length]);

  const [activeBoostId, setActiveBoostId] = useState<string | null>(null);
  const [boostModalVisible, setBoostModalVisible] = useState(false);
  const [trophyExpanded, setTrophyExpanded] = useState(false);
  const [activeStatId, setActiveStatId] = useState<string | null>(null);
  const [statModalVisible, setStatModalVisible] = useState(false);
  const [moodModalVisible, setMoodModalVisible] = useState(false);

  useEffect(() => {
    if (!boostModalVisible) return;
    boostModalAnim.setValue(0);
    Animated.spring(boostModalAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 18,
      bounciness: 6,
    }).start();
  }, [boostModalVisible, boostModalAnim]);

  const closeBoostModal = () => {
    Animated.timing(boostModalAnim, { toValue: 0, duration: 140, useNativeDriver: true }).start(() => {
      setBoostModalVisible(false);
      setActiveBoostId(null);
    });
  };

  useEffect(() => {
    Animated.timing(trophyExpandAnim, {
      toValue: trophyExpanded ? 1 : 0,
      duration: trophyExpanded ? 220 : 180,
      useNativeDriver: false,
    }).start();
  }, [trophyExpanded, trophyExpandAnim]);

  useEffect(() => {
    if (!statModalVisible) return;
    statModalAnim.setValue(0);
    Animated.spring(statModalAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 18,
      bounciness: 6,
    }).start();
  }, [statModalVisible, statModalAnim]);

  const closeStatModal = () => {
    Animated.timing(statModalAnim, { toValue: 0, duration: 140, useNativeDriver: true }).start(() => {
      setStatModalVisible(false);
      setActiveStatId(null);
    });
  };

  useEffect(() => {
    if (!moodModalVisible) return;
    moodModalAnim.setValue(0);
    Animated.spring(moodModalAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 18,
      bounciness: 6,
    }).start();
  }, [moodModalVisible, moodModalAnim]);

  const closeMoodModal = () => {
    Animated.timing(moodModalAnim, { toValue: 0, duration: 140, useNativeDriver: true }).start(() => {
      setMoodModalVisible(false);
    });
  };

  const navigateUp = (name: string, params?: any) => {
    let nav: any = navigation;
    for (let i = 0; i < 6; i++) {
      const st = nav?.getState?.();
      const names: string[] | undefined = st?.routeNames;
      if (names?.includes?.(name) && typeof nav?.navigate === 'function') {
        nav.navigate(name, params);
        return true;
      }
      nav = nav?.getParent?.();
      if (!nav) break;
    }
    if (typeof navigation?.navigate === 'function') {
      navigation.navigate(name, params);
      return true;
    }
    return false;
  };

  const averageMood = weeklyMood && weeklyMood.length
    ? (weeklyMood.reduce((sum, d) => sum + d.value, 0) / weeklyMood.length).toFixed(1)
    : '0.0';
  const activeGoals = goals.filter(g => g.progress < g.target).length;
  const earnedBadges = badges.filter(b => b.earned).length;

  const moodDisplay = averageMood !== '0.0' ? averageMood : '7.6';
  const streakDisplay = String(Number(wellness.streaks?.studyDays ?? 0) || 7);
  const goalsDisplay = String(activeGoals || 4);
  const badgeTotalDisplay = badges.length || 6;
  const badgeEarnedDisplay = Number(earnedBadges || 3);

  const todayShort = useMemo(
    () =>
      new Date().toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      }),
    []
  );

  const upcomingAssessmentDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }, []);

  const badgeIconName = useMemo(() => {
    return (rawId: string, rawTitle?: string) => {
      const id = String(rawId || '').toLowerCase();
      const title = String(rawTitle || '').toLowerCase();
      const key = `${id} ${title}`;
      if (key.includes('first') || key.includes('step')) return 'footsteps';
      if (key.includes('mood') || key.includes('happy') || key.includes('smile')) return 'happy';
      if (key.includes('hydr') || key.includes('water') || key.includes('drink')) return 'water';
      if (key.includes('medit') || key.includes('breath') || key.includes('calm')) return 'leaf';
      if (key.includes('sleep') || key.includes('night')) return 'moon';
      if (key.includes('goal') || key.includes('achiev') || key.includes('target')) return 'checkmark-done';
      if (key.includes('journal') || key.includes('reflect') || key.includes('write')) return 'document-text';
      if (key.includes('focus') || key.includes('study') || key.includes('exam')) return 'school';
      if (key.includes('consist') || key.includes('streak') || key.includes('daily')) return 'flame';
      if (key.includes('check') || key.includes('calendar') || key.includes('week')) return 'calendar';
      if (key.includes('master') || key.includes('guru') || key.includes('pro')) return 'star';
      return 'medal';
    };
  }, []);

  const statCards = [
    {
      id: 'mood',
      icon: 'happy-outline',
      value: moodDisplay,
      unit: '/10',
      title: 'Mood Score',
      helper: 'Avg this week',
      bg: '#9AB8E0',
      grad: undefined,
      tint: '#F59E0B',
      primary: true,
    },
    {
      id: 'streak',
      icon: 'flash-outline',
      value: streakDisplay,
      unit: '',
      title: 'Streak',
      helper: 'Days active',
      bg: '#E8A0B8',
      grad: undefined,
      tint: '#06B6D4',
    },
    {
      id: 'goals',
      icon: 'checkmark-done-outline',
      value: goalsDisplay,
      unit: '',
      title: 'Goals',
      helper: 'In progress',
      bg: '#7DD4C0',
      grad: undefined,
      tint: '#A855F7',
    },
    {
      id: 'badges',
      icon: 'ribbon-outline',
      value: String(badgeEarnedDisplay),
      unit: '',
      title: 'Badges',
      helper: `${badgeEarnedDisplay}/${badgeTotalDisplay} unlocked`,
      bg: '#B8A0E0',
      grad: undefined,
      tint: '#22C55E',
    },
  ];

  const boostCardW = useMemo(() => Math.min(310, Math.max(250, width - 86)), []);

  const boostPress = useRef([new Animated.Value(1), new Animated.Value(1), new Animated.Value(1)]).current;

  const moodOptions = useMemo(
    () => [
      { id: 'excited', emoji: '🤩', label: 'Excited' },
      { id: 'happy', emoji: '😄', label: 'Happy' },
      { id: 'calm', emoji: '😌', label: 'Calm' },
      { id: 'angry', emoji: '😡', label: 'Angry' },
      { id: 'surprised', emoji: '😲', label: 'Surprised' },
      { id: 'sad', emoji: '😔', label: 'Sad' },
      { id: 'grateful', emoji: '🙏', label: 'Grateful' },
      { id: 'confident', emoji: '😎', label: 'Confident' },
      { id: 'sleepy', emoji: '😴', label: 'Sleepy' },
    ],
    []
  );

  const dailyBoosts = useMemo(
    () => [
      {
        id: 'exam-stress',
        icon: 'book',
        tag: 'Focus Helper',
        title: 'Exam Stress?',
        description: '3 simple tricks to focus better.',
        cta: 'Start',
        bg: DASH_COLORS.boostPurple,
        tint: '#A855F7',
      },
      {
        id: 'quick-calm',
        icon: 'leaf',
        tag: 'Quick Calm',
        title: 'Quick Calm',
        description: 'Breathe in… Breathe out…',
        cta: 'Start',
        bg: DASH_COLORS.boostGreen,
        tint: '#22C55E',
      },
      {
        id: 'sleep-better',
        icon: 'moon',
        tag: 'Energy Boost',
        title: 'Sleep Better',
        description: 'Why sleep is your superpower.',
        cta: 'Start',
        bg: DASH_COLORS.boostPeach,
        tint: '#F59E0B',
      },
    ],
    []
  );

  const activeBoost = useMemo(
    () => (activeBoostId ? dailyBoosts.find(b => b.id === activeBoostId) || null : null),
    [activeBoostId, dailyBoosts]
  );

  const activeStat = useMemo(() => {
    if (!activeStatId) return null;
    const map: Record<string, { title: string; subtitle: string; tips: string[] }> = {
      mood: {
        title: 'Mood Score',
        subtitle: 'Weekly average insights',
        tips: ['Try a 2‑minute breathing reset', 'Log one gratitude note', 'Take a short walk for a mood lift'],
      },
      streak: {
        title: 'Streak',
        subtitle: 'Consistency matters',
        tips: ['Small daily wins beat big bursts', 'Set a 5‑minute minimum habit', 'Keep your next session scheduled'],
      },
      goals: {
        title: 'Goals',
        subtitle: 'Progress check',
        tips: ['Pick one goal for today', 'Break it into a 10‑minute step', 'Celebrate completion (even small)'],
      },
      badges: {
        title: 'Badges',
        subtitle: 'Unlock momentum',
        tips: ['Complete one Daily Boost', 'Do a mood check‑in', 'Maintain your streak to unlock more'],
      },
    };
    return map[activeStatId] || null;
  }, [activeStatId]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.content, { paddingBottom: Math.max(60, insets.bottom + 160) }]}
      showsVerticalScrollIndicator={false}
      scrollEventThrottle={16}
      onScroll={(e) => {
        const y = e.nativeEvent.contentOffset?.y ?? 0;
        onScrollY?.(y);
      }}
    >
      <View style={styles.screen}>
        <Animated.View
          style={{
            marginHorizontal: 16,
            opacity: headerEntrance,
            transform: [
              {
                translateY: headerEntrance.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }),
              },
              {
                translateY: headerFloat.interpolate({ inputRange: [0, 1], outputRange: [-2, 2] }),
              },
            ],
          }}
        >
          <View style={[styles.headerCard, { backgroundColor: DASH_COLORS.headerBg }]}>
            <View pointerEvents="none" style={styles.headerDecorWrap}>
              <View style={styles.headerBlob1} />
              <View style={styles.headerBlob2} />
              <View style={styles.headerBlob3} />
            </View>
            <View pointerEvents="none" style={styles.headerWatermark}>
              <Icon name="sparkles" size={84} color="rgba(255,255,255,0.16)" />
            </View>

            <Animated.View
              pointerEvents="none"
              style={[
                styles.headerShine,
                {
                  opacity: headerFloat.interpolate({ inputRange: [0, 1], outputRange: [0.06, 0.18] }),
                  transform: [
                    { translateY: headerFloat.interpolate({ inputRange: [0, 1], outputRange: [-4, 4] }) },
                    { rotate: '-18deg' },
                  ],
                },
              ]}
            />

            <View pointerEvents="none" style={styles.headerGlass} />

            <View style={styles.headerTopRow}>
              <View style={styles.headerTextBlock}>
                <View style={styles.headerGreetRow}>
                  <Text numberOfLines={1} ellipsizeMode="tail" style={styles.headerTitle}>{`Good Afternoon, ${userName || 'Friend'}`}</Text>
                  <Icon name="hand-left-outline" size={20} color="rgba(15,23,42,0.82)" style={styles.headerWaveIcon} />
                </View>
                <Text style={styles.headerSub}>Ready to take care of your mind?</Text>

                <View style={styles.headerChip}>
                  <Icon name="checkmark-circle-outline" size={10} color={Colors.accentTeal} />
                  <Text numberOfLines={1} ellipsizeMode="tail" style={styles.headerChipText}>
                    Assessment Completed • 19 Jan 2026
                  </Text>
                </View>

                <View style={[styles.headerChip, { marginTop: 8 }]}> 
                  <Icon name="calendar-outline" size={10} color={DASH_COLORS.accentSolid} />
                  <Text numberOfLines={1} ellipsizeMode="tail" style={styles.headerChipText}>
                    Upcoming Assessment • {upcomingAssessmentDate}
                  </Text>
                </View>
              </View>

              <View style={styles.datePill}>
                <Text style={styles.datePillText}>{todayShort}</Text>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Quick Stats */}
        <View style={styles.section}>
          <View style={styles.asymGrid}>
            <View style={styles.asymRow}>
              <Animated.View style={[styles.asymCell, styles.asymBig, { opacity: entrance[0] }]}>
                <TouchableOpacity
                  activeOpacity={0.92}
                  onPress={() => setMoodModalVisible(true)}
                  style={styles.materialCardOuter}
                >
                  <View
                    style={[
                      styles.materialCardInner,
                      styles.asymCardBig,
                      styles.financeCardInner,
                      { backgroundColor: statCards[0].bg },
                    ]}
                  >
                    <View pointerEvents="none" style={styles.financeDecor}>
                      <View style={styles.financeArcA} />
                      <View style={styles.financeArcB} />
                    </View>
                    <View style={styles.cardIconWrap}>
                      <Icon name={statCards[0].icon as any} size={28} color="rgba(255,255,255,0.9)" />
                    </View>
                    <Text style={styles.financeTitle}>Mood Score</Text>
                    <Text style={styles.financeValue}>{statCards[0].value}</Text>
                    <Text style={styles.financeCaption}>Avg this week</Text>
                  </View>
                </TouchableOpacity>
              </Animated.View>

              <Animated.View style={[styles.asymCell, styles.asymMed, { opacity: entrance[1], marginRight: 0 }]}>
                <TouchableOpacity
                  activeOpacity={0.92}
                  onPress={() => {
                    setActiveStatId(statCards[1].id);
                    setStatModalVisible(true);
                  }}
                  style={styles.materialCardOuter}
                >
                  <View
                    style={[
                      styles.materialCardInner,
                      styles.asymCardSmall,
                      styles.financeCardInner,
                      { backgroundColor: statCards[1].bg },
                    ]}
                  >
                    <View pointerEvents="none" style={styles.financeDecor}>
                      <View style={styles.financeArcA} />
                      <View style={styles.financeArcB} />
                    </View>
                    <View style={styles.cardIconWrap}>
                      <Icon name={statCards[1].icon as any} size={28} color="rgba(255,255,255,0.9)" />
                    </View>
                    <Text style={styles.financeTitle}>Streak</Text>
                    <Text style={styles.financeValue}>{statCards[1].value}</Text>
                    <Text style={styles.financeCaption}>Days active</Text>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            </View>

            <View style={styles.asymRow}>
              <Animated.View style={[styles.asymCell, styles.asymMed, { opacity: entrance[2] }]}>
                <TouchableOpacity
                  activeOpacity={0.92}
                  onPress={() => navigateUp('Wellness', { switchTo: 'goals' })}
                  style={styles.materialCardOuter}
                >
                  <View
                    style={[
                      styles.materialCardInner,
                      styles.asymCardSmall,
                      styles.financeCardInner,
                      { backgroundColor: statCards[2].bg },
                    ]}
                  >
                    <View pointerEvents="none" style={styles.financeDecor}>
                      <View style={styles.financeArcA} />
                      <View style={styles.financeArcB} />
                    </View>
                    <View style={styles.cardIconWrap}>
                      <Icon name={statCards[2].icon as any} size={28} color="rgba(255,255,255,0.9)" />
                    </View>
                    <Text style={styles.financeTitle}>Goals</Text>
                    <Text style={styles.financeValue}>{statCards[2].value}</Text>
                    <Text style={styles.financeCaption}>In progress</Text>
                  </View>
                </TouchableOpacity>
              </Animated.View>

              <Animated.View style={[styles.asymCell, styles.asymBig, { opacity: entrance[3], marginRight: 0 }]}>
                <TouchableOpacity
                  activeOpacity={0.92}
                  onPress={() => navigateUp('Wellness', { switchTo: 'achievements' })}
                  style={styles.materialCardOuter}
                >
                  <View
                    style={[
                      styles.materialCardInner,
                      styles.asymCardBig,
                      styles.financeCardInner,
                      { backgroundColor: statCards[3].bg },
                    ]}
                  >
                    <View pointerEvents="none" style={styles.financeDecor}>
                      <View style={styles.financeArcA} />
                      <View style={styles.financeArcB} />
                    </View>
                    <View style={styles.cardIconWrap}>
                      <Icon name={statCards[3].icon as any} size={28} color="rgba(255,255,255,0.9)" />
                    </View>
                    <Text style={styles.financeTitle}>Badges</Text>
                    <Text style={styles.financeValue}>{statCards[3].value}</Text>
                    <Text style={styles.financeCaption}>Total</Text>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            </View>
          </View>
        </View>

        <Modal
          transparent
          visible={statModalVisible}
          animationType="none"
          onRequestClose={closeStatModal}
        >
          <Animated.View
            style={[
              styles.modalBackdrop,
              {
                opacity: statModalAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 1] }),
              },
            ]}
          >
            <TouchableOpacity activeOpacity={1} style={styles.modalBackdropTouch} onPress={closeStatModal} />
            <Animated.View
              style={[
                styles.modalCardWrap,
                {
                  opacity: statModalAnim,
                  transform: [
                    { translateY: statModalAnim.interpolate({ inputRange: [0, 1], outputRange: [26, 0] }) },
                  ],
                  paddingBottom: Math.max(18, insets.bottom + 18),
                },
              ]}
            >
              <View style={[styles.modalCard, { backgroundColor: 'rgba(255,255,255,0.97)' }]}>
                <View style={styles.sheetHandleWrap}>
                  <View style={styles.sheetHandle} />
                </View>

                <View style={styles.statModalHeaderRow}>
                  <View style={styles.modalIconWrap}>
                    <Icon
                      name={(statCards.find(s => s.id === activeStatId)?.icon as any) || 'analytics'}
                      size={22}
                      color={(statCards.find(s => s.id === activeStatId)?.tint as any) || DASH_COLORS.accentSolid}
                    />
                  </View>
                  <TouchableOpacity activeOpacity={0.9} onPress={closeStatModal} style={styles.moodModalCloseBtn}>
                    <Icon name="close" size={20} color="rgba(15,23,42,0.72)" />
                  </TouchableOpacity>
                </View>

                <Text style={styles.modalTitle}>{activeStat?.title || 'Quick Stat'}</Text>
                <Text style={styles.modalDesc}>{activeStat?.subtitle || 'A quick snapshot of your progress.'}</Text>

                {activeStat?.tips?.length ? (
                  <View style={styles.statTipList}>
                    {activeStat.tips.map((t) => (
                      <View key={t} style={styles.statTipRow}>
                        <View style={styles.statTipDot} />
                        <Text style={styles.statTipText}>{t}</Text>
                      </View>
                    ))}
                  </View>
                ) : null}

                <View style={styles.modalBtnRow}>
                  <TouchableOpacity
                    activeOpacity={0.9}
                    style={[styles.modalBtn, styles.modalBtnPrimary, { marginRight: 0 }]}
                    onPress={closeStatModal}
                  >
                    <Text style={styles.modalBtnPrimaryText}>Close</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Animated.View>
          </Animated.View>
        </Modal>

        <Modal
          transparent
          visible={moodModalVisible}
          animationType="none"
          onRequestClose={closeMoodModal}
        >
          <Animated.View
            style={[
              styles.modalBackdrop,
              {
                opacity: moodModalAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 1] }),
              },
            ]}
          >
            <TouchableOpacity activeOpacity={1} style={styles.modalBackdropTouch} onPress={closeMoodModal} />
            <Animated.View
              style={[
                styles.modalCardWrap,
                {
                  opacity: moodModalAnim,
                  transform: [
                    { translateY: moodModalAnim.interpolate({ inputRange: [0, 1], outputRange: [34, 0] }) },
                  ],
                  paddingBottom: Math.max(18, insets.bottom + 18),
                },
              ]}
            >
              <View style={[styles.modalCard, { backgroundColor: 'rgba(255,255,255,0.97)' }]}
              >
                <View style={styles.sheetHandleWrap}>
                  <View style={styles.sheetHandle} />
                </View>
                <View style={styles.moodModalHeaderRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.moodModalTitle}>{`Good ${String(wellness.greeting || 'Morning')}, ${String(userName || 'Friend')}`}</Text>
                    <Text style={styles.moodModalSub}>How are you feeling?</Text>
                  </View>
                  <TouchableOpacity activeOpacity={0.9} onPress={closeMoodModal} style={styles.moodModalCloseBtn}>
                    <Icon name="close" size={20} color="rgba(15,23,42,0.72)" />
                  </TouchableOpacity>
                </View>

                <View style={styles.moodGrid}>
                  {moodOptions.map((m) => {
                    const active = currentMood === m.id;
                    return (
                      <TouchableOpacity
                        key={m.id}
                        activeOpacity={0.9}
                        onPress={() => {
                          dispatch(setMood({ mood: m.id }));
                          closeMoodModal();
                        }}
                        style={[styles.moodGridItem, active && styles.moodGridItemActive]}
                      >
                        <View style={[styles.moodGridEmojiWrap, active && styles.moodGridEmojiWrapActive]}>
                          <Text style={styles.moodGridEmoji}>{m.emoji}</Text>
                        </View>
                        <Text style={[styles.moodGridLabel, active && styles.moodGridLabelActive]} numberOfLines={1}>
                          {m.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                <View style={styles.modalBtnRow}>
                  <TouchableOpacity activeOpacity={0.9} style={[styles.modalBtn, styles.modalBtnPrimary, { marginRight: 0 }]} onPress={closeMoodModal}>
                    <Text style={styles.modalBtnPrimaryText}>Close</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Animated.View>
          </Animated.View>
        </Modal>

        {/* Daily Boost */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Icon name="sparkles" size={18} color={'rgba(109, 40, 217, 0.90)'} style={styles.sectionTitleIcon} />
              <Text style={styles.sectionTitle}>Daily Boost</Text>
            </View>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            decelerationRate="fast"
            snapToInterval={boostCardW + 14}
            contentContainerStyle={styles.boostCarousel}
          >
            {dailyBoosts.map((boost, i) => {
              const press = boostPress[i] || boostPress[0];
              return (
                <Animated.View
                  key={boost.id}
                  style={{ transform: [{ scale: press }] }}
                >
                  <TouchableOpacity
                    activeOpacity={0.92}
                    onPress={() => {
                      setActiveBoostId(boost.id);
                      setBoostModalVisible(true);
                    }}
                    onPressIn={() => {
                      Animated.spring(press, { toValue: 0.98, useNativeDriver: true, speed: 26, bounciness: 0 }).start();
                    }}
                    onPressOut={() => {
                      Animated.spring(press, { toValue: 1, useNativeDriver: true, speed: 18, bounciness: 6 }).start();
                    }}
                    style={[styles.boostCardOuter, { width: boostCardW, marginRight: 14 }]}
                  >
                    <View style={[styles.boostCard, { backgroundColor: (boost as any).bg || '#FFFFFF' }]}>
                      <View style={styles.boostRow}>
                        <View
                          style={[
                            styles.boostIconWrap,
                            {
                              backgroundColor: withAlpha((boost as any).tint, '20'),
                              borderWidth: 1,
                              borderColor: withAlpha((boost as any).tint, '38'),
                            },
                          ]}
                        >
                          <Icon name={boost.icon as any} size={26} color={(boost as any).tint || DASH_COLORS.accent} />
                        </View>
                        <View style={styles.boostMain}>
                          <View style={styles.boostHeaderRow}>
                            <Text style={styles.boostTitle}>{boost.title}</Text>
                            <View
                              style={[
                                styles.boostTagPill,
                                {
                                  backgroundColor: withAlpha((boost as any).tint, '12'),
                                  borderWidth: 1,
                                  borderColor: withAlpha((boost as any).tint, '20'),
                                },
                              ]}
                            >
                              <Text style={[styles.boostTagText, { color: (boost as any).tint || 'rgba(17, 24, 39, 0.65)' }]}>
                                {boost.tag}
                              </Text>
                            </View>
                          </View>
                          <Text style={styles.boostText} numberOfLines={2}>
                            {boost.description}
                          </Text>
                        </View>
                      </View>
                      <View style={styles.boostFooter}>
                        <View
                          style={[
                            styles.boostCtaPill,
                            {
                              backgroundColor: withAlpha((boost as any).tint, '16'),
                              borderColor: withAlpha((boost as any).tint, '26'),
                            },
                          ]}
                        >
                          <Text style={[styles.boostCta, { color: (boost as any).tint || DASH_COLORS.accent }]}>{boost.cta}</Text>
                        </View>
                      </View>
                    </View>
                  </TouchableOpacity>
                </Animated.View>
              );
            })}
          </ScrollView>
        </View>

        <Modal
          transparent
          visible={boostModalVisible}
          animationType="none"
          onRequestClose={closeBoostModal}
        >
          <Animated.View
            style={[
              styles.modalBackdrop,
              {
                opacity: boostModalAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 1] }),
              },
            ]}
          >
            <TouchableOpacity activeOpacity={1} style={styles.modalBackdropTouch} onPress={closeBoostModal} />
            <Animated.View
              style={[
                styles.modalCardWrap,
                {
                  opacity: boostModalAnim,
                  transform: [
                    { scale: boostModalAnim.interpolate({ inputRange: [0, 1], outputRange: [0.94, 1] }) },
                    { translateY: boostModalAnim.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) },
                  ],
                  paddingBottom: Math.max(18, insets.bottom + 18),
                },
              ]}
            >
              <View
                style={[
                  styles.modalCard,
                  { backgroundColor: ((activeBoost as any)?.bg as any) || '#FFFFFF' },
                ]}
              >
                <View style={styles.modalTopRow}>
                  <View
                    style={[
                      styles.modalIconWrap,
                      activeBoost?.tint
                        ? {
                            backgroundColor: withAlpha(activeBoost.tint, '20'),
                            borderWidth: 1,
                            borderColor: withAlpha(activeBoost.tint, '38'),
                          }
                        : null,
                    ]}
                  >
                    <Icon
                      name={(activeBoost?.icon as any) || 'sparkles'}
                      size={22}
                      color={activeBoost?.tint || DASH_COLORS.accent}
                    />
                  </View>
                </View>
                <Text style={styles.modalTitle}>{activeBoost?.title}</Text>
                <Text style={styles.modalDesc}>{activeBoost?.description}</Text>
                <View style={styles.modalBtnRow}>
                  <TouchableOpacity
                    activeOpacity={0.9}
                    style={[styles.modalBtn, styles.modalBtnPrimary]}
                    onPress={closeBoostModal}
                  >
                    <Text style={styles.modalBtnPrimaryText}>Got it</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Animated.View>
          </Animated.View>
        </Modal>

      {/* Daily Goals Section */}
      {/* <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Daily Goals</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        {dailyGoals.map((goal: any) => (
          <View key={goal.id} style={styles.goalCard}>
            <View style={styles.goalIcon}>
              <Text style={styles.goalEmoji}>{goal.icon}</Text>
            </View>
            <View style={styles.goalContent}>
              <Text style={styles.goalTitle}>{goal.title}</Text>
              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${(goal.progress / goal.target) * 100}%` },
                  ]}
                />
              </View>
              <Text style={styles.goalProgress}>
                {goal.progress} / {goal.target} min
              </Text>
            </View>
          </View>
        ))}
      </View> */}

      {/* Weekly Progress Chart */}
      {/* <View style={styles.section}>
        <Text style={styles.sectionTitle}>Weekly Progress</Text>
        <View style={styles.chartCard}>
          <View style={styles.chart}>
            {dailyProgressData.map((value: number, index: number) => (
              <View key={index} style={styles.chartBar}>
                <View style={[styles.bar, { height: `${value}%`, backgroundColor: '#97C0F1' }]} />
                <Text style={styles.chartLabel}>
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View> */}

      {/* Trophy / Badges */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View>
            <View style={styles.sectionTitleRow}>
              <Icon name="trophy" size={18} color={'rgba(245, 158, 11, 0.95)'} style={styles.sectionTitleIcon} />
              <Text style={styles.sectionTitle}>Trophy Case</Text>
            </View>
            <Text style={styles.sectionSub}>
              {`${badgeEarnedDisplay} of ${badgeTotalDisplay} badges unlocked`}
            </Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setTrophyExpanded(s => !s)}
          >
            <Text style={styles.seeAll}>{trophyExpanded ? 'Hide' : 'See All'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.trophyCard}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.badgeRow}
          >
            {badges.slice(0, 6).map((b: any, idx: number) => {
              const locked = !b.earned;
              const v = badgeEntrance.current[idx] || new Animated.Value(1);
              const press = badgePress.current[idx] || new Animated.Value(1);
              return (
                <Animated.View
                  key={b.id}
                  style={{
                    opacity: v,
                    transform: [
                      {
                        scale: Animated.multiply(v.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1] }), press),
                      },
                    ],
                  }}
                >
                  <TouchableOpacity
                    activeOpacity={0.85}
                    onPressIn={() => {
                      Animated.spring(press, { toValue: 0.97, useNativeDriver: true, speed: 26, bounciness: 0 }).start();
                    }}
                    onPressOut={() => {
                      Animated.spring(press, { toValue: 1, useNativeDriver: true, speed: 18, bounciness: 6 }).start();
                    }}
                    onPress={() => {
                      if (locked) {
                        Alert.alert(b.title, 'Keep going to unlock this badge.');
                      } else {
                        Alert.alert(b.title, b.description);
                      }
                    }}
                    style={[styles.badgeItem, locked && styles.badgeItemLocked]}
                  >
                    <View style={[styles.badgeIconWrap, !locked && styles.badgeIconWrapUnlocked]}>
                      <Icon
                        name={badgeIconName(String(b.id), String(b.title)) as any}
                        size={22}
                        color={locked ? 'rgba(15,23,42,0.28)' : DASH_COLORS.accent}
                      />
                      {locked ? (
                        <View style={styles.badgeLockPill}>
                          <Text style={styles.badgeLockText}>🔒</Text>
                        </View>
                      ) : null}
                    </View>
                    <Text numberOfLines={1} style={styles.badgeTitle}>{b.title}</Text>
                  </TouchableOpacity>
                </Animated.View>
              );
            })}
          </ScrollView>

          <Animated.View
            style={[
              styles.trophyExpandWrap,
              {
                marginTop: trophyExpandAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 10] }),
                maxHeight: trophyExpandAnim.interpolate({ inputRange: [0, 1], outputRange: [0, height * 0.52] }),
                opacity: trophyExpandAnim,
                transform: [
                  {
                    translateY: trophyExpandAnim.interpolate({ inputRange: [0, 1], outputRange: [-4, 0] }),
                  },
                ],
              },
            ]}
          >
            <View style={styles.trophyExpandDivider} />
            <ScrollView
              nestedScrollEnabled
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.trophyExpandContent}
            >
              {badges.map((b: any) => {
                const locked = !b.earned;
                return (
                  <TouchableOpacity
                    key={b.id}
                    activeOpacity={0.9}
                    onPress={() => {
                      if (locked) {
                        Alert.alert(b.title, 'Keep going to unlock this badge.');
                      } else {
                        Alert.alert(b.title, b.description);
                      }
                    }}
                    style={styles.trophyRow}
                  >
                    <View style={[styles.trophyRowIconWrap, locked && styles.trophyRowIconWrapLocked]}>
                      <Icon
                        name={badgeIconName(String(b.id), String(b.title)) as any}
                        size={20}
                        color={locked ? 'rgba(15,23,42,0.30)' : DASH_COLORS.accent}
                      />
                    </View>
                    <View style={styles.trophyRowBody}>
                      <Text style={styles.trophyRowTitle} numberOfLines={1}>
                        {b.title}
                      </Text>
                      <View style={[styles.trophyRowStatusPill, locked ? styles.trophyRowStatusPillLocked : styles.trophyRowStatusPillUnlocked]}>
                        <Icon name={locked ? 'lock-closed' : 'checkmark-circle'} size={12} color={locked ? 'rgba(15,23,42,0.55)' : 'rgba(20,184,166,0.95)'} />
                        <Text style={styles.trophyRowStatusText}>{locked ? 'Locked' : 'Unlocked'}</Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </Animated.View>

          <Text style={styles.trophyHint}>Tip: Log a mood check-in daily to unlock badges faster.</Text>
        </View>
      </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DASH_COLORS.screenBg,
  },
  content: {
    paddingBottom: 60,
  },
  screen: {
    flex: 1,
    paddingTop: 10,
  },
  bgDecor: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 520,
  },
  bubbleA: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(109, 40, 217, 0.05)',
    top: -80,
    left: -90,
  },
  bubbleB: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(79, 70, 229, 0.05)',
    top: 40,
    right: -90,
  },
  bubbleC: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(79, 70, 229, 0.04)',
    top: 250,
    left: -50,
  },
  bubbleD: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(109, 40, 217, 0.05)',
    top: 320,
    right: -40,
  },
  headerCard: {
    borderRadius: 20,
    padding: 14,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(15,23,42,0.08)',
    shadowColor: 'rgba(16, 24, 40, 0.14)',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 1,
    shadowRadius: 24,
    elevation: 4,
  },
  headerShine: {
    position: 'absolute',
    top: -40,
    left: -20,
    width: 220,
    height: 120,
    borderRadius: 60,
    opacity: 0,
    backgroundColor: 'rgba(255,255,255,0.22)',
  },
  headerGlass: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'transparent',
    borderWidth: 0,
    borderColor: 'transparent',
  },
  headerMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  headerMetaTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.55)',
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  headerTextBlock: {
    flex: 1,
    paddingRight: 12,
  },
  headerDecorWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0,
  },
  headerWatermark: {
    position: 'absolute',
    right: 10,
    top: 10,
    opacity: 0,
    transform: [{ rotate: '12deg' }],
  },
  headerBlob1: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: 'rgba(255,255,255,0.42)',
    top: -70,
    right: -60,
  },
  headerBlob2: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: 'rgba(99, 102, 241, 0.14)',
    bottom: -70,
    left: -55,
  },
  headerBlob3: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    borderColor: 'rgba(117, 12, 65, 1)',
    backgroundColor: 'rgba(236, 72, 153, 0.10)',
    bottom: -35,
    right: 30,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 2,
    flexShrink: 1,
  },
  headerGreetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'nowrap',
  },
  headerWaveIcon: {
    marginLeft: 8,
    marginTop: 1,
  },
  headerSub: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.62)',
    marginBottom: 10,
  },
  headerChip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: 'rgba(20, 184, 166, 0.10)',
    borderWidth: 0,
    borderColor: 'transparent',
    maxWidth: '100%',
  },
  headerChipText: {
    marginLeft: 6,
    fontSize: 9,
    fontWeight: '800',
    color: 'rgba(13, 148, 136, 0.98)',
    flexShrink: 1,
    includeFontPadding: false,
    lineHeight: 12,
  },
  heroTextWrap: {
    flex: 1,
  },
  heroCard: {
    marginHorizontal: 16,
    borderRadius: 22,
    padding: 18,
    marginTop: 12,
    marginBottom: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    elevation: 2,
    shadowColor: 'rgba(16, 24, 40, 0.18)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 18,
  },
  heroArtBlob1: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.55)',
    top: -80,
    right: -60,
  },
  heroArtBlob2: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(109, 40, 217, 0.10)',
    bottom: -70,
    left: -60,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  heroKicker: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(17, 24, 39, 0.7)',
    marginBottom: 8,
  },
  heroContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroEmojiBox: {
    width: 54,
    height: 54,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  heroTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  heroSubtitle: {
    fontSize: 13,
    color: 'rgba(17, 24, 39, 0.7)',
  },
  datePill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderWidth: 0,
    borderColor: 'transparent',
    shadowColor: 'rgba(16, 24, 40, 0.10)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 14,
    elevation: 1,
  },
  datePillText: {
    fontSize: 11,
    fontWeight: '700',
    color: 'rgba(109, 40, 217, 0.90)',
  },
  quickActionsWrapper: {
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  quickActionsRow: {
    paddingVertical: 6,
  },
  actionChip: {
    backgroundColor: DASH_COLORS.chipNeutralBg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: DASH_COLORS.chipNeutralBorder,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginRight: 10,
  },
  actionChipPrimary: {
    backgroundColor: DASH_COLORS.chipPrimaryBg,
    borderColor: DASH_COLORS.chipPrimaryBorder,
  },
  actionChipAccent: {
    backgroundColor: DASH_COLORS.chipAccentBg,
    borderColor: DASH_COLORS.chipAccentBorder,
  },
  actionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  actionSub: {
    fontSize: 11,
    color: 'rgba(15,23,42,0.62)',
  },
  header: {
    padding: 20,
    paddingTop: 10,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 6,
    color: Colors.textSecondary,
  },
  moodCard: {
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    elevation: 4,
    shadowColor: 'rgba(16, 24, 40, 0.14)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  statsCol: {
    flex: 1,
  },
  statsColLeft: {
    marginRight: 12,
  },
  statItemWrap: {
    marginBottom: 12,
  },
  asymGrid: {
    marginTop: 4,
    paddingHorizontal: 8,
  },
  asymRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    marginBottom: 8,
  },
  asymCell: {
    flex: 1,
  },
  asymBig: {
    flex: 1.6,
    marginRight: 8,
  },
  asymMed: {
    flex: 1.2,
    marginRight: 8,
  },
  asymSmall: {
    flex: 1,
    marginRight: 8,
  },
  asymCardBig: {
    minHeight: 140,
  },
  asymCardSmall: {
    minHeight: 140,
  },
  cardIconWrap: {
    alignSelf: 'center',
    marginBottom: 8,
  },
  financeCardInner: {
    borderWidth: 0,
    paddingTop: 18,
    paddingBottom: 16,
    justifyContent: 'center',
  },
  financeDecor: {
    ...StyleSheet.absoluteFillObject,
  },
  financeArcA: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    right: -90,
    top: -110,
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
  financeArcB: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    left: -70,
    bottom: -90,
    backgroundColor: 'rgba(255,255,255,0.10)',
  },
  financeTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.86)',
    textAlign: 'center',
    marginBottom: 10,
  },
  financeValue: {
    fontSize: 28,
    fontWeight: '900',
    color: 'rgba(255,255,255,0.98)',
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  financeCaption: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.74)',
    textAlign: 'center',
    marginTop: 10,
  },
  materialCardOuter: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: 'rgba(0,0,0,0.08)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
  },
  materialCardInner: {
    borderRadius: 20,
    padding: 20,
    minHeight: 140,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  materialHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  materialIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    marginRight: 10,
  },
  materialTitle: {
    flex: 1,
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.86)',
  },
  materialValueRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 4,
  },
  materialValue: {
    fontSize: 22,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.92)',
    letterSpacing: -0.2,
  },
  materialUnit: {
    marginLeft: 4,
    paddingBottom: 2,
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.70)',
  },
  materialHelper: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(15,23,42,0.72)',
    lineHeight: 18,
  },
  statCardPrimary: {
    elevation: 5,
    shadowColor: 'rgba(16, 24, 40, 0.20)',
    shadowOffset: { width: 0, height: 22 },
    shadowRadius: 28,
  },
  statRings: {
    ...StyleSheet.absoluteFillObject,
  },
  statRingA: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    right: -70,
    bottom: -82,
    backgroundColor: 'transparent',
    borderWidth: 2,
  },
  statRingB: {
    position: 'absolute',
    width: 112,
    height: 112,
    borderRadius: 56,
    right: -40,
    bottom: -52,
    backgroundColor: 'transparent',
    borderWidth: 2,
  },
  statGlow: {
    position: 'absolute',
    top: -24,
    right: -24,
    width: 140,
    height: 140,
    borderRadius: 70,
  },
  statShimmer: {
    position: 'absolute',
    top: 0,
    left: -90,
    width: 130,
    height: '100%',
    opacity: 0.55,
  },
  statShimmerGrad: {
    width: '100%',
    height: '100%',
    transform: [{ skewX: '-18deg' }],
  },
  statSweep: {
    position: 'absolute',
    bottom: 10,
    left: -90,
    width: 120,
    height: 22,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.18)',
    opacity: 0.9,
  },
  statShine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 74,
    opacity: 0.75,
  },
  statEmojiWrap: {
    width: 44,
    height: 44,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.82)',
    borderWidth: 0,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  statEmoji: {
    fontSize: 18,
  },
  statIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  statIcon: {
    fontSize: 18,
  },
  statValueRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  statUnit: {
    marginLeft: 2,
    fontSize: 11,
    fontWeight: '800',
    paddingBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.textSecondary,
    marginTop: 2,
    textAlign: 'center',
  },
  statHelper: {
    marginTop: 2,
    fontSize: 10,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  moodCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  moodCardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.white,
    marginBottom: 4,
  },
  moodCardSubtitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.white,
  },
  moodEmoji: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emojiLarge: {
    fontSize: 32,
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 12,
    marginBottom: 6,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitleIcon: {
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: Colors.textPrimary,
  },
  sectionSub: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 6,
  },
  positivityScroll: {
    marginTop: 12,
  },
  horizontalContentPad: {
    paddingRight: 16,
  },
  boostCarousel: {
    marginTop: 6,
    paddingLeft: 16,
    paddingRight: 16,
  },
  boostCardOuter: {
    marginRight: 0,
    marginBottom: 0,
  },
  boostCard: {
    width: '100%',
    borderRadius: 22,
    padding: 16,
    minHeight: 124,
    borderWidth: 2,
    borderColor: 'rgba(15,23,42,0.08)',
    elevation: 2,
    shadowColor: 'rgba(16, 24, 40, 0.14)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 16,
  },
  boostCardExpanded: {
    shadowColor: 'rgba(16, 24, 40, 0.18)',
    shadowOffset: { width: 0, height: 14 },
    shadowRadius: 22,
    elevation: 3,
  },
  boostRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  boostMain: {
    flex: 1,
    marginLeft: 12,
    minWidth: 0,
  },
  boostHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  boostExpandedHint: {
    marginTop: 8,
    fontSize: 11,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.55)',
  },
  boostFooter: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  boostCtaPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(99, 102, 241, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.18)',
  },
  boostExpandChevron: {
    fontSize: 18,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.38)',
    marginLeft: 10,
  },
  boostTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  boostIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0,
    borderColor: 'transparent',
  },
  boostEmoji: {
    fontSize: 18,
  },
  boostIcon: {
    fontSize: 18,
  },
  boostTagPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(17, 24, 39, 0.06)',
    flexShrink: 0,
    maxWidth: 140,
  },
  boostTagText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.3,
    color: 'rgba(17, 24, 39, 0.65)',
    textTransform: 'uppercase',
  },
  boostTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 6,
    flexShrink: 1,
    paddingRight: 10,
  },
  boostText: {
    fontSize: 13,
    color: 'rgba(15,23,42,0.62)',
    lineHeight: 18,
  },
  boostCtaRow: {
    marginTop: 14,
  },
  boostCta: {
    fontSize: 13,
    fontWeight: '800',
    color: DASH_COLORS.accent,
  },
  trophyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderWidth: 2,
    borderColor: 'rgba(15,23,42,0.08)',
    elevation: 2,
    shadowColor: 'rgba(16, 24, 40, 0.14)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 16,
  },
  badgeRow: {
    paddingRight: 16,
  },
  badgeItem: {
    width: 92,
    marginRight: 12,
  },
  badgeItemLocked: {
    opacity: 0.45,
  },
  badgeIconWrap: {
    width: 92,
    height: 84,
    borderRadius: 16,
    backgroundColor: 'rgba(15,23,42,0.03)',
    borderWidth: 2,
    borderColor: 'rgba(15,23,42,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    overflow: 'hidden',
  },
  badgeIconWrapUnlocked: {
    backgroundColor: '#EEF2FF',
    borderColor: 'rgba(109, 40, 217, 0.12)',
  },
  badgeIcon: {
    fontSize: 26,
  },
  badgeIconLocked: {
    opacity: 0.55,
  },
  badgeLockPill: {
    position: 'absolute',
    right: 8,
    top: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(17, 24, 39, 0.08)',
  },
  badgeLockText: {
    fontSize: 12,
  },
  badgeTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#0F172A',
  },
  seeAll: {
    fontSize: 14,
    color: 'rgba(79, 70, 229, 0.92)',
    fontWeight: '700',
  },
  trophyHint: {
    marginTop: 10,
    fontSize: 12,
    color: 'rgba(15,23,42,0.55)',
  },
  trophyExpandWrap: {
    overflow: 'hidden',
  },
  trophyExpandDivider: {
    height: 1,
    backgroundColor: 'rgba(15,23,42,0.06)',
    marginBottom: 10,
  },
  trophyExpandContent: {
    paddingBottom: 4,
  },
  trophyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  trophyRowIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 14,
    backgroundColor: 'rgba(99,102,241,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  trophyRowIconWrapLocked: {
    backgroundColor: 'rgba(15,23,42,0.05)',
  },
  trophyRowBody: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  trophyRowTitle: {
    flex: 1,
    marginRight: 10,
    fontSize: 14,
    fontWeight: '900',
    color: '#0F172A',
  },
  trophyRowStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  trophyRowStatusPillLocked: {
    backgroundColor: 'rgba(15,23,42,0.06)',
  },
  trophyRowStatusPillUnlocked: {
    backgroundColor: 'rgba(20,184,166,0.10)',
  },
  trophyRowStatusText: {
    marginLeft: 6,
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.72)',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.30)',
    justifyContent: 'flex-end',
  },
  modalBackdropTouch: {
    ...StyleSheet.absoluteFillObject,
  },
  modalCardWrap: {
    paddingHorizontal: 16,
    paddingBottom: 18,
  },
  modalCard: {
    borderRadius: 22,
    padding: 16,
    borderWidth: 0,
    borderColor: 'transparent',
    shadowColor: 'rgba(16, 24, 40, 0.22)',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 1,
    shadowRadius: 26,
    elevation: 6,
  },
  sheetHandleWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 4,
    paddingBottom: 10,
  },
  sheetHandle: {
    width: 44,
    height: 5,
    borderRadius: 99,
    backgroundColor: 'rgba(15,23,42,0.14)',
  },
  bottomSheetCard: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
    overflow: 'hidden',
  },
  modalTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  modalIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderWidth: 0,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTagPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(17, 24, 39, 0.06)',
  },
  modalTagText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.3,
    color: 'rgba(17, 24, 39, 0.65)',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  modalDesc: {
    fontSize: 13,
    fontWeight: '600',
    color: 'rgba(15,23,42,0.70)',
    lineHeight: 19,
  },
  modalBtnRow: {
    flexDirection: 'row',
    marginTop: 16,
  },
  modalBtn: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  modalBtnPrimary: {
    backgroundColor: DASH_COLORS.accentSolid,
    borderColor: 'rgba(79, 70, 229, 0.22)',
    marginRight: 12,
  },
  modalBtnPrimaryText: {
    fontSize: 13,
    fontWeight: '900',
    color: Colors.white,
  },
  modalBtnGhost: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderColor: 'rgba(15,23,42,0.08)',
  },
  modalBtnGhostText: {
    fontSize: 13,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.80)',
  },
  statModalHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statTipList: {
    marginTop: 14,
  },
  statTipRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  statTipDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(79, 70, 229, 0.85)',
    marginTop: 7,
    marginRight: 10,
  },
  statTipText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.74)',
    lineHeight: 18,
  },
  trophyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  moodModalHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  moodModalTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: Colors.textPrimary,
  },
  moodModalSub: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  moodModalCloseBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: 2,
  },
  moodGridItem: {
    width: '30.5%',
    marginBottom: 20,
    alignItems: 'center',
  },
  moodGridItemActive: {
    transform: [{ scale: 1.02 }],
  },
  moodGridEmojiWrap: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: 'rgba(16, 24, 40, 0.16)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 18,
    elevation: 2,
  },
  moodGridEmojiWrapActive: {
    borderColor: 'rgba(99, 102, 241, 0.35)',
    backgroundColor: '#EEF2FF',
  },
  moodGridEmoji: {
    fontSize: 24,
  },
  moodGridLabel: {
    marginTop: 8,
    fontSize: 11,
    fontWeight: '800',
    color: Colors.textSecondary,
  },
  moodGridLabelActive: {
    color: Colors.textPrimary,
  },
  trophyModalRoot: {
    flex: 1,
    backgroundColor: DASH_COLORS.screenBg,
    paddingHorizontal: 16,
  },
  trophyModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 12,
  },
  trophyModalTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: Colors.textPrimary,
  },
  trophyModalSub: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.60)',
  },
  trophyModalClose: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  trophyModalGrid: {
    paddingTop: 6,
    paddingBottom: 24,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  trophyGridItem: {
    width: '48%',
    marginBottom: 14,
  },
  trophyGridItemLocked: {
    opacity: 0.55,
  },
  trophyGridIconWrap: {
    width: '100%',
    height: 110,
    borderRadius: 18,
    backgroundColor: Colors.neutral100,
    borderWidth: 1,
    borderColor: 'rgba(229, 231, 235, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    overflow: 'hidden',
  },
  trophyGridIconWrapUnlocked: {
    backgroundColor: '#EEF2FF',
    borderColor: 'rgba(79, 70, 229, 0.14)',
  },
  trophyGridTitle: {
    fontSize: 12,
    fontWeight: '900',
    color: Colors.textPrimary,
  },
  positivityCard: {
    width: width * 0.7,
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginRight: 12,
    elevation: 2,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  positivityEmoji: {
    fontSize: 28,
    marginBottom: 8,
  },
  positivityTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  positivityText: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  goalCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  goalIcon: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: 'rgba(79, 70, 229, 0.10)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  goalEmoji: {
    fontSize: 24,
  },
  goalContent: {
    flex: 1,
    justifyContent: 'center',
  },
  goalTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(79, 70, 229, 0.14)',
    borderRadius: 3,
    marginBottom: 4,
  },
  progressFill: {
    height: '100%',
    backgroundColor: DASH_COLORS.accentSolid,
    borderRadius: 3,
  },
  goalProgress: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  chartCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  chart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 150,
  },
  chartBar: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginHorizontal: 4,
  },
  bar: {
    width: '100%',
    borderRadius: 8,
    minHeight: 20,
  },
  chartLabel: {
    marginTop: 8,
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  activityCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  activityIcon: {
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityEmoji: {
    fontSize: 24,
  },
  activityContent: {
    flex: 1,
    justifyContent: 'center',
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  emptyAchievements: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  emptyEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
});
export default DashboardScreen;