import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Alert,
  LayoutAnimation,
  Modal,
  Platform,
  Pressable,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  UIManager,
  Dimensions,
  KeyboardAvoidingView,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store/Store';
import {
  addGoal,
  clearLastAction,
  setGoalFrequency,
  toggleGoalComplete,
  updateGoal,
  removeGoal,
  type Goal,
  type GoalFrequency,
} from '../../store/slices/goalSlice';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const { width: SCREEN_W } = Dimensions.get('window');

// Material 3 Pastel Colors
const PASTEL = {
  blue: '#DBEAFE',
  blueDark: '#2563EB',
  purple: '#EDE9FE',
  purpleDark: '#7C3AED',
  green: '#DCFCE7',
  greenDark: '#16A34A',
  pink: '#FCE7F3',
  pinkDark: '#DB2777',
  yellow: '#FEF9C3',
  yellowDark: '#CA8A04',
  orange: '#FFEDD5',
  orangeDark: '#EA580C',
  surface: '#F7F8FC',
  onSurface: '#0F172A',
  onSurfaceVariant: 'rgba(15,23,42,0.68)',
};

const FrequencyDropdown = React.memo(
  ({
    value,
    onChange,
  }: {
    value: GoalFrequency;
    onChange: (v: GoalFrequency) => void;
  }) => {
    const [open, setOpen] = useState(false);
    const options: GoalFrequency[] = ['Daily', 'Weekly'];

    return (
      <View style={styles.dropdownContainer}>
        <TouchableOpacity activeOpacity={0.9} onPress={() => setOpen(!open)} style={styles.dropdownButton}>
          <Text style={styles.dropdownButtonText}>{value}</Text>
          <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={16} color={'rgba(15,23,42,0.60)'} />
        </TouchableOpacity>
        {open ? (
          <View style={styles.dropdownMenuWrap} pointerEvents="box-none">
            <Pressable style={styles.dropdownBackdrop} onPress={() => setOpen(false)} />
            <View style={styles.dropdownMenu}>
              {options.map((opt) => (
                <TouchableOpacity
                  key={opt}
                  activeOpacity={0.9}
                  onPress={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                  style={[styles.dropdownItem, value === opt && styles.dropdownItemActive]}
                >
                  <Text style={[styles.dropdownItemText, value === opt && styles.dropdownItemTextActive]}>{opt}</Text>
                  {value === opt ? <Ionicons name="checkmark" size={16} color={'#2563EB'} /> : null}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ) : null}
      </View>
    );
  }
);

const GoalFormModal = React.memo(
  ({
    visible,
    title,
    primaryLabel,
    nameValue,
    onChangeName,
    descValue,
    onChangeDesc,
    showFrequency,
    frequency,
    onChangeFrequency,
    onClose,
    onSave,
  }: {
    visible: boolean;
    title: string;
    primaryLabel: string;
    nameValue: string;
    onChangeName: (v: string) => void;
    descValue?: string;
    onChangeDesc?: (v: string) => void;
    showFrequency?: boolean;
    frequency?: GoalFrequency;
    onChangeFrequency?: (v: GoalFrequency) => void;
    onClose: () => void;
    onSave: () => void;
  }) => {
    const handleSave = useCallback(() => {
      onSave();
    }, [onSave]);

    return (
      <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
        <View style={styles.modalOverlay}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            style={styles.modalCenter}
            keyboardVerticalOffset={0}
          >
            <View style={styles.keyboardView}>
              <View style={styles.createCard}>
                <View style={styles.createHeader}>
                  <Text style={styles.createTitle}>{title}</Text>
                  <TouchableOpacity activeOpacity={0.9} onPress={onClose} style={styles.createCloseBtn}>
                    <Ionicons name="close" size={18} color={'rgba(15,23,42,0.72)'} />
                  </TouchableOpacity>
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Goal Name</Text>
                  <TextInput
                    value={nameValue}
                    onChangeText={onChangeName}
                    placeholder="Enter goal name"
                    placeholderTextColor={'rgba(15,23,42,0.35)'}
                    style={styles.createInput}
                    autoFocus={false}
                    blurOnSubmit={false}
                  />
                </View>

                {typeof descValue === 'string' && typeof onChangeDesc === 'function' ? (
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Description</Text>
                    <TextInput
                      value={descValue}
                      onChangeText={onChangeDesc}
                      placeholder="Enter description"
                      placeholderTextColor={'rgba(15,23,42,0.35)'}
                      style={[styles.createInput, styles.createInputMultiline]}
                      multiline
                      numberOfLines={2}
                      blurOnSubmit={false}
                    />
                  </View>
                ) : null}

                {showFrequency && frequency && onChangeFrequency ? (
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Frequency</Text>
                    <FrequencyDropdown value={frequency} onChange={onChangeFrequency} />
                  </View>
                ) : null}

                <TouchableOpacity activeOpacity={0.9} onPress={handleSave} style={styles.createSaveBtn}>
                  <Text style={styles.createSaveText}>{primaryLabel}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    );
  }
);

const GoalsScreen = ({ onScrollY }: { onScrollY?: (y: number) => void }) => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const { goals, status, error, lastAction } = useSelector((state: RootState) => state.goals);

  const scrollRef = useRef<ScrollView | null>(null);
  const [todaysGoalsY, setTodaysGoalsY] = useState(0);

  const toastAnim = useRef(new Animated.Value(0)).current;
  const toastHideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [completedOpen, setCompletedOpen] = useState(false);

  // Edit Modal State
  const [editOpen, setEditOpen] = useState(false);
  const [editGoalId, setEditGoalId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editFreq, setEditFreq] = useState<GoalFrequency>('Daily');

  // Create Modal State
  const [createOpen, setCreateOpen] = useState(false);
  const [createName, setCreateName] = useState('');
  const [createFreq, setCreateFreq] = useState<GoalFrequency>('Daily');

  // Quick Add Popup State
  const [quickAddPopupOpen, setQuickAddPopupOpen] = useState(false);
  const [quickAddItem, setQuickAddItem] = useState<(typeof quickAdds)[number] | null>(null);
  const [quickAddFreq, setQuickAddFreq] = useState<GoalFrequency>('Daily');
  const popupAnim = useRef(new Animated.Value(0)).current;
  const backdropAnim = useRef(new Animated.Value(0)).current;

  // Quick Add Popup Animation
  useEffect(() => {
    if (quickAddPopupOpen) {
      backdropAnim.setValue(0);
      popupAnim.setValue(0.9);
      Animated.parallel([
        Animated.timing(backdropAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
        Animated.spring(popupAnim, { toValue: 1, useNativeDriver: true, speed: 18, bounciness: 4 }),
      ]).start();
    }
  }, [quickAddPopupOpen]);

  const closeQuickAddPopup = () => {
    Animated.parallel([
      Animated.timing(backdropAnim, { toValue: 0, duration: 150, useNativeDriver: true }),
      Animated.timing(popupAnim, { toValue: 0.9, duration: 150, useNativeDriver: true }),
    ]).start(() => {
      setQuickAddPopupOpen(false);
      setQuickAddItem(null);
    });
  };

  const openQuickAddPopup = (item: (typeof quickAdds)[number]) => {
    setQuickAddItem(item);
    setQuickAddFreq('Daily');
    setQuickAddPopupOpen(true);
  };

  const confirmQuickAdd = () => {
    if (!quickAddItem) return;
    
    const newGoal: Goal = {
      id: Date.now().toString(),
      title: quickAddItem.title,
      description: quickAddItem.helper,
      category: quickAddItem.category,
      progress: 0,
      target: quickAddItem.target,
      icon: quickAddItem.icon,
      color: quickAddItem.color,
      frequency: quickAddFreq,
      note: '',
      createdAt: Date.now(),
      completedAtByPeriod: {},
    };

    dispatch(addGoal(newGoal));
    closeQuickAddPopup();
    
    // Scroll to Today's Goals
    setTimeout(() => {
      const targetY = Math.max(0, (todaysGoalsY || 0) - 12);
      scrollRef.current?.scrollTo({ y: targetY, animated: true });
    }, 100);
  };

  const quickAdds = [
    {
      key: 'water',
      title: 'Drink Water',
      helper: 'Stay hydrated',
      icon: 'water-outline',
      category: 'Health',
      target: 8,
      color: ['#BAE6FD', '#60A5FA'],
    },
    {
      key: 'read',
      title: 'Read 10 Mins',
      helper: 'Brain boost',
      icon: 'book-outline',
      category: 'Mindfulness',
      target: 10,
      color: ['#DDD6FE', '#A78BFA'],
    },
    {
      key: 'walk',
      title: 'Go for a Walk',
      helper: 'Fresh air',
      icon: 'walk-outline',
      category: 'Fitness',
      target: 20,
      color: ['#BBF7D0', '#34D399'],
    },
    {
      key: 'sleep',
      title: 'Sleep Early',
      helper: 'Recharge',
      icon: 'moon-outline',
      category: 'Health',
      target: 1,
      color: ['#E0E7FF', '#818CF8'],
    },
    {
      key: 'kindness',
      title: 'Kindness Act',
      helper: 'Spread joy',
      icon: 'heart-outline',
      category: 'Mindfulness',
      target: 1,
      color: ['#FBCFE8', '#F472B6'],
    },
    {
      key: 'noscreens',
      title: 'No Screens',
      helper: 'Before bed',
      icon: 'phone-portrait-outline',
      category: 'Health',
      target: 1,
      color: ['#FEF3C7', '#F59E0B'],
    },
  ];

  const nowMs = Date.now();
  const dayKey = useMemo(() => {
    const d = new Date(nowMs);
    const pad2 = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }, [nowMs]);
  const weekKey = useMemo(() => {
    const d = new Date(nowMs);
    const day = d.getDay();
    const diff = (day + 6) % 7;
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - diff);
    const pad2 = (n: number) => String(n).padStart(2, '0');
    const start = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
    return `W:${start}`;
  }, [nowMs]);
  const dailyPeriodKey = `D:${dayKey}`;
  const weeklyPeriodKey = weekKey;

  const isDoneInDaily = useCallback(
    (g: any) => Boolean(g?.completedAtByPeriod && g.completedAtByPeriod[dailyPeriodKey]),
    [dailyPeriodKey]
  );
  const isDoneInWeekly = useCallback(
    (g: any) => Boolean(g?.completedAtByPeriod && g.completedAtByPeriod[weeklyPeriodKey]),
    [weeklyPeriodKey]
  );

  const allGoals = goals;

  const activeGoals = useMemo(() => {
    return allGoals
      .filter(g => {
        const freq = (g.frequency || 'Daily') as GoalFrequency;
        if (freq === 'Daily') return !isDoneInDaily(g);
        return !isDoneInWeekly(g);
      })
      .slice()
      .sort((a, b) => (Number((b as any).createdAt || 0) - Number((a as any).createdAt || 0)));
  }, [allGoals, isDoneInDaily, isDoneInWeekly]);

  const completedGoals = useMemo(() => {
    return allGoals
      .filter(g => {
        const freq = (g.frequency || 'Daily') as GoalFrequency;
        if (freq === 'Daily') return isDoneInDaily(g);
        return isDoneInWeekly(g);
      })
      .slice()
      .sort((a, b) => (Number((b as any).createdAt || 0) - Number((a as any).createdAt || 0)));
  }, [allGoals, isDoneInDaily, isDoneInWeekly]);

  const completionPct = useMemo(() => {
    const done = completedGoals.length;
    const total = Math.max(1, allGoals.length);
    return Math.round((done / total) * 100);
  }, [completedGoals.length, allGoals.length]);

  useEffect(() => {
    if (!lastAction) return;
    if (toastHideTimer.current) clearTimeout(toastHideTimer.current);

    toastAnim.setValue(0);
    Animated.spring(toastAnim, { toValue: 1, useNativeDriver: true, speed: 18, bounciness: 6 }).start();
    const dwellMs = lastAction.type === 'completed' ? 3200 : 1400;
    toastHideTimer.current = setTimeout(() => {
      Animated.timing(toastAnim, { toValue: 0, duration: 160, useNativeDriver: true }).start(() => {
        dispatch(clearLastAction());
      });
    }, dwellMs);

    return () => {
      if (toastHideTimer.current) clearTimeout(toastHideTimer.current);
    };
  }, [lastAction, toastAnim, dispatch]);

  // Quick Add Card Component
  const QuickAddCard = React.memo(
    ({
      item,
      bg,
      tint,
      onPress,
    }: {
      item: { key: string; title: string; helper: string; icon: string };
      bg: string;
      tint: string;
      onPress: () => void;
    }) => {
      const press = useRef(new Animated.Value(1)).current;
      const [added, setAdded] = useState(false);

      const handlePress = () => {
        onPress();
        setAdded(true);
        setTimeout(() => setAdded(false), 1000);
      };

      return (
        <Animated.View
          style={{
            transform: [{ scale: press }],
            opacity: added ? 0.6 : 1,
          }}
        >
          <Pressable
            android_ripple={{ color: 'rgba(15,23,42,0.06)' }}
            onPress={handlePress}
            onPressIn={() => {
              Animated.timing(press, { toValue: 1.02, duration: 120, useNativeDriver: true }).start();
            }}
            onPressOut={() => {
              Animated.timing(press, { toValue: 1, duration: 140, useNativeDriver: true }).start();
            }}
            style={({ pressed }) => [
              styles.quickPill,
              {
                backgroundColor: bg,
                borderColor: 'rgba(0,0,0,0.05)',
                opacity: pressed ? 0.98 : 1,
              },
            ]}
          >
            <View pointerEvents="none" style={styles.quickBubbles}>
              <View style={styles.quickBubbleA} />
              <View style={styles.quickBubbleB} />
            </View>
            <View style={styles.quickTopRow}>
              <View style={[styles.quickIconWrap, { backgroundColor: 'rgba(255,255,255,0.72)', borderColor: 'rgba(0,0,0,0.04)' }]}>
                <Ionicons name={item.icon as any} size={18} color={tint} />
              </View>
            </View>
            <Text style={styles.quickTitle} numberOfLines={1}>{item.title}</Text>
            <Text style={styles.quickHelper} numberOfLines={1}>{item.helper}</Text>
          </Pressable>
        </Animated.View>
      );
    }
  );

  // Type chip colors
  const typeChipBg: Record<string, string> = {
    Daily: PASTEL.blue,
    Weekly: PASTEL.purple,
  };

  const typeChipText: Record<string, string> = {
    Daily: PASTEL.blueDark,
    Weekly: PASTEL.purpleDark,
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

  const openCreateGoal = () => {
    setCreateFreq('Daily');
    setCreateName('');
    setCreateOpen(true);
  };

  const onSaveCreateGoal = useCallback(() => {
    const clean = String(createName).trim();
    if (!clean.length) return;
    dispatch(
      addGoal({
        id: Date.now().toString(),
        title: clean,
        description: createFreq === 'Daily' ? 'Daily goal' : 'Weekly goal',
        category: 'Goals',
        progress: 0,
        target: 1,
        icon: '🎯',
        color: ['#DBEAFE', '#EEF2FF'],
        frequency: createFreq,
        note: '',
      })
    );
    setCreateOpen(false);
    setCreateName('');
    setCreateFreq('Daily');
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ y: 0, animated: true });
    });
  }, [dispatch, createName, createFreq]);

  const animateList = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  };

  const onToggleComplete = useCallback((id: string) => {
    LayoutAnimation.configureNext({
      duration: 250,
      update: { type: LayoutAnimation.Types.easeInEaseOut },
      create: { type: LayoutAnimation.Types.easeInEaseOut, property: LayoutAnimation.Properties.opacity },
      delete: { type: LayoutAnimation.Types.easeInEaseOut, property: LayoutAnimation.Properties.opacity },
    });
    dispatch(toggleGoalComplete({ id }));
  }, [dispatch]);

  const onEditGoal = useCallback((goal: Goal) => {
    setEditGoalId(goal.id);
    setEditTitle(goal.title || '');
    setEditDesc(goal.description || '');
    setEditFreq(((goal as any).frequency || 'Daily') as GoalFrequency);
    setEditOpen(true);
  }, []);

  const onSaveEditGoal = useCallback(() => {
    if (!editGoalId) return;
    const cleanTitle = String(editTitle).trim();
    if (!cleanTitle.length) return;
    const nextDesc = editFreq === 'Daily' ? 'Daily goal' : 'Weekly goal';
    dispatch(updateGoal({ id: editGoalId, patch: { title: cleanTitle, description: nextDesc, frequency: editFreq } }));
    setEditOpen(false);
    setEditGoalId(null);
  }, [dispatch, editGoalId, editTitle, editFreq]);

  const onDeleteGoal = useCallback(
    (goal: Goal) => {
      Alert.alert('Delete goal?', `Are you sure you want to delete "${goal.title}"?`, [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            dispatch(removeGoal({ id: goal.id }));
          },
        },
      ]);
    },
    [dispatch]
  );

  const { historyByDay } = useSelector((state: RootState) => state.goals);
  const sortedHistory = useMemo(() => {
    const keys = Object.keys(historyByDay || {}).sort((a, b) => (a < b ? 1 : -1));
    return keys.slice(0, 7).map((k) => ({ k, v: historyByDay[k] ?? 0 }));
  }, [historyByDay]);

  const allTimeTotal = useMemo(() => {
    return Object.values(historyByDay || {}).reduce((a, b) => a + (b || 0), 0);
  }, [historyByDay]);

  const weekAvg = useMemo(() => {
    const vals = Object.values(historyByDay || {});
    if (!vals.length) return 0;
    const total = vals.reduce((a, b) => a + (b || 0), 0);
    const weeks = Math.max(1, Math.ceil(vals.length / 7));
    return total / weeks;
  }, [historyByDay]);

  const dayAvg = useMemo(() => {
    const vals = Object.values(historyByDay || {});
    if (!vals.length) return 0;
    const total = vals.reduce((a, b) => a + (b || 0), 0);
    return total / vals.length;
  }, [historyByDay]);

  const statsAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    statsAnim.setValue(0);
    Animated.timing(statsAnim, { toValue: 1, duration: 300, useNativeDriver: true }).start();
  }, [allTimeTotal, weekAvg, dayAvg, statsAnim]);

  const animNumber = (to: number) => {
    return statsAnim.interpolate({ inputRange: [0, 1], outputRange: [0, to] });
  };

  const toggleCompletedOpen = () => {
    animateList();
    setCompletedOpen((v) => !v);
  };

  const skeletonPulse = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(skeletonPulse, { toValue: 1, duration: 900, useNativeDriver: true }),
        Animated.timing(skeletonPulse, { toValue: 0, duration: 900, useNativeDriver: true }),
      ])
    ).start();
  }, [skeletonPulse]);

  const listEntrance = useRef<Animated.Value[]>([]);
  const didRunInitialEntrance = useRef(false);
  const prevGoalCount = useRef(activeGoals.length);

  // Initialize animation values for goals
  if (listEntrance.current.length !== activeGoals.length) {
    const newValues = Array.from(
      { length: activeGoals.length },
      (_, i) => listEntrance.current[i] || new Animated.Value(1)
    );
    listEntrance.current = newValues;
  }

  // Animate new goals when added
  useEffect(() => {
    if (activeGoals.length > prevGoalCount.current) {
      // New goal was added, animate it in
      const newIndex = 0; // New goal is at the top (sorted by createdAt)
      if (listEntrance.current[newIndex]) {
        listEntrance.current[newIndex].setValue(0);
        Animated.timing(listEntrance.current[newIndex], {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }).start();
      }
    }
    prevGoalCount.current = activeGoals.length;
  }, [activeGoals.length]);

  const renderCalendarDots = useMemo(() => {
    // Create a map of dates with completed goals
    const completedDates = new Map<string, number>();
    
    goals.forEach(goal => {
      if (goal.completedAtByPeriod) {
        Object.keys(goal.completedAtByPeriod).forEach(key => {
          if (key.startsWith('D:')) {
            const dateStr = key.replace('D:', '');
            completedDates.set(dateStr, (completedDates.get(dateStr) || 0) + 1);
          }
        });
      }
    });

    // Generate last 7 days
    const days: { date: Date; key: string; count: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      days.push({ date: d, key, count: completedDates.get(key) || 0 });
    }

    return (
      <View style={styles.calendarWrap}>
        <Text style={styles.calendarTitle}>Last 7 Days</Text>
        <View style={styles.calendarRow}>
          {days.map((day, idx) => (
            <View key={day.key} style={styles.calendarDay}>
              <Text style={styles.calendarDayLabel}>
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][day.date.getDay()]}
              </Text>
              <View style={[styles.calendarDot, day.count > 0 && styles.calendarDotActive]}>
                {day.count > 1 && (
                  <View style={styles.calendarDotBadge}>
                    <Text style={styles.calendarDotBadgeText}>{Math.min(day.count, 9)}</Text>
                  </View>
                )}
              </View>
              <Text style={styles.calendarDate}>{day.date.getDate()}</Text>
            </View>
          ))}
        </View>
      </View>
    );
  }, [goals]);

  const renderCompletedList = useMemo(() => {
    // Build list of completed goals with timestamps
    const completedItems: { goal: Goal; completedAt: number; periodKey: string }[] = [];
    
    goals.forEach(goal => {
      if (goal.completedAtByPeriod) {
        Object.entries(goal.completedAtByPeriod).forEach(([periodKey, timestamp]) => {
          if (typeof timestamp === 'number') {
            completedItems.push({ goal, completedAt: timestamp, periodKey });
          }
        });
      }
    });

    // Sort by completion time (most recent first)
    completedItems.sort((a, b) => b.completedAt - a.completedAt);

    const formatTime = (ts: number) => {
      const d = new Date(ts);
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const formatDate = (ts: number) => {
      const d = new Date(ts);
      const today = new Date();
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      
      if (d.toDateString() === today.toDateString()) return 'Today';
      if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';
      return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
    };

    if (completedItems.length === 0) {
      return (
        <View style={styles.completedListEmpty}>
          <Text style={styles.completedListEmptyText}>No completed goals yet</Text>
        </View>
      );
    }

    return (
      <View style={styles.completedList}>
        <Text style={styles.completedListTitle}>Recent Completions</Text>
        {completedItems.slice(0, 10).map((item, idx) => (
          <View key={`${item.goal.id}-${item.periodKey}-${idx}`} style={styles.completedItem}>
            <View style={styles.completedItemDot} />
            <View style={styles.completedItemBody}>
              <Text style={styles.completedItemTitle} numberOfLines={1}>{item.goal.title}</Text>
              <Text style={styles.completedItemMeta}>
                {formatDate(item.completedAt)} • {formatTime(item.completedAt)}
              </Text>
            </View>
            <View style={styles.completedItemPill}>
              <Text style={styles.completedItemPillText}>
                {item.periodKey.startsWith('W:') ? 'Weekly' : 'Daily'}
              </Text>
            </View>
          </View>
        ))}
      </View>
    );
  }, [goals]);

  const quickBg: Record<string, string> = {
    water: '#CFFAFE',
    read: '#E9D5FF',
    walk: '#BBF7D0',
    sleep: '#DBEAFE',
    kindness: '#FBCFE8',
    noscreens: '#FDE68A',
  };

  const quickTint: Record<string, string> = {
    water: 'rgba(2,132,199,0.92)',
    read: 'rgba(124,58,237,0.92)',
    walk: 'rgba(22,163,74,0.92)',
    sleep: 'rgba(79,70,229,0.92)',
    kindness: 'rgba(219,39,119,0.92)',
    noscreens: 'rgba(180,83,9,0.92)',
  };

  const toastText =
    lastAction?.type === 'completed'
      ? 'Goal completed 🎉'
      : lastAction?.type === 'reopened'
        ? 'Goal reopened'
        : lastAction?.type === 'added'
          ? 'Goal added'
          : '';

  const onUndo = useCallback(() => {
    if (!lastAction?.goalId) return;
    dispatch(toggleGoalComplete({ id: lastAction.goalId }));
    dispatch(clearLastAction());
  }, [dispatch, lastAction?.goalId]);

  return (
    <View style={styles.container}>
      <View pointerEvents="none" style={styles.bgBubbles}>
        <View style={styles.bgBubbleA} />
        <View style={styles.bgBubbleB} />
        <View style={styles.bgBubbleC} />
        <View style={styles.bgBubbleD} />
      </View>
      <Animated.View
        pointerEvents={lastAction?.type === 'completed' ? 'auto' : 'none'}
        style={[
          styles.toastWrap,
          {
            opacity: toastAnim,
            transform: [
              {
                translateY: toastAnim.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }),
              },
            ],
            bottom: Math.max(14, insets.bottom + 14),
          },
        ]}
      >
        {toastText ? (
          <View style={styles.toastCard}>
            <View style={styles.toastIcon}>
              <Ionicons
                name={
                  lastAction?.type === 'completed'
                    ? 'checkmark'
                    : lastAction?.type === 'reopened'
                      ? 'refresh'
                      : 'add'
                }
                size={14}
                color={'#FFFFFF'}
              />
            </View>
            <Text style={styles.toastText}>{toastText}</Text>
            {lastAction?.type === 'completed' ? (
              <TouchableOpacity activeOpacity={0.9} onPress={onUndo} style={styles.toastUndoBtn}>
                <Text style={styles.toastUndoText}>Undo</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        ) : null}
      </Animated.View>

      <ScrollView
        ref={(r) => {
          scrollRef.current = r;
        }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: Math.max(28, insets.bottom + 28) }]}
        scrollEventThrottle={16}
        onScroll={(e) => {
          const y = e.nativeEvent.contentOffset?.y ?? 0;
          onScrollY?.(y);
        }}
      >
        <View style={styles.headerRow}>
          <View style={styles.headerTextWrap}>
            <Text style={styles.headerTitle}>Goals</Text>
            <Text style={styles.headerSubtitle}>A calm dashboard for daily momentum.</Text>
          </View>
          <TouchableOpacity activeOpacity={0.9} onPress={openCreateGoal} style={styles.newGoalButton}>
            <Ionicons name="add" size={18} color={'#FFFFFF'} style={{ marginRight: 6 }} />
            <Text style={styles.newGoalButtonText}>New Goal</Text>
          </TouchableOpacity>
        </View>

        <View
          style={styles.sectionWrap}
          onLayout={(e) => {
            setTodaysGoalsY(e.nativeEvent.layout.y);
          }}
        >
          <Text style={styles.sectionTitle}>Today's Goals</Text>

          {error ? (
            <View style={styles.errorCard}>
              <Ionicons name="alert-circle" size={18} color={'rgba(239,68,68,0.92)'} style={{ marginRight: 10 }} />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          {status === 'loading' ? (
            <View style={styles.listCard}>
              {[0, 1, 2].map((k) => (
                <Animated.View
                  key={k}
                  style={[
                    styles.skeletonRow,
                    {
                      opacity: skeletonPulse.interpolate({ inputRange: [0, 1], outputRange: [0.55, 1] }),
                    },
                  ]}
                />
              ))}
            </View>
          ) : activeGoals.length === 0 ? (
            <View style={styles.emptyCard}>
              <View style={styles.emptyIcon}>
                <Ionicons name="flash-outline" size={20} color={'rgba(37,99,235,0.92)'} />
              </View>
              <Text style={styles.emptyTitle}>No active goals</Text>
              <Text style={styles.emptySub}>Add one to get started!</Text>
            </View>
          ) : (
            <Animated.View style={styles.listCard}>
              {activeGoals.map((goal: Goal, i: number) => (
                <GoalRow
                  key={goal.id}
                  goal={goal}
                  done={false}
                  onToggle={() => onToggleComplete(goal.id)}
                  onEdit={() => onEditGoal(goal)}
                  onDelete={() => onDeleteGoal(goal)}
                  entranceAnim={listEntrance.current[Math.min(i, listEntrance.current.length - 1)]}
                  typeChipBg={typeChipBg}
                  typeChipText={typeChipText}
                />
              ))}
            </Animated.View>
          )}
        </View>

        <View style={styles.sectionWrap}>
          <Text style={styles.sectionTitle}>Quick Adds</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.quickRow}
            bounces={false}
          >
            {quickAdds.map((item) => (
              <QuickAddCard
                key={item.key}
                item={item}
                bg={quickBg[item.key] || 'rgba(255,255,255,0.96)'}
                tint={quickTint[item.key] || 'rgba(15,23,42,0.74)'}
                onPress={() => openQuickAddPopup(item)}
              />
            ))}
          </ScrollView>
        </View>

        {/* Quick Add Popup - Centered Modal */}
        <Modal visible={quickAddPopupOpen} transparent animationType="fade" onRequestClose={closeQuickAddPopup}>
          <View style={styles.popupOverlay}>
            <Animated.View style={[styles.popupCard, { opacity: backdropAnim, transform: [{ scale: popupAnim }] }]}>
              {/* Header */}
              <View style={styles.popupHeader}>
                <Text style={styles.popupTitle}>Add Goal</Text>
                <TouchableOpacity onPress={closeQuickAddPopup} style={styles.popupCloseBtn}>
                  <Ionicons name="close" size={20} color={'rgba(15,23,42,0.60)'} />
                </TouchableOpacity>
              </View>

              {/* Goal Preview */}
              <View style={styles.popupPreviewRow}>
                <View style={[styles.popupIconWrap, { backgroundColor: quickAddItem ? quickBg[quickAddItem.key] || '#DBEAFE' : '#DBEAFE' }]}>
                  <Ionicons 
                    name={quickAddItem?.icon as any || 'star'} 
                    size={20} 
                    color={quickAddItem ? quickTint[quickAddItem.key] || '#2563EB' : '#2563EB'} 
                  />
                </View>
                <Text style={styles.popupGoalTitle}>{quickAddItem?.title || ''}</Text>
              </View>

              {/* Type Selection */}
              <View style={styles.popupTypeWrap}>
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={() => setQuickAddFreq('Daily')}
                  style={[styles.popupTypePill, quickAddFreq === 'Daily' && styles.popupTypePillActive]}
                >
                  <Text style={[styles.popupTypePillText, quickAddFreq === 'Daily' && styles.popupTypePillTextActive]}>Daily</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={() => setQuickAddFreq('Weekly')}
                  style={[styles.popupTypePill, quickAddFreq === 'Weekly' && styles.popupTypePillActive]}
                >
                  <Text style={[styles.popupTypePillText, quickAddFreq === 'Weekly' && styles.popupTypePillTextActive]}>Weekly</Text>
                </TouchableOpacity>
              </View>

              {/* Add Button */}
              <TouchableOpacity activeOpacity={0.9} onPress={confirmQuickAdd} style={styles.popupAddBtn}>
                <Text style={styles.popupAddBtnText}>Add Goal</Text>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </Modal>

        {/* Completed Goals - Moved down below Quick Adds */}
        <View style={[styles.completedWrap, { marginTop: 4 }]}>
          <TouchableOpacity activeOpacity={0.9} onPress={toggleCompletedOpen} style={styles.completedHeader}>
            <Text style={styles.completedTitle}>Completed Goals</Text>
            <View style={styles.completedRight}>
              <View style={styles.completedCountPill}>
                <Text style={styles.completedCountText}>{completedGoals.length}</Text>
              </View>
              <Ionicons name={completedOpen ? 'chevron-up' : 'chevron-down'} size={18} color={'rgba(15,23,42,0.55)'} />
            </View>
          </TouchableOpacity>

          {completedOpen ? (
            completedGoals.length === 0 ? (
              <View style={styles.completedEmptyCard}>
                <Text style={styles.completedEmptyText}>Nothing completed yet.</Text>
              </View>
            ) : (
              <View style={styles.completedListCard}>
                {completedGoals.map((goal: Goal) => {
                  const freq = (goal as any).frequency || 'Daily';
                  const periodKey = freq === 'Daily' ? dailyPeriodKey : weeklyPeriodKey;
                  const completedAt = goal.completedAtByPeriod?.[periodKey];
                  const completedDateStr = completedAt 
                    ? new Date(completedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
                    : undefined;
                  
                  return (
                    <GoalRow
                      key={goal.id}
                      goal={goal}
                      done
                      onToggle={() => onToggleComplete(goal.id)}
                      onEdit={() => onEditGoal(goal)}
                      onDelete={() => onDeleteGoal(goal)}
                      typeChipBg={typeChipBg}
                      typeChipText={typeChipText}
                      completedDate={completedDateStr}
                    />
                  );
                })}
              </View>
            )
          ) : null}
        </View>

        {/* Bottom spacing for tab bar */}
        <View style={{ height: 80 }} />

        <GoalFormModal
          visible={editOpen}
          title={'Edit goal'}
          primaryLabel={'Save'}
          nameValue={editTitle}
          onChangeName={setEditTitle}
          showFrequency
          frequency={editFreq}
          onChangeFrequency={setEditFreq}
          onClose={() => setEditOpen(false)}
          onSave={onSaveEditGoal}
        />

        <GoalFormModal
          visible={createOpen}
          title={'New goal'}
          primaryLabel={'Add Goal'}
          nameValue={createName}
          onChangeName={setCreateName}
          showFrequency
          frequency={createFreq}
          onChangeFrequency={setCreateFreq}
          onClose={() => setCreateOpen(false)}
          onSave={onSaveCreateGoal}
        />
      </ScrollView>
    </View>
  );
};

const GoalRow = ({
  goal,
  done,
  onToggle,
  onEdit,
  onDelete,
  entranceAnim,
  typeChipBg,
  typeChipText,
  completedDate,
}: {
  goal: Goal;
  done: boolean;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
  entranceAnim?: Animated.Value;
  typeChipBg: Record<string, string>;
  typeChipText: Record<string, string>;
  completedDate?: string;
}) => {
  const dispatch = useDispatch();
  const press = useRef(new Animated.Value(1)).current;
  const freq = (goal as any).frequency || 'Daily';
  
  const translateY = entranceAnim ? entranceAnim.interpolate({ inputRange: [0, 1], outputRange: [5, 0] }) : 0;
  const opacity = entranceAnim !== undefined ? entranceAnim : 1;

  const openRowMenu = () => {
    Alert.alert(goal.title || 'Goal', 'Choose an action', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Edit', onPress: onEdit },
      { text: 'Delete', style: 'destructive', onPress: onDelete },
      { text: 'Set Daily', onPress: () => dispatch(setGoalFrequency({ id: goal.id, frequency: 'Daily' })) },
      { text: 'Set Weekly', onPress: () => dispatch(setGoalFrequency({ id: goal.id, frequency: 'Weekly' })) },
    ]);
  };

  return (
    <Animated.View
      style={{
        opacity,
        transform: [{ translateY }],
      }}
    >
      <View style={[styles.goalCard, done && styles.goalCardDone]}>
        <View style={styles.goalBody}>
          <Text style={[styles.goalTitle, done && styles.goalTitleDone]} numberOfLines={1}>
            {goal.title}
          </Text>
          <View style={styles.goalMetaRow}>
            <View style={[styles.typeChip, { backgroundColor: typeChipBg[freq] || typeChipBg.Daily }]}>
              <Text style={[styles.typeChipText, { color: typeChipText[freq] || typeChipText.Daily }]}>
                {String(freq)}
              </Text>
            </View>
            {done && completedDate ? (
              <Text style={styles.completedDateText}>{completedDate}</Text>
            ) : null}
          </View>
        </View>

        {done ? (
          <TouchableOpacity activeOpacity={0.9} onPress={onToggle} style={styles.undoBtn}>
            <Ionicons name="arrow-undo-outline" size={18} color={'rgba(37,99,235,0.78)'} />
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={onToggle}
              onPressIn={() => Animated.timing(press, { toValue: 0.95, duration: 100, useNativeDriver: true }).start()}
              onPressOut={() => Animated.timing(press, { toValue: 1, duration: 100, useNativeDriver: true }).start()}
              style={[styles.checkBtn, { transform: [{ scale: press }] }]}
            >
              <Ionicons name="checkmark" size={20} color={'rgba(37,99,235,0.62)'} />
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.9} onPress={openRowMenu} style={styles.moreBtn}>
              <Ionicons name="ellipsis-vertical" size={18} color={'rgba(15,23,42,0.55)'} />
            </TouchableOpacity>
          </>
        )}
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FC',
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
    top: 80,
  },
  bgBubbleB: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(2,132,199,0.03)',
    right: -110,
    top: 160,
  },
  bgBubbleC: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(22,163,74,0.03)',
    left: -130,
    bottom: 140,
  },
  bgBubbleD: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(219,39,119,0.03)',
    right: -110,
    bottom: 80,
  },
  scrollContent: {
    paddingTop: 12,
    paddingBottom: 28,
  },
  toastWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
  toastCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    shadowColor: 'rgba(16, 24, 40, 0.14)',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 3,
  },
  toastIcon: {
    width: 26,
    height: 26,
    borderRadius: 10,
    backgroundColor: 'rgba(37,99,235,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  toastText: {
    fontSize: 13,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.86)',
  },
  toastUndoBtn: {
    marginLeft: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(37,99,235,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(37,99,235,0.18)',
  },
  toastUndoText: {
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(37,99,235,0.92)',
  },
  headerRow: {
    marginHorizontal: 16,
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTextWrap: {
    flex: 1,
    paddingRight: 12,
  },
  header: {
    padding: 24,
    paddingTop: 20,
    paddingBottom: 32,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.68)',
  },
  newGoalButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#2563EB',
  },
  newGoalButtonText: {
    fontSize: 12,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  quickAddsHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  quickFreqPill: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quickFreqBtn: {
    minHeight: 36,
    minWidth: 76,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.72)',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  quickFreqBtnActive: {
    backgroundColor: 'rgba(37,99,235,0.10)',
    borderColor: 'rgba(37,99,235,0.18)',
  },
  quickFreqGap: {
    width: 12,
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: 12,
    marginBottom: 4,
    gap: 12,
  },
  filterBtn: {
    flex: 1,
    height: 40,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: 'rgba(15,23,42,0.20)',
  },
  filterBtnActive: {
    backgroundColor: '#DBEAFE',
    borderColor: '#2563EB',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(15,23,42,0.68)',
  },
  filterTextActive: {
    color: '#2563EB',
  },
  quickFreqText: {
    fontSize: 12,
    fontWeight: '800',
  },
  quickFreqTextActive: {
    color: 'rgba(37,99,235,0.92)',
  },
  quickFreqTextInactive: {
    color: 'rgba(15,23,42,0.62)',
  },
  sectionWrapNoTitle: {
    paddingHorizontal: 16,
    marginTop: 12,
  },
  sectionWrap: {
    paddingHorizontal: 16,
    marginTop: 12,
  },
  progressCard: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    shadowColor: 'rgba(16, 24, 40, 0.10)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 18,
    elevation: 2,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  progressTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#0F172A',
  },
  progressMeta: {
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.55)',
  },
  progressTrack: {
    height: 10,
    backgroundColor: 'rgba(15,23,42,0.06)',
    borderRadius: 999,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 12,
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#2563EB',
  },
  progressEncourage: {
    marginTop: 10,
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.62)',
  },
  quickRow: {
    flexDirection: 'row',
    paddingRight: 4,
  },
  quickPill: {
    width: 132,
    minHeight: 92,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 20,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 14,
    elevation: 2,
    marginBottom: 12,
    marginRight: 12,
    overflow: 'hidden',
  },
  quickBubbles: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  quickBubbleA: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(255,255,255,0.03)',
    right: -30,
    top: -34,
  },
  quickBubbleB: {
    position: 'absolute',
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.03)',
    left: -22,
    bottom: -26,
  },
  quickTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  quickIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 16,
    backgroundColor: 'rgba(99,102,241,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickIcon: {
    fontSize: 18,
  },
  quickTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: '#0F172A',
  },
  quickHelper: {
    marginTop: 2,
    fontSize: 11,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.62)',
  },
  quickAddBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.78)',
    borderWidth: 1,
  },
  quickAddBadgeOn: {
    backgroundColor: 'rgba(240,253,244,0.78)',
  },
  quickAddBadgeText: {
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(37,99,235,0.92)',
  },
  quickAddBadgeTextOn: {
    color: 'rgba(22,163,74,0.92)',
  },
  listCard: {
    backgroundColor: 'rgba(255,255,255,0.0)',
    borderRadius: 16,
    borderWidth: 0,
    borderColor: 'rgba(15,23,42,0.0)',
    overflow: 'visible',
    paddingHorizontal: 2,
  },
  goalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderWidth: 1,
    borderColor: 'rgba(37,99,235,0.20)',
    marginBottom: 12,
  },
  goalCardDone: {
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderColor: 'rgba(34,197,94,0.18)',
  },
  goalBody: {
    flex: 1,
    paddingRight: 12,
  },
  goalTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#0F172A',
  },
  goalTitleDone: {
    color: 'rgba(15,23,42,0.45)',
    textDecorationLine: 'line-through',
  },
  goalSub: {
    marginTop: 2,
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.55)',
  },
  goalSubDone: {
    color: 'rgba(15,23,42,0.42)',
  },
  goalFreqLabel: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.6,
    color: 'rgba(37,99,235,0.55)',
  },
  goalFreqLabelDone: {
    color: 'rgba(34,197,94,0.55)',
  },
  typeChip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    minHeight: 24,
  },
  typeChipText: {
    fontSize: 11,
    fontWeight: '600',
  },
  goalMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
  },
  completedDateText: {
    fontSize: 11,
    fontWeight: '500',
    color: 'rgba(15,23,42,0.45)',
  },
  checkBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(37,99,235,0.25)',
    backgroundColor: 'rgba(255,255,255,0.96)',
  },
  checkBtnDone: {
    backgroundColor: 'rgba(34,197,94,0.92)',
    borderColor: 'rgba(34,197,94,0.92)',
  },
  moreBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
    backgroundColor: 'rgba(15,23,42,0.03)',
  },
  undoBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
    borderWidth: 1,
    borderColor: 'rgba(37,99,235,0.18)',
    backgroundColor: 'rgba(37,99,235,0.06)',
  },

  editOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'center',
    padding: 16,
  },
  editCard: {
    backgroundColor: 'rgba(255,255,255,0.98)',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
  },
  editHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  editTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#0F172A',
  },
  editCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 12,
    backgroundColor: 'rgba(15,23,42,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editInput: {
    borderWidth: 2,
    borderColor: 'rgba(37,99,235,0.22)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
    backgroundColor: 'rgba(255,255,255,0.98)',
  },
  editSaveBtn: {
    marginTop: 12,
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: 'rgba(37,99,235,0.92)',
  },
  editSaveText: {
    fontSize: 13,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'center',
    padding: 16,
  },
  modalCenter: {
    flex: 1,
    justifyContent: 'center',
  },
  keyboardView: {
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
  },
  createCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
    shadowColor: 'rgba(0,0,0,0.15)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 24,
    elevation: 8,
  },
  createHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  createTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
  },
  createCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(15,23,42,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: 'rgba(15,23,42,0.72)',
    marginBottom: 8,
  },
  createInput: {
    borderWidth: 1.5,
    borderColor: 'rgba(37,99,235,0.25)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    fontWeight: '500',
    color: '#0F172A',
    backgroundColor: '#FFFFFF',
  },
  createInputMultiline: {
    minHeight: 60,
    textAlignVertical: 'top',
  },
  // Dropdown styles
  dropdownContainer: {
    position: 'relative',
    zIndex: 100,
  },
  dropdownMenuWrap: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 999,
  },
  dropdownBackdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  dropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1.5,
    borderColor: 'rgba(37,99,235,0.25)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  dropdownButtonText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#0F172A',
  },
  dropdownMenu: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    marginTop: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
    shadowColor: 'rgba(0,0,0,0.15)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 6,
    zIndex: 101,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(15,23,42,0.04)',
  },
  dropdownItemActive: {
    backgroundColor: '#DBEAFE',
  },
  dropdownItemText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#0F172A',
  },
  dropdownItemTextActive: {
    color: '#2563EB',
    fontWeight: '600',
  },
  createSaveBtn: {
    marginTop: 8,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: '#2563EB',
    shadowColor: 'rgba(37,99,235,0.35)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
  },
  createSaveText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  emptyCard: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    padding: 18,
    alignItems: 'center',
  },
  emptyIcon: {
    width: 48,
    height: 48,
    borderRadius: 18,
    backgroundColor: 'rgba(37,99,235,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(37,99,235,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 4,
  },
  emptySub: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.62)',
  },
  errorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(254,242,242,0.92)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(239,68,68,0.20)',
    padding: 14,
    marginBottom: 12,
  },
  errorText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(239,68,68,0.92)',
  },
  skeletonRow: {
    height: 50,
    marginHorizontal: 14,
    marginVertical: 8,
    borderRadius: 14,
    backgroundColor: 'rgba(99,102,241,0.10)',
  },
  completedWrap: {
    paddingHorizontal: 16,
    marginTop: 2,
    marginBottom: 2,
  },
  completedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 4,
  },
  completedTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
  },
  completedRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  completedCountPill: {
    minWidth: 28,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  completedCountText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563EB',
  },
  completedListCard: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    shadowColor: 'rgba(0,0,0,0.04)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 1,
  },
  completedEmptyCard: {
    backgroundColor: 'rgba(248,250,252,0.95)',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
  },
  completedEmptyText: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(15,23,42,0.50)',
  },

  insightsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  insightCard: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  insightLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.58)',
  },
  insightValue: {
    marginTop: 6,
    fontSize: 20,
    fontWeight: '900',
    color: '#0F172A',
  },
  insightSub: {
    marginTop: 2,
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.52)',
  },
  historyCard: {
    marginTop: 12,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  historyEmpty: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.58)',
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  historyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 12,
  },
  historyDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(37,99,235,0.92)',
    marginRight: 10,
  },
  historyDate: {
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.74)',
  },
  historyRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ringWrap: {
    width: 56,
    height: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(15,23,42,0.06)',
    overflow: 'hidden',
    marginRight: 10,
  },
  ringFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: 'rgba(37,99,235,0.70)',
  },
  historyCount: {
    minWidth: 18,
    textAlign: 'right',
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.78)',
  },

  calendarWrap: {
    marginHorizontal: 16,
    marginTop: 14,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  calendarTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 12,
  },
  calendarRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  calendarDay: {
    alignItems: 'center',
    width: 40,
  },
  calendarDayLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.55)',
    marginBottom: 8,
  },
  calendarDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'rgba(15,23,42,0.08)',
    marginBottom: 8,
  },
  calendarDotActive: {
    backgroundColor: '#2563EB',
  },
  calendarDotBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#22C55E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  calendarDotBadgeText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  calendarDate: {
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.72)',
  },

  completedList: {
    marginHorizontal: 16,
    marginTop: 14,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  completedListTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 12,
  },
  completedListEmpty: {
    marginHorizontal: 16,
    marginTop: 14,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
    alignItems: 'center',
  },
  completedListEmptyText: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.58)',
  },
  completedItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(15,23,42,0.04)',
  },
  completedItemDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#22C55E',
    marginRight: 12,
  },
  completedItemBody: {
    flex: 1,
    paddingRight: 10,
  },
  completedItemTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 2,
  },
  completedItemMeta: {
    fontSize: 11,
    fontWeight: '600',
    color: 'rgba(15,23,42,0.52)',
  },
  completedItemPill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(37,99,235,0.10)',
  },
  completedItemPillText: {
    fontSize: 11,
    fontWeight: '800',
    color: 'rgba(37,99,235,0.92)',
  },
  // Popup Styles - Centered Modal
  popupOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  popupCard: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: 'rgba(0,0,0,0.15)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 24,
    elevation: 8,
  },
  popupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  popupTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#0F172A',
  },
  popupCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(15,23,42,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  popupPreviewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(248,250,252,0.8)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
  },
  popupIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  popupGoalTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
    flex: 1,
  },
  popupTypeWrap: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  popupTypePill: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F1F5F9',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  popupTypePillActive: {
    backgroundColor: '#DBEAFE',
    borderColor: '#2563EB',
  },
  popupTypePillText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(15,23,42,0.60)',
  },
  popupTypePillTextActive: {
    color: '#2563EB',
  },
  popupAddBtn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  popupAddBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default GoalsScreen;