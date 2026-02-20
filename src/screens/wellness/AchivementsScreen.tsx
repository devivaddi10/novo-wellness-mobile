import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Modal,
  Easing,
  Pressable,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store/Store';
import { selectWellness } from '../../store/slices/wellnessSlice';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { recomputeBadges, type Badge } from '../../store/slices/achivementsSlice';
import { useNavigation } from '@react-navigation/native';
import Svg, { Circle } from 'react-native-svg';

const ACH_COLORS = {
  screenBg: '#F7F8FC',
  headerBg: '#FEF3C7',
  cardBg: '#FFFFFF',
  ink: '#0F172A',
  inkSoft: 'rgba(15,23,42,0.62)',
  stroke: 'rgba(15,23,42,0.06)',
};

const withAlpha = (hex: string, alpha: string) => {
  if (!hex) return hex;
  if (hex.startsWith('#') && hex.length === 7) return `${hex}${alpha}`;
  return hex;
};

const categoryColors: Record<string, { bg: string; text: string; ring: string }> = {
  Assessment: { bg: 'rgba(253, 230, 138, 0.45)', text: 'rgba(120, 53, 15, 0.9)', ring: 'rgba(245, 158, 11, 0.28)' },
  Mood: { bg: 'rgba(191, 219, 254, 0.55)', text: 'rgba(30, 64, 175, 0.9)', ring: 'rgba(59, 130, 246, 0.22)' },
  Journal: { bg: 'rgba(216, 180, 254, 0.50)', text: 'rgba(88, 28, 135, 0.9)', ring: 'rgba(168, 85, 247, 0.22)' },
  Goals: { bg: 'rgba(187, 247, 208, 0.55)', text: 'rgba(22, 101, 52, 0.9)', ring: 'rgba(34, 197, 94, 0.22)' },
  Engagement: { bg: 'rgba(254, 215, 170, 0.55)', text: 'rgba(124, 45, 18, 0.9)', ring: 'rgba(249, 115, 22, 0.22)' },
  Learning: { bg: 'rgba(251, 207, 232, 0.55)', text: 'rgba(157, 23, 77, 0.9)', ring: 'rgba(244, 114, 182, 0.22)' },
  default: { bg: 'rgba(226, 232, 240, 0.65)', text: 'rgba(15, 23, 42, 0.75)', ring: 'rgba(15,23,42,0.10)' },
};

const ProgressRing = ({ pct, color, size = 44 }: { pct: number; color: string; size?: number }) => {
  const strokeWidth = 5;
  const r = (size - strokeWidth) / 2;
  const c = 2 * Math.PI * r;
  const dashOffset = c * (1 - Math.min(1, Math.max(0, pct)));

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} style={{ transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={'rgba(15,23,42,0.10)'} strokeWidth={strokeWidth} fill="none" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${c} ${c}`}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
        />
      </Svg>
      <View pointerEvents="none" style={styles.ringCenter}>
        <Text style={styles.ringText}>{Math.round(Math.min(1, Math.max(0, pct)) * 100)}%</Text>
      </View>
    </View>
  );
};

const ScheduleBadgeCard = ({
  badge,
  idx,
  current,
  onPress,
  onLongPress,
  onPressCategory,
  entranceAnim,
}: {
  badge: Badge;
  idx: number;
  current: number;
  onPress: () => void;
  onLongPress?: () => void;
  onPressCategory: () => void;
  entranceAnim?: Animated.Value;
}) => {
  const press = useRef(new Animated.Value(1)).current;
  const pct = badge.target > 0 ? Math.min(1, Math.max(0, current / badge.target)) : 0;

  const palette = [
    { bg: '#EDE9FE', tint: '#7C3AED' },
    { bg: '#DBEAFE', tint: '#2563EB' },
    { bg: '#D1FAE5', tint: '#059669' },
    { bg: '#FFE4E6', tint: '#E11D48' },
    { bg: '#FFEDD5', tint: '#EA580C' },
    { bg: '#FCE7F3', tint: '#BE185D' },
    { bg: '#FEF3C7', tint: '#B45309' },
    { bg: '#E0F2FE', tint: '#0284C7' },
    { bg: '#DCFCE7', tint: '#16A34A' },
  ];
  const p = palette[Math.abs(idx) % palette.length];
  const tint = p.tint;
  const subtitle = badge.requirementText || badge.description;
  const ringColor = badge.earned ? 'rgba(22,163,74,0.92)' : withAlpha(tint, 'E6');

  const baseScale = entranceAnim ? entranceAnim.interpolate({ inputRange: [0, 1], outputRange: [0.98, 1] }) : (1 as any);
  const scale = entranceAnim ? (Animated.multiply(press, baseScale) as any) : press;
  const translateY = entranceAnim ? entranceAnim.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }) : 0;

  return (
    <TouchableOpacity
      activeOpacity={0.95}
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={() => {
        Animated.spring(press, { toValue: 0.98, useNativeDriver: true, speed: 26, bounciness: 0 }).start();
      }}
      onPressOut={() => {
        Animated.spring(press, { toValue: 1, useNativeDriver: true, speed: 18, bounciness: 6 }).start();
      }}
    >
      <Animated.View
        style={[
          styles.availBadgeOuter,
          {
            opacity: entranceAnim || 1,
            transform: [{ translateY }, { scale }],
          },
        ]}
      >
        <View
          style={[
            styles.availBadgeCard,
            {
              backgroundColor: badge.earned ? 'rgba(240, 253, 244, 0.94)' : withAlpha(tint, '08'),
              borderColor: badge.earned ? 'rgba(34,197,94,0.22)' : withAlpha(tint, '18'),
            },
          ]}
        >
          <View pointerEvents="none" style={styles.availBadgeDecor}>
            <View style={[styles.availBadgeBlobA, { backgroundColor: withAlpha(tint, '10') }]} />
            <View style={[styles.availBadgeBlobB, { backgroundColor: withAlpha(tint, '08') }]} />
          </View>

          <View style={styles.availBadgeTopRow}>
            <View style={[styles.availBadgeIconWrap, { backgroundColor: withAlpha(tint, '10'), borderColor: withAlpha(tint, '22') }]}>
              <Ionicons name={badge.icon as any} size={18} color={tint} />
            </View>

            <View style={styles.availBadgeTopText}>
              <View style={styles.availBadgeTitleRow}>
                <Text style={styles.availBadgeTitle} numberOfLines={1}>
                  {badge.title}
                </Text>
                {badge.earned ? (
                  <View style={styles.availEarnedPill}>
                    <Ionicons name="checkmark-circle" size={12} color={'rgba(22,163,74,0.92)'} style={{ marginRight: 6 }} />
                    <Text style={styles.availEarnedPillText}>Earned</Text>
                  </View>
                ) : null}
              </View>

              <Text style={styles.availBadgeDesc} numberOfLines={1}>
                {badge.description}
              </Text>

              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => {
                  onPressCategory();
                }}
                style={[styles.availCatChip, { backgroundColor: ((categoryColors as any)[badge.category] || categoryColors.default).bg }]}
              >
                <Text style={[styles.availCatChipText, { color: ((categoryColors as any)[badge.category] || categoryColors.default).text }]}>
                  {badge.category}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.availBadgeRingWrap}>
              <ProgressRing pct={badge.earned ? 1 : pct} color={ringColor} size={42} />
            </View>
          </View>

          {!badge.earned ? (
            <Text style={styles.availBadgeSubtleReq} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
};

const BadgeListItem = ({
  icon,
  title,
  description,
  earned,
  category,
  current,
  target,
  requirementText,
  onPress,
  onPressCategory,
  entranceAnim,
}: {
  icon: string;
  title: string;
  description: string;
  earned: boolean;
  category: string;
  current: number;
  target: number;
  requirementText: string;
  onPress: () => void;
  onPressCategory: () => void;
  entranceAnim?: Animated.Value;
}) => {
  const pct = target > 0 ? Math.min(1, Math.max(0, current / target)) : 0;

  const press = useRef(new Animated.Value(1)).current;

  const chip = (categoryColors as any)[category] || categoryColors.default;
  const ringColor = earned ? 'rgba(22,163,74,0.92)' : (chip.text as string);
  const subtitle = earned ? 'Earned' : requirementText || description;

  const gradMap: Record<string, [string, string]> = {
    Assessment: ['#FEF3C7', '#FFEDD5'],
    Mood: ['#DBEAFE', '#E0F2FE'],
    Journal: ['#EDE9FE', '#FCE7F3'],
    Goals: ['#DCFCE7', '#D1FAE5'],
    Engagement: ['#FFEDD5', '#FEF3C7'],
    Learning: ['#FCE7F3', '#EDE9FE'],
    default: ['#F1F5F9', '#E2E8F0'],
  };
  const colors = gradMap[category] || gradMap.default;

  const tint = String(chip.text || '').startsWith('#') ? (chip.text as string) : '#0F172A';
  const baseScale = entranceAnim ? entranceAnim.interpolate({ inputRange: [0, 1], outputRange: [0.98, 1] }) : (1 as any);
  const scale = entranceAnim ? (Animated.multiply(press, baseScale) as any) : press;
  const translateY = entranceAnim ? entranceAnim.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }) : 0;

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      onPressIn={() => {
        Animated.spring(press, { toValue: 0.97, useNativeDriver: true, speed: 26, bounciness: 0 }).start();
      }}
      onPressOut={() => {
        Animated.spring(press, { toValue: 1, useNativeDriver: true, speed: 18, bounciness: 6 }).start();
      }}
    >
      <Animated.View
        style={[
          styles.availCardOuter,
          {
            opacity: entranceAnim || 1,
            transform: [{ translateY }, { scale }],
          },
        ]}
      >
        <View
          style={[
            styles.availCardGrad,
            {
              backgroundColor: ((categoryColors as any)[category] || categoryColors.default).bg,
            },
          ]}
        >
          <View pointerEvents="none" style={styles.statRings}>
            <View style={[styles.statRingA, { borderColor: withAlpha(tint, '24') }]} />
            <View style={[styles.statRingB, { borderColor: withAlpha(tint, '18') }]} />
          </View>
          <View pointerEvents="none" style={[styles.statGlossBlobA, { backgroundColor: 'rgba(255,255,255,0.32)' }]} />
          <View pointerEvents="none" style={[styles.statGlossBlobB, { backgroundColor: 'rgba(255,255,255,0.22)' }]} />
          <View pointerEvents="none" style={styles.statGlossShine} />
          {!earned ? <View pointerEvents="none" style={styles.availFrostOverlay} /> : null}

          <View style={[styles.availIconCircle, { backgroundColor: chip.bg, borderColor: chip.ring }]}>
            <Ionicons name={icon as any} size={20} color={'rgba(15,23,42,0.78)'} />
          </View>

          <View style={styles.availBody}>
            <Text style={styles.availTitle} numberOfLines={1}>
              {title}
            </Text>
            <View style={styles.availSubRow}>
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={onPressCategory}
                style={[styles.availChip, { backgroundColor: chip.bg }]}
              >
                <Text style={[styles.availChipText, { color: chip.text }]}>{category}</Text>
              </TouchableOpacity>
              <Text style={styles.availSubtitle} numberOfLines={1}>
                {subtitle}
              </Text>
            </View>
          </View>

          <ProgressRing pct={earned ? 1 : pct} color={ringColor} size={44} />
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
};

const AchievementsScreen = ({ onScrollY }: { onScrollY?: (y: number) => void }) => {
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const wellness = useSelector(selectWellness);
  const { badges, totalPoints, level } = useSelector((state: RootState) => state.achievements);
  const { moodHistory } = useSelector((state: RootState) => state.mood);
  const { entries } = useSelector((state: RootState) => state.journal);
  const goals = useSelector((state: RootState) => state.goals.goals);

  const [detailBadge, setDetailBadge] = useState<Badge | null>(null);
  const [detailVisible, setDetailVisible] = useState(false);
  const detailAnim = useRef(new Animated.Value(0)).current;

  const earnedBadges = useMemo(() => badges.filter(b => b.earned), [badges]);

  const uiState = useMemo(() => {
    if (!badges) return 'loading' as const;
    if (Array.isArray(badges) && badges.length === 0) return 'empty' as const;
    return 'success' as const;
  }, [badges]);

  const entrance = useRef([
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
  ]).current;

  const progressPress = useRef([
    new Animated.Value(1),
    new Animated.Value(1),
    new Animated.Value(1),
    new Animated.Value(1),
    new Animated.Value(1),
  ]).current;

  const earnedEntrance = useRef<Animated.Value[]>([]);
  if (earnedEntrance.current.length !== Math.min(8, earnedBadges.length || 0)) {
    earnedEntrance.current = Array.from({ length: Math.min(8, earnedBadges.length || 0) }, (_, i) => earnedEntrance.current[i] || new Animated.Value(0));
  }

  const availEntrance = useRef<Animated.Value[]>([]);
  if (availEntrance.current.length !== Math.min(14, badges.length || 0)) {
    availEntrance.current = Array.from({ length: Math.min(14, badges.length || 0) }, (_, i) => availEntrance.current[i] || new Animated.Value(0));
  }

  const assessmentsCount = wellness?.nextAssessment ? 1 : 0;
  const moodEntriesCount = moodHistory.length;
  const journalEntriesCount = entries.length;
  const gameLevelsCount = Number(level || 0);

  const completedGoalsCount = goals.filter(g => g.progress >= g.target).length;
  const totalGoalsCount = goals.length;

  const activityStreakDays = useMemo(() => {
    const toDayKey = (d: Date) => {
      const dd = new Date(d);
      dd.setHours(0, 0, 0, 0);
      return `${dd.getFullYear()}-${String(dd.getMonth() + 1).padStart(2, '0')}-${String(dd.getDate()).padStart(2, '0')}`;
    };

    const activeDays = new Set<string>();
    moodHistory.forEach((m) => activeDays.add(toDayKey(new Date(m.date))));
    entries.forEach((e) => activeDays.add(toDayKey(new Date(e.date))));

    let streak = 0;
    const cur = new Date();
    cur.setHours(0, 0, 0, 0);
    while (activeDays.has(toDayKey(cur))) {
      streak += 1;
      cur.setDate(cur.getDate() - 1);
    }
    return streak;
  }, [entries, moodHistory]);

  useEffect(() => {
    dispatch(
      recomputeBadges({
        assessments: assessmentsCount,
        moods: moodEntriesCount,
        journals: journalEntriesCount,
        goalsCompleted: completedGoalsCount,
        goalsTotal: totalGoalsCount,
      })
    );
  }, [dispatch, assessmentsCount, moodEntriesCount, journalEntriesCount, completedGoalsCount, totalGoalsCount]);

  useEffect(() => {
    entrance.forEach((v) => v.setValue(0));
    Animated.stagger(
      70,
      entrance.map((v) =>
        Animated.timing(v, {
          toValue: 1,
          duration: 260,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        })
      )
    ).start();
  }, [entrance]);

  useEffect(() => {
    if (!earnedEntrance.current.length) return;
    earnedEntrance.current.forEach((v) => v.setValue(0));
    Animated.stagger(
      70,
      earnedEntrance.current.map((v) =>
        Animated.timing(v, {
          toValue: 1,
          duration: 260,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        })
      )
    ).start();
  }, [earnedBadges.length, earnedEntrance]);

  useEffect(() => {
    if (!availEntrance.current.length) return;
    availEntrance.current.forEach((v) => v.setValue(0));
    Animated.stagger(
      55,
      availEntrance.current.map((v) =>
        Animated.spring(v, {
          toValue: 1,
          useNativeDriver: true,
          speed: 14,
          bounciness: 10,
        })
      )
    ).start();
  }, [badges.length, availEntrance]);

  const getCurrentForBadge = (b: Badge) => {
    switch (b.metric) {
      case 'assessments':
        return assessmentsCount;
      case 'moods':
        return moodEntriesCount;
      case 'journals':
        return journalEntriesCount;
      case 'goals_completed':
        return completedGoalsCount;
      case 'goals_total':
        return totalGoalsCount;
      default:
        return 0;
    }
  };

  const openDetail = (b: Badge) => {
    setDetailBadge(b);
    setDetailVisible(true);
    detailAnim.setValue(0);
    Animated.spring(detailAnim, { toValue: 1, useNativeDriver: true, speed: 18, bounciness: 6 }).start();
  };

  const closeDetail = () => {
    Animated.timing(detailAnim, { toValue: 0, duration: 160, useNativeDriver: true }).start(() => {
      setDetailVisible(false);
      setDetailBadge(null);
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

  const navigateToCategory = (category: string) => {
    if (category === 'Assessment') {
      navigateUp('Assessments');
      return;
    }
    if (category === 'Mood') {
      navigateUp('Wellness', { switchTo: 'mood' });
      return;
    }
    if (category === 'Journal') {
      navigateUp('Wellness', { switchTo: 'journal' });
      return;
    }
    if (category === 'Goals') {
      navigateUp('Wellness', { switchTo: 'goals' });
      return;
    }
    if (category === 'Engagement') {
      navigateUp('Wellness', { switchTo: 'dashboard' });
      return;
    }
    navigateUp('Resources');
  };

  const SummaryStatCard = ({
    idx,
    icon,
    title,
    value,
    pastelBg,
    iconBg,
    iconTint,
    onPress,
    fullWidth,
  }: {
    idx: number;
    icon: string;
    title: string;
    value: string;
    pastelBg: string;
    iconBg: string;
    iconTint: string;
    onPress?: () => void;
    fullWidth?: boolean;
  }) => {
    const v = entrance[idx] || entrance[0];
    const press = progressPress[idx] || progressPress[0];
    const baseScale = v.interpolate({ inputRange: [0, 1], outputRange: [0.98, 1] });
    const scale = Animated.multiply(baseScale, press);

    return (
      <Animated.View
        style={[
          styles.summaryGridItem,
          fullWidth ? styles.summaryGridItemFull : null,
          {
            opacity: v,
            transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }) }, { scale }],
          },
        ]}
      >
        <Pressable
          android_ripple={{ color: 'rgba(15,23,42,0.06)' }}
          onPress={onPress}
          onPressIn={() => {
            Animated.timing(press, {
              toValue: 1.02,
              duration: 220,
              easing: Easing.out(Easing.cubic),
              useNativeDriver: true,
            }).start();
          }}
          onPressOut={() => {
            Animated.timing(press, {
              toValue: 1,
              duration: 220,
              easing: Easing.out(Easing.cubic),
              useNativeDriver: true,
            }).start();
          }}
          style={[styles.summaryStatCard, { backgroundColor: pastelBg }]}
        >
          <View pointerEvents="none" style={styles.statTileDecor}>
            <View style={styles.statTileBlobA} />
            <View style={styles.statTileBlobB} />
          </View>
          <View style={[styles.summaryStatIconCircle, { backgroundColor: iconBg }]}>
            <Ionicons name={icon as any} size={22} color={iconTint} />
          </View>
          <Text style={styles.summaryStatValue}>{value}</Text>
          <Text style={styles.summaryStatLabel} numberOfLines={1}>
            {title}
          </Text>
        </Pressable>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <View pointerEvents="none" style={styles.bgBubbles}>
        <View style={styles.bgBubbleA} />
        <View style={styles.bgBubbleB} />
        <View style={styles.bgBubbleC} />
        <View style={styles.bgBubbleD} />
      </View>
      <Modal transparent visible={detailVisible} animationType="none" onRequestClose={closeDetail}>
        <Animated.View
          style={[
            styles.detailBackdrop,
            { opacity: detailAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 1] }) },
          ]}
        >
          <TouchableOpacity activeOpacity={1} style={styles.detailBackdropTouch} onPress={closeDetail} />
          <Animated.View
            style={[
              styles.detailCardWrap,
              {
                opacity: detailAnim,
                transform: [
                  { translateY: detailAnim.interpolate({ inputRange: [0, 1], outputRange: [34, 0] }) },
                  { scale: detailAnim.interpolate({ inputRange: [0, 1], outputRange: [0.98, 1] }) },
                ],
                paddingBottom: Math.max(18, insets.bottom + 18),
              },
            ]}
          >
            <View style={styles.detailCard}>
              <View style={styles.detailHandle} />
              <ScrollView showsVerticalScrollIndicator={false} bounces={false} contentContainerStyle={{ paddingBottom: 6 }}>
                {detailBadge ? (
                  <>
                    <View style={styles.detailTopRow}>
                      <View
                        style={[
                          styles.detailIconCircle,
                          {
                            backgroundColor:
                              ((categoryColors as any)[detailBadge.category] || categoryColors.default).bg,
                            borderColor:
                              ((categoryColors as any)[detailBadge.category] || categoryColors.default).ring,
                          },
                        ]}
                      >
                        <Ionicons name={detailBadge.icon as any} size={22} color={'rgba(15,23,42,0.82)'} />
                      </View>
                      <View style={styles.detailTextWrap}>
                        <Text style={styles.detailTitle} numberOfLines={1}>
                          {detailBadge.title}
                        </Text>
                        <TouchableOpacity
                          activeOpacity={0.9}
                          onPress={() => {
                            closeDetail();
                            navigateToCategory(detailBadge.category);
                          }}
                          style={[
                            styles.detailChip,
                            {
                              backgroundColor:
                                ((categoryColors as any)[detailBadge.category] || categoryColors.default).bg,
                            },
                          ]}
                        >
                          <Text
                            style={[
                              styles.detailChipText,
                              {
                                color:
                                  ((categoryColors as any)[detailBadge.category] || categoryColors.default).text,
                              },
                            ]}
                          >
                            {detailBadge.category}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>

                    <Text style={styles.detailDesc}>{detailBadge.description}</Text>

                    <View style={styles.detailProgressBlock}>
                      {detailBadge.earned ? (
                        <View style={styles.detailEarnedRow}>
                          <Ionicons
                            name="checkmark-circle"
                            size={18}
                            color={'rgba(22,163,74,0.92)'}
                            style={{ marginRight: 8 }}
                          />
                          <Text style={styles.detailEarnedText}>Earned</Text>
                        </View>
                      ) : (
                        <>
                          <View style={styles.detailProgressMeta}>
                            <Text style={styles.detailProgressReq} numberOfLines={1}>
                              {detailBadge.requirementText}
                            </Text>
                            <Text style={styles.detailProgressPct}>
                              {Math.round((getCurrentForBadge(detailBadge) / Math.max(1, detailBadge.target)) * 100)}%
                            </Text>
                          </View>
                          <View style={styles.detailProgressTrack}>
                            <View
                              style={[
                                styles.detailProgressFill,
                                {
                                  width: `${Math.min(
                                    100,
                                    Math.max(
                                      0,
                                      (getCurrentForBadge(detailBadge) / Math.max(1, detailBadge.target)) * 100
                                    )
                                  )}%`,
                                },
                              ]}
                            />
                          </View>
                        </>
                      )}
                    </View>

                    <TouchableOpacity
                      activeOpacity={0.9}
                      onPress={() => {
                        closeDetail();
                        navigateToCategory(detailBadge.category);
                      }}
                      style={styles.detailPrimaryBtn}
                    >
                      <Text style={styles.detailPrimaryText}>Open {detailBadge.category}</Text>
                    </TouchableOpacity>
                  </>
                ) : null}
              </ScrollView>
            </View>
          </Animated.View>
        </Animated.View>
      </Modal>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.achScrollContent, { paddingBottom: Math.max(32, insets.bottom + 132) }]}
        scrollEventThrottle={16}
        onScroll={(e) => {
          const y = e.nativeEvent.contentOffset?.y ?? 0;
          onScrollY?.(y);
        }}
      >
        <View style={styles.achSectionWrap}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <View style={styles.summaryHeaderLeft}>
                <View style={styles.summaryTrophyCircle}>
                  <Ionicons name="trophy" size={18} color={'rgba(109,40,217,0.92)'} />
                </View>
                <Text style={styles.summaryTitle}>Achievement Badges</Text>
              </View>
            </View>

            <Text style={styles.summarySubtitle}>
              Track your wellness journey milestones and earn badges for your progress
            </Text>

            {uiState === 'loading' ? (
              <View style={styles.progressGrid}>
                <View style={styles.progressRow}>
                  <View style={styles.progressSkeletonGridCard} />
                  <View style={styles.progressGapCol} />
                  <View style={styles.progressSkeletonGridCard} />
                </View>
                <View style={styles.progressGapRow} />
                <View style={styles.progressRow}>
                  <View style={styles.progressSkeletonGridCard} />
                  <View style={styles.progressGapCol} />
                  <View style={styles.progressSkeletonGridCard} />
                </View>
              </View>
            ) : uiState === 'empty' ? (
              <View style={styles.achEmptyState}>
                <View style={styles.achEmptyIconCircle}>
                  <Ionicons name="ribbon-outline" size={26} color={'rgba(15,23,42,0.55)'} />
                </View>
                <Text style={styles.achEmptyTitle}>No progress yet</Text>
                <Text style={styles.achEmptySub}>Start logging your wellness activity to see progress cards here.</Text>
              </View>
            ) : (
              <View style={styles.summaryGridWrap}>
                <View pointerEvents="none" style={styles.summaryBubbles}>
                  <View style={[styles.summaryBubble, styles.summaryBubbleA]} />
                  <View style={[styles.summaryBubble, styles.summaryBubbleB]} />
                  <View style={[styles.summaryBubble, styles.summaryBubbleC]} />
                  <View style={[styles.summaryBubble, styles.summaryBubbleD]} />
                </View>

                <View style={styles.summaryGrid}>
                  <SummaryStatCard
                    idx={0}
                    icon={'ribbon-outline'}
                    title={'Badges Earned'}
                    value={String(earnedBadges.length)}
                    pastelBg={'#DCFCE7'}
                    iconBg={'#BBF7D0'}
                    iconTint={'rgba(22,163,74,0.92)'}
                  />
                  <SummaryStatCard
                    idx={1}
                    icon={'clipboard-outline'}
                    title={'Assessments'}
                    value={String(assessmentsCount)}
                    pastelBg={'#DBEAFE'}
                    iconBg={'#BFDBFE'}
                    iconTint={'rgba(37,99,235,0.92)'}
                  />
                  <SummaryStatCard
                    idx={2}
                    icon={'happy-outline'}
                    title={'Mood Entries'}
                    value={String(moodEntriesCount)}
                    pastelBg={'#E0F2FE'}
                    iconBg={'#BAE6FD'}
                    iconTint={'rgba(2,132,199,0.92)'}
                  />
                  <SummaryStatCard
                    idx={3}
                    icon={'book-outline'}
                    title={'Journal Entries'}
                    value={String(journalEntriesCount)}
                    pastelBg={'#FCE7F3'}
                    iconBg={'#FBCFE8'}
                    iconTint={'rgba(190,24,93,0.92)'}
                  />
                  <SummaryStatCard
                    idx={4}
                    icon={'game-controller-outline'}
                    title={'Game Levels'}
                    value={String(gameLevelsCount)}
                    pastelBg={'#EDE9FE'}
                    iconBg={'#DDD6FE'}
                    iconTint={'rgba(109,40,217,0.92)'}
                    fullWidth
                  />
                </View>
              </View>
            )}
          </View>
        </View>

        <View style={styles.achSectionWrap}>
          <View style={styles.earnedBadgesContainer}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionHint}>Your Earned Badges</Text>
              <View style={styles.countPill}>
                <Text style={styles.countPillText}>{earnedBadges.length}/{badges.length}</Text>
              </View>
            </View>

            <Text style={styles.achListSubtitle}>Congratulations on your achievements!</Text>

            {earnedBadges.length === 0 ? (
              <View style={styles.achEmptyState}>
                <View style={styles.achEmptyIconCircle}>
                  <Ionicons name="ribbon-outline" size={26} color={'rgba(15,23,42,0.55)'} />
                </View>
                <Text style={styles.achEmptyTitle}>No badges yet</Text>
                <Text style={styles.achEmptySub}>Complete small wellness actions to earn your first badge.</Text>
              </View>
            ) : (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.earnedScrollContent}
                decelerationRate="fast"
                snapToInterval={132}
                bounces={false}
              >
                {earnedBadges.map((b, i) => {
                  const bgMap: Record<string, string> = {
                    Assessment: '#FFEDD5',
                    Mood: '#E0F2FE',
                    Journal: '#FCE7F3',
                    Goals: '#DCFCE7',
                    Engagement: '#FEF3C7',
                    Learning: '#EDE9FE',
                    default: '#F1F5F9',
                  };
                  const tileBg = bgMap[b.category] || bgMap.default;
                  const ev = earnedEntrance.current[Math.min(i, earnedEntrance.current.length - 1)] || earnedEntrance.current[0];
                  const base = ev ? ev.interpolate({ inputRange: [0, 1], outputRange: [0.98, 1] }) : 1;
                  const earnedDate = b.earnedDate ? new Date(b.earnedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '';

                  return (
                    <Animated.View
                      key={b.id}
                      style={[
                        styles.earnedMiniWrap,
                        ev
                          ? {
                              opacity: ev,
                              transform: [
                                { translateY: ev.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }) },
                                { scale: base as any },
                              ],
                            }
                          : null,
                      ]}
                    >
                      <TouchableOpacity activeOpacity={0.95} onPress={() => openDetail(b)}>
                        <View style={[styles.earnedMiniCard, { backgroundColor: tileBg }]}>
                          <View style={styles.earnedMiniIconCircle}>
                            <Ionicons name={b.icon as any} size={22} color={'rgba(15,23,42,0.78)'} />
                          </View>
                          <Text style={styles.earnedMiniTitle} numberOfLines={2}>
                            {b.title}
                          </Text>
                          {earnedDate ? <Text style={styles.earnedMiniDate}>{earnedDate}</Text> : null}
                        </View>
                      </TouchableOpacity>
                    </Animated.View>
                  );
                })}
              </ScrollView>
            )}
          </View>
        </View>

        <View style={styles.achSectionWrap}>
          <View style={styles.badgeSectionPanel}>
            <View pointerEvents="none" style={styles.badgePanelDecor}>
              <View style={styles.badgePanelBlobA} />
              <View style={styles.badgePanelBlobB} />
            </View>

            <View style={styles.achListHeaderRow}>
              <Text style={styles.achListTitle}>Available Badges</Text>
              <View style={styles.countPill}>
                <Text style={styles.countPillText}>{badges.length} total</Text>
              </View>
            </View>
            <Text style={styles.achListSubtitle}>See what’s next and how close you are to unlocking each badge.</Text>

            <View style={styles.achListWrap}>
              {badges.map((b, i) => {
                const current = Math.min(getCurrentForBadge(b), b.target);
                const av = availEntrance.current[Math.min(i, Math.max(0, availEntrance.current.length - 1))] || availEntrance.current[0];
                return (
                  <ScheduleBadgeCard
                    key={b.id}
                    badge={b}
                    idx={i}
                    current={current}
                    onPress={() => {}}
                    onPressCategory={() => {}}
                    entranceAnim={av}
                  />
                );
              })}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ACH_COLORS.screenBg,
  },

  bgBubbles: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  bgBubbleA: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: 'rgba(124,58,237,0.03)',
    left: -120,
    top: 90,
  },
  bgBubbleB: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(2,132,199,0.03)',
    right: -110,
    top: 170,
  },
  bgBubbleC: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(22,163,74,0.03)',
    left: -130,
    bottom: 170,
  },
  bgBubbleD: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(219,39,119,0.03)',
    right: -110,
    bottom: 90,
  },

  achScrollContent: {
    paddingTop: 12,
    paddingBottom: 28,
  },
  dashboardScrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  dashboardCard: {
    width: 148,
    height: 128,
  },
  dashboardGap: {
    width: 12,
  },
  earnedBadgesContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.04)',
    elevation: 1,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
  },

  summaryGridWrap: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  summaryBubbles: {
    ...StyleSheet.absoluteFillObject,
  },
  summaryBubble: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    opacity: 0.03,
  },
  summaryBubbleA: {
    backgroundColor: '#A7F3D0',
    left: -60,
    top: -60,
  },
  summaryBubbleB: {
    backgroundColor: '#BFDBFE',
    right: -70,
    top: -40,
  },
  summaryBubbleC: {
    backgroundColor: '#DDD6FE',
    left: -40,
    bottom: -70,
  },
  summaryBubbleD: {
    backgroundColor: '#FBCFE8',
    right: -50,
    bottom: -80,
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  summaryGridItem: {
    width: '48%',
    marginBottom: 12,
  },
  summaryGridItemFull: {
    width: '100%',
  },
  summaryStatCard: {
    height: 132,
    borderRadius: 20,
    padding: 16,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    overflow: 'hidden',
    elevation: 1,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
  },
  statTileDecor: {
    ...StyleSheet.absoluteFillObject,
  },
  statTileBlobA: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: 'rgba(255,255,255,0.28)',
    right: -110,
    top: -80,
  },
  statTileBlobB: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(255,255,255,0.18)',
    left: -140,
    bottom: -150,
  },
  summaryStatIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  summaryStatValue: {
    fontSize: 18,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.90)',
    marginBottom: 8,
  },
  summaryStatLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.68)',
  },

  earnedScrollContent: {
    paddingTop: 4,
    paddingBottom: 4,
    paddingRight: 16,
  },
  earnedMiniWrap: {
    width: 120,
    marginRight: 12,
  },
  earnedMiniCard: {
    height: 140,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    elevation: 1,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    justifyContent: 'center',
  },
  earnedMiniIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.80)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    alignSelf: 'center',
    marginBottom: 12,
  },
  earnedMiniTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.86)',
    textAlign: 'center',
    marginBottom: 8,
  },
  earnedMiniDate: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.55)',
    textAlign: 'center',
  },

  achHeaderCard: {
    marginHorizontal: 16,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: ACH_COLORS.stroke,
    overflow: 'hidden',
  },
  achHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  achHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 10,
  },
  achTrophyCircle: {
    width: 44,
    height: 44,
    borderRadius: 18,
    backgroundColor: ACH_COLORS.cardBg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
    marginRight: 12,
  },
  achTrophyIcon: {
    fontSize: 20,
  },
  achHeaderTextWrap: {
    flex: 1,
  },
  achHeaderTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 4,
  },
  achHeaderSubtitle: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.68)',
  },
  achDatePill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: ACH_COLORS.cardBg,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
  },
  achDatePillText: {
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.72)',
  },

  achSectionWrap: {
    marginTop: 10,
    paddingHorizontal: 16,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#0F172A',
  },
  sectionHint: {
    fontSize: 16,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.86)',
  },
  countPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.10)',
  },
  countPillText: {
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.72)',
  },
  achStatsRow: {
    paddingRight: 10,
  },
  achStatCard: {
    width: 150,
    borderRadius: 18,
    padding: 14,
    marginRight: 12,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    backgroundColor: 'rgba(255,255,255,0.92)',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 14,
    elevation: 2,
  },
  earnedCardOuter: {
    borderRadius: 20,
    padding: 0,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.04)',
    elevation: 1,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    alignItems: 'stretch',
    overflow: 'hidden',
    minHeight: 120,
  },
  earnedCardGrad: {
    flex: 1,
    borderRadius: 20,
    padding: 12,
  },
  earnedDecor: {
    ...StyleSheet.absoluteFillObject,
  },
  earnedBlobA: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    top: -120,
    right: -120,
  },
  earnedBlobB: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    bottom: -150,
    left: -140,
  },
  earnedShine: {
    position: 'absolute',
    width: 140,
    height: 90,
    borderRadius: 60,
    top: 10,
    left: 18,
    backgroundColor: 'rgba(255,255,255,0.38)',
    transform: [{ rotate: '-12deg' }],
  },
  earnedTextBlock: {
    flex: 1,
    paddingRight: 34,
  },
  earnedKicker: {
    fontSize: 11,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.64)',
  },
  earnedTextLight: {
    color: 'rgba(255,255,255,0.92)',
  },
  earnedTitleBubbly: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.92)',
    lineHeight: 18,
  },
  earnedCornerIcon: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.78)',
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: 'rgba(16, 24, 40, 0.12)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 14,
    elevation: 3,
  },
  earnedMiniPillBubbly: {
    position: 'absolute',
    left: 12,
    bottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.86)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
  },
  earnedMiniPillTextBubbly: {
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.72)',
  },
  achStatCardLavender: {
    backgroundColor: 'rgba(237,233,254,0.95)',
  },
  achStatCardBeige: {
    backgroundColor: 'rgba(255,247,237,0.95)',
  },
  achStatCardSky: {
    backgroundColor: 'rgba(219,234,254,0.95)',
  },
  achStatCardMint: {
    backgroundColor: 'rgba(220,252,231,0.95)',
  },
  achStatIcon: {
    fontSize: 18,
    marginBottom: 10,
  },
  achStatValue: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 4,
  },
  achStatLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.62)',
  },

  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 1,
  },
  summaryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.90)',
  },
  summaryPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#EEF2FF',
    borderWidth: 1,
    borderColor: 'rgba(79, 70, 229, 0.18)',
  },
  summaryPillText: {
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(79, 70, 229, 0.94)',
  },
  summarySubtitle: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.56)',
    marginBottom: 12,
    lineHeight: 16,
  },

  progressGrid: {
    width: '100%',
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  progressGapCol: {
    width: 12,
  },
  progressGapRow: {
    height: 12,
  },
  progressItemWrap: {
    minHeight: 112,
  },
  progressCard: {
    borderRadius: 18,
    padding: 10,
    shadowColor: 'rgba(16, 24, 40, 0.08)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 14,
    elevation: 1,
    overflow: 'hidden',
    minHeight: 84,
  },
  progressLong: {
    flex: 1.55,
  },
  progressSmall: {
    flex: 1,
  },

  statCardOuter: {
    borderRadius: 20,
    padding: 0,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
    elevation: 1,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    alignItems: 'stretch',
    overflow: 'hidden',
    minHeight: 112,
  },
  statCardGrad: {
    flex: 1,
    borderRadius: 20,
    padding: 14,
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
  statGlossBlobA: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    right: -56,
    top: 10,
    opacity: 0.18,
  },
  statGlossBlobB: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    left: -78,
    bottom: -92,
    opacity: 0.08,
  },
  statGlossBlobC: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    right: -48,
    bottom: 18,
    opacity: 0.14,
  },
  statGlossShine: {
    position: 'absolute',
    top: -22,
    left: -36,
    width: 150,
    height: 90,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.14)',
    transform: [{ rotate: '-18deg' }],
  },
  statMiniBubbleA: {
    position: 'absolute',
    width: 34,
    height: 34,
    borderRadius: 17,
    right: 18,
    top: 18,
    opacity: 0.9,
  },
  statMiniBubbleB: {
    position: 'absolute',
    width: 18,
    height: 18,
    borderRadius: 9,
    right: 62,
    top: 52,
    opacity: 0.9,
  },
  statMiniBubbleC: {
    position: 'absolute',
    width: 22,
    height: 22,
    borderRadius: 11,
    left: 18,
    bottom: 18,
    opacity: 0.9,
  },
  statTextBlock: {
    flex: 1,
    paddingRight: 56,
  },
  statGlossTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.82)',
  },
  statGlossTitleLight: {
    color: 'rgba(255,255,255,0.92)',
  },
  statGlossValue: {
    marginTop: 12,
    fontSize: 22,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.92)',
    letterSpacing: -0.2,
  },
  statGlossValueLight: {
    color: '#FFFFFF',
  },
  statGlossHelper: {
    marginTop: 5,
    fontSize: 10,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.58)',
  },
  statGlossHelperLight: {
    color: 'rgba(255,255,255,0.82)',
  },
  statCornerIcon: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.72)',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  progressIconCircle: {
    width: 30,
    height: 30,
    borderRadius: 11,
    backgroundColor: 'rgba(255,255,255,0.70)',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressValue: {
    marginTop: 10,
    fontSize: 20,
    fontWeight: '900',
    color: ACH_COLORS.ink,
    marginBottom: 4,
  },
  progressLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: ACH_COLORS.inkSoft,
  },
  progressMeta: {
    marginTop: 4,
    fontSize: 10,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.48)',
  },

  progressTileWrap: {
    borderRadius: 18,
    shadowColor: 'rgba(16, 24, 40, 0.10)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 2,
    overflow: 'hidden',
    minHeight: 84,
  },
  progressTileGrad: {
    flex: 1,
    padding: 10,
    justifyContent: 'space-between',
  },
  progressTileTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressTileIconBubble: {
    width: 30,
    height: 30,
    borderRadius: 11,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressTileValue: {
    marginTop: 10,
    fontSize: 20,
    fontWeight: '900',
    color: 'rgba(255,255,255,0.98)',
    marginBottom: 4,
  },
  progressTileLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: 'rgba(255,255,255,0.92)',
  },
  progressTileMeta: {
    marginTop: 4,
    fontSize: 10,
    fontWeight: '800',
    color: 'rgba(255,255,255,0.85)',
  },

  achWhiteCard: {
    backgroundColor: '#FAFAFA',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.04)',
  },
  earnedGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  earnedTileTouch: {
    width: '48%',
    borderRadius: 20,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  earnedTileGrad: {
    borderRadius: 18,
    padding: 14,
    minHeight: 108,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  earnedTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  earnedIconBubble: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  earnedChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  earnedChipText: {
    fontSize: 11,
    fontWeight: '900',
    color: 'rgba(255,255,255,0.96)',
  },
  earnedTitleNew: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: '900',
    color: 'rgba(255,255,255,0.98)',
    lineHeight: 18,
  },
  earnedBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  earnedMiniPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.22)',
  },
  earnedMiniPillText: {
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(255,255,255,0.96)',
  },
  achCardTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 6,
  },
  achCardSubtitle: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.62)',
    marginBottom: 14,
  },
  achMiniRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  achMiniStat: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
  },
  achMiniValue: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 4,
  },
  achMiniLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.58)',
  },
  achMiniDivider: {
    width: 1,
    height: 44,
    backgroundColor: 'rgba(15,23,42,0.10)',
  },

  achEmptyState: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  achEmptyIconCircle: {
    width: 72,
    height: 72,
    borderRadius: 28,
    backgroundColor: 'rgba(203,213,225,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.10)',
    marginBottom: 14,
  },
  achEmptyIcon: {
    fontSize: 28,
  },
  achEmptyTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 6,
  },
  achEmptySub: {
    fontSize: 13,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.62)',
    textAlign: 'center',
  },

  achEarnedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(15,23,42,0.06)',
  },
  achEarnedIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(99,102,241,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  achEarnedIcon: {
    fontSize: 20,
  },
  achEarnedBody: {
    flex: 1,
    paddingRight: 10,
  },
  achEarnedTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#0F172A',
  },
  achEarnedSub: {
    marginTop: 2,
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.55)',
  },
  achEarnedCheck: {
    fontSize: 16,
    fontWeight: '900',
    color: '#16A34A',
  },

  achListHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
  },

  achListTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.90)',
  },
  achListSubtitle: {
    marginTop: 6,
    marginBottom: 10,
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.62)',
  },
  achListWrap: {
    paddingBottom: 10,
  },

  ringCenter: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringText: {
    fontSize: 11,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.72)',
  },

  availRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 12,
    shadowColor: 'rgba(16, 24, 40, 0.10)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 18,
    elevation: 2,
  },
  availRowCardEarned: {
    backgroundColor: 'rgba(236,253,245,0.72)',
  },
  availIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  availBody: {
    flex: 1,
    paddingRight: 10,
  },
  availTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 6,
  },
  availSubRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  availChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    marginRight: 10,
  },
  availChipText: {
    fontSize: 11,
    fontWeight: '900',
  },
  availSubtitle: {
    flex: 1,
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.55)',
  },

  availCardOuter: {
    marginBottom: 12,
    borderRadius: 24,
    padding: 0,
    borderWidth: 2,
    borderColor: 'rgba(15,23,42,0.08)',
    elevation: 3,
    shadowColor: 'rgba(16, 24, 40, 0.14)',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 1,
    shadowRadius: 20,
    alignItems: 'stretch',
    overflow: 'hidden',
  },
  availCardGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 24,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  availFrostOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },

  availBadgeOuter: {
    marginBottom: 12,
  },
  availBadgeCard: {
    borderRadius: 18,
    borderWidth: 1,
    shadowColor: 'rgba(16, 24, 40, 0.08)',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 1,
    shadowRadius: 18,
    elevation: 2,
    overflow: 'hidden',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  availBadgeDecor: {
    ...StyleSheet.absoluteFillObject,
  },
  availBadgeBlobA: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    top: -80,
    right: -80,
    opacity: 1,
  },
  availBadgeBlobB: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    bottom: -140,
    left: -130,
    opacity: 1,
  },
  availBadgeTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  availBadgeIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    marginRight: 12,
  },
  availBadgeSubtleReq: {
    marginTop: 10,
    fontSize: 11,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.50)',
  },
  availBadgeTopText: {
    flex: 1,
    minWidth: 0,
  },
  availBadgeTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  availBadgeRingWrap: {
    width: 54,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  availBadgeTitle: {
    flex: 1,
    minWidth: 0,
    paddingRight: 10,
    fontSize: 14,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.92)',
  },
  availEarnedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.80)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.20)',
  },
  availEarnedPillText: {
    fontSize: 11,
    fontWeight: '900',
    color: 'rgba(21,128,61,0.92)',
  },
  availBadgeDesc: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.58)',
  },
  availCatChip: {
    marginTop: 10,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  availCatChipText: {
    fontSize: 11,
    fontWeight: '900',
  },
  availProgressBlock: {
    marginTop: 12,
  },
  availReqRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  availReqText: {
    flex: 1,
    minWidth: 0,
    paddingRight: 10,
    fontSize: 11,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.55)',
  },
  availReqPct: {
    fontSize: 11,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.55)',
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  summaryTrophyCircle: {
    width: 32,
    height: 32,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(237,233,254,0.92)',
    borderWidth: 1,
    borderColor: 'rgba(109,40,217,0.14)',
    marginRight: 10,
  },
  progressScroller: {
    paddingTop: 12,
    paddingBottom: 2,
  },
  progressScrollCard: {
    width: 170,
  },
  progressScrollGap: {
    width: 12,
  },
  progressSkeletonRow: {
    flexDirection: 'row',
  },
  progressSkeletonCard: {
    width: 170,
    height: 106,
    borderRadius: 20,
    backgroundColor: 'rgba(15,23,42,0.06)',
    marginRight: 12,
  },
  progressSkeletonGridCard: {
    flex: 1,
    height: 106,
    borderRadius: 20,
    backgroundColor: 'rgba(15,23,42,0.06)',
  },

  badgeSectionPanel: {
    borderRadius: 22,
    padding: 14,
    backgroundColor: 'rgba(255,255,255,0.72)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    overflow: 'hidden',
  },
  badgePanelDecor: {
    ...StyleSheet.absoluteFillObject,
  },
  badgePanelBlobA: {
    position: 'absolute',
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: 'rgba(59, 130, 246, 0.10)',
    top: -80,
    right: -80,
  },
  badgePanelBlobB: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(244, 63, 94, 0.08)',
    bottom: -120,
    left: -120,
  },

  badgeRowCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.86)',
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    shadowColor: 'rgba(16, 24, 40, 0.10)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 18,
    elevation: 2,
    overflow: 'hidden',
  },
  badgeRowCardEarned: {
    backgroundColor: 'rgba(236,253,245,0.72)',
  },
  badgeRowCardLocked: {
    backgroundColor: 'rgba(255,255,255,0.84)',
  },
  badgeFrostOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(148, 163, 184, 0.06)',
  },
  badgeRowIconCircle: {
    width: 46,
    height: 46,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  badgeRowBody: {
    flex: 1,
  },
  badgeRowTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  badgeRowTop2: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  badgeRowTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '900',
    color: '#0F172A',
    paddingRight: 10,
  },
  badgeStatePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  badgeStatePillEarned: {
    backgroundColor: 'rgba(22,163,74,0.10)',
    borderColor: 'rgba(22,163,74,0.18)',
  },
  badgeStatePillLocked: {
    backgroundColor: 'rgba(15,23,42,0.05)',
    borderColor: 'rgba(15,23,42,0.08)',
  },
  badgeStateText: {
    fontSize: 11,
    fontWeight: '900',
  },
  badgeStateTextEarned: {
    color: 'rgba(22,163,74,0.92)',
  },
  badgeStateTextLocked: {
    color: 'rgba(15,23,42,0.62)',
  },
  badgeChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeChipText: {
    fontSize: 11,
    fontWeight: '900',
  },
  badgeRowDesc: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.62)',
    marginBottom: 10,
    lineHeight: 18,
  },
  badgeRowMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  badgeRowProgressText: {
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.7)',
  },
  badgeRowProgressRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeRowProgressNumbers: {
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.55)',
    marginRight: 10,
  },
  badgeRowProgressPct: {
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.55)',
  },
  badgeRowEarnedHint: {
    marginTop: 2,
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.55)',
  },
  badgeRowProgressTrack: {
    height: 7,
    borderRadius: 999,
    backgroundColor: 'rgba(15,23,42,0.06)',
    overflow: 'hidden',
  },
  badgeRowProgressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: 'rgba(79,70,229,0.62)',
  },

  detailBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'flex-end',
  },
  detailBackdropTouch: {
    ...StyleSheet.absoluteFillObject,
  },
  detailCardWrap: {
    paddingHorizontal: 16,
  },
  detailCard: {
    backgroundColor: 'rgba(255,255,255,0.97)',
    borderRadius: 24,
    padding: 16,
    maxHeight: 520,
    shadowColor: 'rgba(16, 24, 40, 0.22)',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 1,
    shadowRadius: 26,
    elevation: 6,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
  },
  detailHandle: {
    alignSelf: 'center',
    width: 44,
    height: 5,
    borderRadius: 99,
    backgroundColor: 'rgba(15,23,42,0.14)',
    marginBottom: 12,
  },
  detailTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  detailIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  detailTextWrap: {
    flex: 1,
  },
  detailTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 6,
  },
  detailChip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
  },
  detailChipText: {
    fontSize: 11,
    fontWeight: '900',
  },
  detailDesc: {
    fontSize: 13,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.72)',
    lineHeight: 20,
    marginBottom: 12,
  },
  detailProgressBlock: {
    padding: 12,
    borderRadius: 18,
    backgroundColor: 'rgba(15,23,42,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    marginBottom: 12,
  },
  detailEarnedRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailEarnedText: {
    fontSize: 13,
    fontWeight: '900',
    color: 'rgba(22,163,74,0.92)',
  },
  detailProgressMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  detailProgressReq: {
    flex: 1,
    paddingRight: 10,
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.7)',
  },
  detailProgressPct: {
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.55)',
  },
  detailProgressTrack: {
    height: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(15,23,42,0.10)',
    overflow: 'hidden',
  },
  detailProgressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: 'rgba(99,102,241,0.70)',
  },
  detailPrimaryBtn: {
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: 'rgba(99,102,241,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(99,102,241,0.14)',
  },
  detailPrimaryText: {
    fontSize: 13,
    fontWeight: '900',
    color: 'rgba(79, 70, 229, 0.94)',
  },
});
export default AchievementsScreen;