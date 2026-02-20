import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Animated,
  Vibration,
  Modal,
  Dimensions,
  FlatList,
  Pressable,
  ActivityIndicator,
  KeyboardAvoidingView,
  PanResponder,
  Easing,
  Platform,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store/Store';
import { addEntry } from '../../store/slices/journalSlice';
import { Colors } from '../../theme/colors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

const JOURNAL_TIPS = [
  "Try describing your feelings as if they were weather.",
  "There's no right or wrong way to write. Just be you!",
  "Stuck? Try writing about the best part of your day.",
  "It's okay to write just one sentence.",
  "Your journal is a safe space. Be honest with yourself.",
];

const JOURNAL_PROMPTS = [
  'What made you smile today?',
  'If you could have any superpower right now, what would it be and why?',
  'What was the hardest part of your day?',
  'Who is someone you are grateful for today?',
  'Describe your mood using a color and explain why.',
  'What is one thing you learned about yourself recently?',
  'What are you looking forward to tomorrow?',
  'If you could talk to your future self, what would you say?',
  'What is a challenge you overcame recently?',
  'Write about a place where you feel safe and happy.',
  'What is one small win you had today, even if nobody noticed?',
  'What drained your energy today? What helped you recharge?',
  'What gave you energy today?',
  'What emotion showed up the most today? What might it be trying to tell you?',
  'What is something you are proud of from this week?',
  'What is one kind thing you did for yourself today?',
  'What is one kind thing you can do for yourself tomorrow?',
  'What is one thing you can let go of right now?',
  'What is a thought you keep replaying? What is a more helpful version of it?',
  'What would you tell a friend who felt the way you feel right now?',
  'What is something you need more of lately?',
  'What is something you need less of lately?',
  'What is a boundary you want to practice?',
  'Where did you say “yes” when you wanted to say “no”?',
  'Where did you honor your needs today?',
  'What is one thing you can control today? What is one thing you can’t?',
  'What’s a worry you have? What evidence supports it, and what evidence challenges it?',
  'If your mind is busy, what is one tiny task you can do in 5 minutes?',
  'What is a moment you wish you could redo today? What would you do differently next time?',
  'What is something you handled better than before?',
  'What are three things you can see, two you can feel, and one you can hear right now?',
  'What does “rest” look like for you (not just sleep)?',
  'What part of your day felt most peaceful?',
  'What part of your day felt most tense? Where did you feel it in your body?',
  'What is one habit that supports you? How can you make it easier tomorrow?',
  'What is one habit that makes things harder? What is a kinder alternative?',
  'What do you want to remember about today?',
  'What is one thing you’re avoiding? What would a first small step be?',
  'What is one thing you want to learn or practice this month?',
  'What is one goal that matters to you right now? Why does it matter?',
  'What is one tiny step toward your goal you can take tomorrow?',
  'What is something that inspired you recently?',
  'What is one belief about yourself you want to strengthen?',
  'What is one belief you’re ready to release?',
  'What is one relationship you want to nurture? What’s a simple next action?',
  'Who made your day a little better? How can you thank them (even silently)?',
  'What conversation do you wish you could have? What would you want to say?',
  'What is something you appreciate about your home or your space?',
  'What is one thing your body did for you today that you’re thankful for?',
  'What do you need to forgive yourself for?',
  'What does self-respect look like in your choices today?',
  'If today had a title, what would it be?',
  'If you could remove one stressor for the next 24 hours, what would it be?',
  'What is one simple pleasure you enjoyed today?',
  'What is something you’re curious about right now?',
  'What is one risk you took (big or small)? What did you learn?',
  'What is one thing you did today that aligns with the person you want to be?',
  'What is a compliment you can give yourself that feels true?',
  'What is one thing you can do tonight to support a better tomorrow morning?',
  'Write a short note to yourself as if you were your own coach.',
  'What is one thing you want to celebrate from the past 7 days?',
  'What is a challenge you’re facing? List three possible ways forward.',
  'What would make tomorrow 10% better?',
  'What do you want more consistency with? What is the smallest version of it?',
  'What are you grateful for in your health today?',
  'What is one thing you can do to feel more connected?',
  'What is one thing you can do to feel more calm?',
  'What does “enough” mean for you today?',
];

const PASTEL_COLORS = ['#EDE9FE', '#DBEAFE', '#DCFCE7', '#FFEDD5', '#FEF9C3', '#FCE7F3'];

const TIP_ICONS = ['🫧', '🌿', '☁️', '🌙', '🌸', '🧸'];

const HERO_TIP_AUTO_MS = 4500;

const JournalScreen = ({ onScrollY }: { onScrollY?: (y: number) => void }) => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const { entries, prompts } = useSelector((state: RootState) => state.journal);
  const currentMood = useSelector((state: RootState) => state.mood.currentMood);
  const [currentPrompt, setCurrentPrompt] = useState('');
  const [journalText, setJournalText] = useState('');
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'success'>('idle');
  const [snackbarText, setSnackbarText] = useState<string | null>(null);
  const [tipsVisible, setTipsVisible] = useState(true);
  const [hasTriedPrompt, setHasTriedPrompt] = useState(false);
  const [expandedEntryId, setExpandedEntryId] = useState<string | null>(null);
  const [lastSavedId, setLastSavedId] = useState<string | null>(null);

  const screenAnim = useRef(new Animated.Value(0)).current;
  const snackbarAnim = useRef(new Animated.Value(0)).current;
  const promptAnim = useRef(new Animated.Value(0)).current;
  const scrollYAnim = useRef(new Animated.Value(0)).current;

  const promptPressAnim = useRef(new Animated.Value(0)).current;
  const inputFocusAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(0)).current;
  const entryModalAnim = useRef(new Animated.Value(0)).current;

  const newEntryAnim = useRef(new Animated.Value(0)).current;

  const topTipScrollX = useRef(new Animated.Value(0)).current;
  const tipsCarouselRef = useRef<FlatList>(null);
  const tipsScrollIndex = useRef(0);

  const promptPool = useMemo(() => {
    const base = JOURNAL_PROMPTS.slice();
    if (prompts?.length) {
      prompts.forEach(p => {
        if (!base.includes(p)) base.unshift(p);
      });
    }
    return base;
  }, [prompts]);

  const promptRef = useRef('');
  const recentPromptsRef = useRef<string[]>([]);
  const promptBagRef = useRef<string[]>([]);

  const journalStatus = (useSelector((state: RootState) => (state.journal as any)?.status) as
    | 'idle'
    | 'loading'
    | 'failed'
    | undefined) ?? 'idle';
  const journalError = useSelector((state: RootState) => (state.journal as any)?.error) as string | undefined;

  useEffect(() => {
    if (!currentPrompt) {
      const first = promptPool[Math.floor(Math.random() * promptPool.length)] || 'Write freely.';
      setCurrentPrompt(first);
    }
  }, [currentPrompt, promptPool]);

  useEffect(() => {
    promptRef.current = currentPrompt;
  }, [currentPrompt]);

  useEffect(() => {
    Animated.timing(screenAnim, { toValue: 1, duration: 360, useNativeDriver: true }).start();
  }, [screenAnim]);

  useEffect(() => {
    promptPressAnim.setValue(0);
  }, [promptPressAnim]);

  useEffect(() => {
    promptAnim.setValue(0);
    Animated.timing(promptAnim, {
      toValue: 1,
      duration: 260,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [currentPrompt, promptAnim]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (tipsCarouselRef.current && JOURNAL_TIPS.length > 1) {
        tipsScrollIndex.current = (tipsScrollIndex.current + 1) % JOURNAL_TIPS.length;
        tipsCarouselRef.current.scrollToIndex({
          index: tipsScrollIndex.current,
          animated: true,
        });
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    pulseAnim.setValue(0);
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1, duration: 1200, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 0, duration: 1200, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulseAnim]);

  const generateRandomPrompt = () => {
    const pool = (promptPool.length ? promptPool : ['Write freely.']).filter(Boolean);
    const current = promptRef.current;

    const shuffle = (arr: string[]) => {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
      }
      return a;
    };

    if (!promptBagRef.current.length) {
      const recent = recentPromptsRef.current;
      const excludeSet = new Set([current, ...recent].filter(Boolean));
      const preferred = pool.filter((p) => !excludeSet.has(p));
      const bagSeed = preferred.length ? preferred : pool;
      promptBagRef.current = shuffle(bagSeed);
    }

    let next = promptBagRef.current.shift() || 'Write freely.';
    if (pool.length > 1 && next === current) {
      if (!promptBagRef.current.length) {
        promptBagRef.current = shuffle(pool);
      }
      const alt = promptBagRef.current.find((p) => p !== current);
      if (alt) {
        promptBagRef.current = promptBagRef.current.filter((p) => p !== alt);
        next = alt;
      }
    }

    setCurrentPrompt(next);
    setHasTriedPrompt(true);

    const recent = recentPromptsRef.current;
    const nextRecent = [next, ...recent].filter(Boolean);
    recentPromptsRef.current = nextRecent.slice(0, 5);
  };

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

  const showSnackbar = (text: string) => {
    setSnackbarText(text);
    snackbarAnim.setValue(0);
    Animated.timing(snackbarAnim, { toValue: 1, duration: 220, useNativeDriver: true }).start();
    setTimeout(() => {
      Animated.timing(snackbarAnim, { toValue: 0, duration: 200, useNativeDriver: true }).start(() => setSnackbarText(null));
    }, 1400);
  };


  const handleSaveEntry = () => {
    if (!journalText.trim()) return;
    if (saveState === 'saving') return;

    setSaveState('saving');
    Vibration.vibrate(8);

    const id = Date.now().toString();
    setLastSavedId(id);
    newEntryAnim.setValue(0);
    dispatch(
      addEntry({
        id,
        prompt: promptRef.current || 'Free Reflection',
        content: journalText.trim(),
        date: new Date().toISOString(),
        mood: currentMood || undefined,
      })
    );
    setJournalText('');
    generateRandomPrompt();
    showSnackbar('Saved');

    Animated.timing(newEntryAnim, {
      toValue: 1,
      duration: 340,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();

    setTimeout(() => setSaveState('success'), 260);
    setTimeout(() => setSaveState('idle'), 980);
  };





  const expandedEntry = useMemo(() => {
    if (!expandedEntryId) return null;
    return entries.find(e => e.id === expandedEntryId) || null;
  }, [entries, expandedEntryId]);

  const openEntry = (id: string) => {
    setExpandedEntryId(id);
    entryModalAnim.setValue(0);
    Animated.spring(entryModalAnim, { toValue: 1, useNativeDriver: true, speed: 16, bounciness: 8 }).start();
  };

  const closeEntry = () => {
    Animated.timing(entryModalAnim, { toValue: 0, duration: 180, easing: Easing.in(Easing.cubic), useNativeDriver: true }).start(() => {
      setExpandedEntryId(null);
    });
  };

  const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');
  const CARD_W = Math.min(340, SCREEN_W - 64);
  const CARD_GAP = 14;
  const ITEM_W = CARD_W + CARD_GAP;
  const SHEET_H = Math.min(520, Math.max(420, SCREEN_H * 0.62));

  const TOP_CARD_W = Math.min(300, SCREEN_W - 120);
  const TOP_GAP = 14;
  const TOP_ITEM_W = TOP_CARD_W + TOP_GAP;
  const TOP_ITEM_W_REF = useRef(TOP_ITEM_W);
  TOP_ITEM_W_REF.current = TOP_ITEM_W;

  const TAB_DOCK_H = 74;

  const openPastReflections = () => {
    const parent = navigation?.getParent?.();
    const root = parent?.getParent?.();
    (root ?? parent ?? navigation)?.navigate?.('PastReflections');
  };

  return (
    <View style={styles.container}>
      <View pointerEvents="none" style={styles.bgBubbles}>
        <View style={styles.bgBubbleA} />
        <View style={styles.bgBubbleB} />
        <View style={styles.bgBubbleC} />
        <View style={styles.bgBubbleD} />
      </View>
      <KeyboardAvoidingView
        style={styles.containerOverlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Math.max(0, insets.top + 44)}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingBottom: Math.max(28, insets.bottom + TAB_DOCK_H + 32),
            },
          ]}
          scrollEventThrottle={16}
          onScroll={(e) => {
            const y = e.nativeEvent.contentOffset?.y ?? 0;
            scrollYAnim.setValue(y);
            onScrollY?.(y);
          }}
        >
          {/* Header */}
          <Animated.View
            style={[
              styles.header,
              {
                height: tipsVisible ? 180 : 90,
                opacity: screenAnim,
                transform: [{ translateX: screenAnim.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) }],
              },
            ]}
          >
            <View pointerEvents="none" style={styles.headerBubbles}>
              <View style={styles.headerBubbleA} />
              <View style={styles.headerBubbleB} />
              <View style={styles.headerBubbleC} />
            </View>
            <View style={styles.headerRow}>
              <View style={styles.headerTextWrap}>
                <Text style={styles.headerTitle}>My Journal</Text>
                <Text style={styles.headerSubtitle}>Your safe space to write freely ✨</Text>
              </View>
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => setTipsVisible(!tipsVisible)}
                style={styles.showTipsBtn}
              >
                <Text style={styles.showTipsBtnText}>{tipsVisible ? 'Hide Tips' : 'Show Tips'}</Text>
              </TouchableOpacity>
            </View>

            {tipsVisible && (
            <View style={styles.heroTipsCarouselWrap}>
              <FlatList
                ref={tipsCarouselRef}
                data={JOURNAL_TIPS}
                keyExtractor={(_item, index) => `hero-tip-${index}`}
                horizontal
                showsHorizontalScrollIndicator={false}
                snapToInterval={276}
                decelerationRate="fast"
                bounces={false}
                contentContainerStyle={{
                  paddingHorizontal: 16,
                  gap: 16,
                }}
                scrollEventThrottle={16}
                onScroll={(e) => {
                  const x = e.nativeEvent.contentOffset.x;
                  tipsScrollIndex.current = Math.round(x / 276);
                }}
                renderItem={({ item, index }) => {
                  const accent = PASTEL_COLORS[index % PASTEL_COLORS.length];
                  const icon = TIP_ICONS[index % TIP_ICONS.length];

                  return (
                    <View
                      style={[
                        styles.tipsCarouselCardInHero,
                        { backgroundColor: accent },
                      ]}
                    >
                      <View style={styles.tipsCarouselRow}>
                        <View style={styles.tipsCarouselEmojiCircle}>
                          <Text style={styles.tipsCarouselEmojiLeft}>{icon}</Text>
                        </View>
                        <Text style={styles.tipsCarouselTextLeft} numberOfLines={3}>
                          {item}
                        </Text>
                      </View>
                    </View>
                  );
                }}
              />
            </View>
            )}
          </Animated.View>

          <Animated.View
            style={[
              styles.section,
              {
                opacity: screenAnim,
                transform: [{ translateX: screenAnim.interpolate({ inputRange: [0, 1], outputRange: [22, 0] }) }],
              },
            ]}
          >
            <Animated.View
              style={{
                opacity: promptAnim,
                transform: [
                  {
                    translateY: promptAnim.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }),
                  },
                ],
              }}
            >
              <Animated.View
                style={{
                  transform: [
                    {
                      scale: promptPressAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.02] }),
                    },
                  ],
                  opacity: promptPressAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 0.96] }),
                }}
              >
                <View style={styles.promptCardCompact}>
                  <View style={styles.promptRowCompact}>
                    <View style={styles.promptEmojiCircleCompact}>
                      <Text style={styles.promptEmojiCompact}>✨</Text>
                    </View>
                    <View style={styles.promptTextColumn}>
                      <Text style={styles.promptTextCompact} numberOfLines={2}>{currentPrompt || 'Write freely.'}</Text>
                    </View>
                    <TouchableOpacity
                      activeOpacity={0.9}
                      onPressIn={() =>
                        Animated.timing(promptPressAnim, { toValue: 1, duration: 180, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start()
                      }
                      onPressOut={() =>
                        Animated.timing(promptPressAnim, { toValue: 0, duration: 200, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start()
                      }
                      onPress={generateRandomPrompt}
                      style={styles.promptTryBtnCompact}
                    >
                      <View style={styles.tryBtnContent}>
                        <Text style={styles.promptTryTextCompact}>{hasTriedPrompt ? 'Try Another' : 'Try'}</Text>
                        {hasTriedPrompt && <Text style={styles.refreshIcon}>↻</Text>}
                      </View>
                    </TouchableOpacity>
                  </View>
                </View>
              </Animated.View>
            </Animated.View>

            <Animated.View
              style={[
                styles.inputCard,
                {
                  borderColor: inputFocusAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['rgba(15,23,42,0.06)', 'rgba(167,139,250,0.45)'],
                  }),
                  shadowOpacity: inputFocusAnim.interpolate({ inputRange: [0, 1], outputRange: [0.04, 0.08] }),
                  elevation: inputFocusAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 2] }) as any,
                },
              ]}
            >
              <TextInput
                style={styles.journalInputInner}
                placeholder="Write here… how are you really feeling today?"
                placeholderTextColor={Colors.textLight}
                multiline
                value={journalText}
                onChangeText={setJournalText}
                textAlignVertical="top"
                onFocus={() =>
                  Animated.timing(inputFocusAnim, { toValue: 1, duration: 200, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start()
                }
                onBlur={() =>
                  Animated.timing(inputFocusAnim, { toValue: 0, duration: 200, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start()
                }
              />

              <View style={styles.writeFooterRow}>
                <Text style={styles.safeSpaceLine}>☁️ Your safe space</Text>
                <Animated.View
                  style={{
                    transform: [
                      {
                        scale:
                          journalText.trim() && saveState === 'idle'
                            ? pulseAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.03] })
                            : 1,
                      },
                    ],
                  }}
                >
                  <Pressable
                    onPress={handleSaveEntry}
                    disabled={!journalText.trim() || saveState === 'saving'}
                    style={({ pressed }) => [styles.inlineSavePress, pressed && { transform: [{ scale: 0.98 }] }]}
                  >
                    <View
                      style={[
                        styles.inlineSaveBtn,
                        !journalText.trim() && styles.inlineSaveBtnDisabled,
                        saveState === 'success' && styles.inlineSaveBtnSuccess,
                      ]}
                    >
                      {saveState === 'saving' ? (
                        <ActivityIndicator color={Colors.white} />
                      ) : (
                        <Text style={styles.inlineSaveText}>{saveState === 'success' ? 'Saved' : 'Save'}</Text>
                      )}
                    </View>
                  </Pressable>
                </Animated.View>
              </View>
            </Animated.View>
          </Animated.View>

          {/* Recent Entries */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Past Reflections</Text>
              <Text style={styles.entryCount}>{entries.length} entries</Text>
            </View>

            {journalStatus === 'failed' ? (
              <View style={styles.emptyStateV2}>
                <Text style={styles.emptyEmoji}>⚠️</Text>
                <Text style={styles.emptyText}>{journalError || 'Something went wrong. Please try again.'}</Text>
              </View>
            ) : journalStatus === 'loading' ? (
              <View>
                {[0, 1, 2].map((i) => (
                  <View key={`sk-${i}`} style={styles.skeletonCard} />
                ))}
              </View>
            ) : entries.length === 0 ? (
              <View style={styles.emptyStateV2}>
                <View style={styles.emptyIlloCircle}>
                  <Text style={styles.emptyEmoji}>📝</Text>
                </View>
                <Text style={styles.emptyText}>Your journal is waiting for its first story</Text>
              </View>
            ) : (
              <View>
                {entries.slice(0, 3).map((entry, idx) => {
                  const moodEmoji = entry.mood ? moodEmojiMap[entry.mood] || '🙂' : '🙂';
                  const dateObj = new Date(entry.date);
                  const month = dateObj.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
                  const day = dateObj.getDate();
                  const time = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                  const colorIndex = idx % PASTEL_COLORS.length;
                  const cardBg = PASTEL_COLORS[colorIndex];
                  const cardRing = 'rgba(15,23,42,0.08)';
                  const isNew = entry.id === lastSavedId;
                  const entryIn = isNew ? newEntryAnim : screenAnim;
                  return (
                    <Animated.View
                      key={entry.id}
                      style={{
                        opacity: entryIn,
                        transform: [
                          { translateX: screenAnim.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) },
                          {
                            translateY: entryIn.interpolate({
                              inputRange: [0, 1],
                              outputRange: [12, 0],
                            }),
                          },
                          {
                            scale: entryIn.interpolate({
                              inputRange: [0, 1],
                              outputRange: [0.98, 1],
                            }),
                          },
                        ],
                        marginBottom: 12,
                      }}
                    >
                      <TouchableOpacity
                        activeOpacity={0.92}
                        onPress={() => openEntry(entry.id)}
                        style={[styles.entryCardV2, { backgroundColor: cardBg, borderColor: cardRing }]}
                      >
                        <View style={styles.entryBubbleA} />
                        <View style={styles.entryBubbleB} />

                        <View style={styles.entryRowTop}>
                          <View style={[styles.entryDateBadge, { backgroundColor: 'rgba(255,255,255,0.62)', borderColor: 'rgba(15,23,42,0.06)' }]}>
                            <Text style={styles.entryBadgeMonth}>{month}</Text>
                            <Text style={styles.entryBadgeDay}>{day}</Text>
                          </View>

                          <View style={styles.entryMain}>
                            <View style={styles.entryMetaRow}>
                              <Text style={styles.entryTime}>{time}</Text>
                              <View style={styles.entryMetaDot} />
                              <Text style={styles.entryMoodTiny}>{moodEmoji}</Text>
                            </View>
                            <Text style={styles.entryPromptTitle} numberOfLines={1}>
                              {entry.prompt || 'Free Reflection'}
                            </Text>
                          </View>
                        </View>

                        <View style={styles.entryBodyV2}>
                          <Text style={styles.entryContentV2} numberOfLines={4}>
                            {entry.content}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    </Animated.View>
                  );
                })}
              </View>
            )}

            {entries.length > 0 ? (
              <View style={styles.viewAllRow}>
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={openPastReflections}
                  style={styles.viewAllBtn}
                >
                  <Text style={styles.viewAllText}>View All ({entries.length})</Text>
                </TouchableOpacity>
              </View>
            ) : null}
          </View>
        </ScrollView>

        {snackbarText ? (
          <Animated.View
            style={[
              styles.snackbar,
              {
                bottom: Math.max(16, insets.bottom + 16),
                opacity: snackbarAnim,
                transform: [
                  {
                    translateY: snackbarAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [14, 0],
                    }),
                  },
                ],
              },
            ]}
          >
            <Text style={styles.snackbarText}>✓ {snackbarText}</Text>
          </Animated.View>
        ) : null}


        {/* Entry Expand */}
        <Modal visible={!!expandedEntry} transparent animationType="none" onRequestClose={closeEntry}>
          <Pressable style={styles.entryBackdrop} onPress={closeEntry}>
            <Animated.View
              style={{
                ...StyleSheet.absoluteFillObject,
                backgroundColor: 'rgba(15,23,42,0.26)',
                opacity: entryModalAnim,
              }}
            />
          </Pressable>

          {expandedEntry ? (
            <Animated.View
              style={[
                styles.entryModalCard,
                {
                  top: insets.top + 26,
                  left: 16,
                  right: 16,
                  bottom: Math.max(16, insets.bottom + 24),
                  opacity: entryModalAnim,
                  transform: [
                    { scale: entryModalAnim.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1] }) },
                    { translateY: entryModalAnim.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) },
                  ],
                },
              ]}
            >
              <View style={styles.entryModalHeaderRow}>
                <Text style={styles.entryModalTitle}>{expandedEntry.prompt || 'Free Reflection'}</Text>
                <TouchableOpacity activeOpacity={0.85} onPress={closeEntry} style={styles.entryModalCloseBtn}>
                  <Text style={styles.entryModalCloseText}>✕</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.entryModalMeta}>
                {new Date(expandedEntry.date).toLocaleString()} • {expandedEntry.mood ? moodEmojiMap[expandedEntry.mood] || '🙂' : '🙂'}
              </Text>
              <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 12 }}>
                <Text style={styles.entryModalBody}>{expandedEntry.content}</Text>
              </ScrollView>
            </Animated.View>
          ) : null}
        </Modal>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F7FF',
  },
  containerOverlay: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 28,
  },
  bgBubbles: {
    ...StyleSheet.absoluteFillObject,
  },
  bgBubbleA: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(167,139,250,0.03)',
    right: -70,
    top: 40,
  },
  bgBubbleB: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(96,165,250,0.03)',
    left: -80,
    top: 220,
  },
  bgBubbleC: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(34,197,94,0.025)',
    right: -90,
    top: 520,
  },
  bgBubbleD: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(251,146,60,0.02)',
    left: -120,
    bottom: 40,
  },
  header: {
    marginTop: 12,
    marginHorizontal: 16,
    height: 180,
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
    backgroundColor: '#EDE9FE',
    overflow: 'hidden',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 1,
  },
  headerBubbles: {
    ...StyleSheet.absoluteFillObject,
  },
  headerBubbleA: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 999,
    backgroundColor: 'rgba(15,23,42,0.03)',
    right: -60,
    top: -40,
  },
  headerBubbleB: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 999,
    backgroundColor: 'rgba(15,23,42,0.03)',
    left: -40,
    bottom: -50,
  },
  headerBubbleC: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 999,
    backgroundColor: 'rgba(15,23,42,0.03)',
    right: 40,
    bottom: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTextWrap: {
    flex: 1,
    paddingRight: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0F172A',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    fontWeight: '400',
    color: 'rgba(15,23,42,0.62)',
  },
  tipsChip: {
    height: 32,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipsChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(15,23,42,0.72)',
  },

  tipsCarouselCard: {
    height: 84,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 1,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  tipsCarouselAccent: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 10,
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
    opacity: 0.95,
  },
  tipsCarouselText: {
    fontSize: 13,
    fontWeight: '500',
    color: 'rgba(15,23,42,0.82)',
    lineHeight: 18,
  },

  tipsCarouselContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 12,
  },
  tipsCarouselIconBubble: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.04)',
  },
  tipsCarouselIconText: {
    fontSize: 16,
  },

  heroTipsCarouselWrap: {
    marginTop: 16,
    height: 90,
  },
  tipsCarouselCardInHero: {
    width: 220,
    height: 90,
    borderRadius: 16,
    padding: 12,
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.04)',
  },
  tipsCarouselRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tipsCarouselEmojiCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.50)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  tipsCarouselEmojiLeft: {
    fontSize: 18,
  },
  tipsCarouselTextLeft: {
    flex: 1,
    fontSize: 12,
    fontWeight: '500',
    color: '#0F172A',
    lineHeight: 16,
  },

  topTipCardOuter: {
    borderRadius: 28,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.12,
    shadowRadius: 22,
    elevation: 4,
    overflow: 'hidden',
    minHeight: 148,
  },
  topTipCardBg: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.98,
  },
  topTipFrostOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.30)',
  },
  topTipHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  topTipLabelPill: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.70)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
  },
  topTipLabelText: {
    fontSize: 11,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.72)',
  },
  topTipIconBadge: {
    width: 38,
    height: 38,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.70)',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topTipIconText: {
    fontSize: 18,
  },
  topTipText: {
    fontSize: 14,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.86)',
    lineHeight: 20,
  },
  topTipHintRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  topTipHintDot: {
    width: 6,
    height: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(15,23,42,0.24)',
    marginRight: 8,
  },
  topTipHintText: {
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.55)',
  },
  topDotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 4,
  },
  topDot: {
    width: 8,
    height: 7,
    borderRadius: 999,
    marginHorizontal: 4,
    backgroundColor: 'rgba(15,23,42,0.22)',
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 16,
  },
  mainCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 1,
    overflow: 'hidden',
  },
  promptIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.65)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  promptTextWrap: {
    flex: 1,
    paddingRight: 12,
  },
  promptTryBtn: {
    height: 32,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: '#EDE9FE',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  promptTryText: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(79,70,229,0.95)',
  },
  promptRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputCard: {
    marginTop: 16,
    borderRadius: 24,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 1,
    overflow: 'hidden',
  },
  journalInputInner: {
    minHeight: 220,
    padding: 20,
    backgroundColor: 'transparent',
    fontSize: 14,
    fontWeight: '400',
    color: '#0F172A',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#0F172A',
  },
  entryCount: {
    fontSize: 14,
    color: 'rgba(15,23,42,0.55)',
    fontWeight: '800',
  },
  promptHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 10,
  },
  tryAnother: {
    fontSize: 12,
    fontWeight: '900',
    color: '#4F46E5',
  },
  promptCard: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 2,
  },
  promptIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: 'rgba(99,102,241,0.10)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  promptEmoji: {
    fontSize: 24,
  },
  promptText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 22,
  },
  promptCardCompact: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.06)',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
    minHeight: 56,
    maxHeight: 68,
  },
  promptRowCompact: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  promptEmojiCircleCompact: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(167,139,250,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  promptEmojiCompact: {
    fontSize: 16,
  },
  promptTextColumn: {
    flex: 1,
    paddingRight: 8,
    justifyContent: 'center',
  },
  promptTextCompact: {
    fontSize: 12,
    fontWeight: '500',
    color: '#0F172A',
    lineHeight: 16,
  },
  showTipsBtn: {
    height: 28,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.70)',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  showTipsBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.72)',
  },
  tryBtnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  refreshIcon: {
    fontSize: 10,
    color: 'rgba(124,58,237,0.95)',
    fontWeight: '700',
  },
  promptTryBtnCompact: {
    height: 26,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(167,139,250,0.20)',
    borderWidth: 1,
    borderColor: 'rgba(167,139,250,0.30)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  promptTryTextCompact: {
    fontSize: 10,
    fontWeight: '700',
    color: 'rgba(124,58,237,0.95)',
  },
  journalInput: {
    minHeight: 260,
    borderRadius: 22,
    padding: 16,
    marginHorizontal: 16,
    marginTop: 14,
    backgroundColor: 'rgba(248,249,255,0.92)',
    borderWidth: 1,
    borderColor: 'rgba(99,102,241,0.18)',
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  writeFooterRowOnly: {
    marginTop: 12,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  writeFooterRow: {
    marginTop: 12,
    marginHorizontal: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  safeSpaceLine: {
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.45)',
  },
  inlineSavePress: {
    borderRadius: 14,
    overflow: 'hidden',
  },
  inlineSaveBtn: {
    height: 40,
    minWidth: 92,
    paddingHorizontal: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#A78BFA',
  },
  inlineSaveBtnDisabled: {
    backgroundColor: 'rgba(15,23,42,0.18)',
  },
  inlineSaveBtnSuccess: {
    backgroundColor: '#22C55E',
  },
  inlineSaveText: {
    fontSize: 13,
    fontWeight: '900',
    color: Colors.white,
  },
  entryCardV2: {
    borderRadius: 22,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 14,
    elevation: 2,
    overflow: 'hidden',
  },
  entryBubbleA: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.30)',
    right: -26,
    top: -30,
  },
  entryBubbleB: {
    position: 'absolute',
    width: 66,
    height: 66,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.22)',
    left: -18,
    bottom: -22,
  },
  entryRowTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  entryDateBadge: {
    width: 44,
    height: 44,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  entryBadgeMonth: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.6,
    color: 'rgba(79,70,229,0.85)',
  },
  entryBadgeDay: {
    fontSize: 14,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.90)',
    marginTop: 1,
  },
  entryMain: {
    flex: 1,
    minWidth: 0,
  },
  entryMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  entryTime: {
    fontSize: 11,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.45)',
  },
  entryMetaDot: {
    width: 14,
    height: 1,
    backgroundColor: 'rgba(15,23,42,0.14)',
    marginHorizontal: 8,
  },
  entryMoodTiny: {
    fontSize: 12,
    color: 'rgba(15,23,42,0.35)',
  },
  entryPromptTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: '#0F172A',
  },
  entryBodyV2: {
    paddingLeft: 56,
    marginTop: 10,
  },
  entryContentV2: {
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
    paddingVertical: 28,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.12)',
    borderStyle: 'dashed',
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.72)',
  },
  emptyStateV2: {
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
  viewAllRow: {
    marginTop: 10,
    width: '100%',
    paddingBottom: 10,
    alignItems: 'flex-start',
  },
  viewAllBtn: {
    alignSelf: 'flex-start',
    width: 'auto',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.80)',
    borderWidth: 1,
    borderColor: 'rgba(99,102,241,0.18)',
  },
  viewAllText: {
    fontSize: 12,
    fontWeight: '900',
    color: 'rgba(79,70,229,0.95)',
    textAlign: 'left',
  },
  snackbar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderWidth: 1,
    borderColor: 'rgba(99,102,241,0.18)',
    borderRadius: 18,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  snackbarText: {
    color: 'rgba(79,70,229,0.95)',
    fontSize: 13,
    fontWeight: '900',
    textAlign: 'center',
  },

  sheetBackdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  sheetWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.86)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
    overflow: 'hidden',
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 44,
    height: 5,
    borderRadius: 999,
    backgroundColor: 'rgba(15,23,42,0.14)',
    marginTop: 10,
  },
  sheetHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#0F172A',
  },
  sheetSubtitle: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.55)',
  },
  sheetCloseBtn: {
    width: 34,
    height: 34,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.72)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  sheetCloseText: {
    fontSize: 14,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.65)',
  },

  tipGlassCard: {
    borderRadius: 26,
    padding: 16,
    backgroundColor: 'rgba(255,255,255,0.66)',
    borderWidth: 1,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.09,
    shadowRadius: 20,
    elevation: 3,
    overflow: 'hidden',
    minHeight: 210,
  },
  tipAccentCorner: {
    position: 'absolute',
    top: -30,
    right: -30,
    width: 140,
    height: 140,
    borderRadius: 999,
    opacity: 0.75,
  },
  tipIconBadge: {
    width: 44,
    height: 44,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.72)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  tipIconText: {
    fontSize: 20,
  },
  tipQuote: {
    fontSize: 15,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.86)',
    lineHeight: 22,
  },
  tipHintRow: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tipHintDot: {
    width: 6,
    height: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(15,23,42,0.22)',
    marginRight: 8,
  },
  tipHintText: {
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.55)',
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 2,
  },
  dot: {
    width: 8,
    height: 7,
    borderRadius: 999,
    marginHorizontal: 4,
    backgroundColor: 'rgba(15,23,42,0.22)',
  },
  swipeIndicatorTrack: {
    alignSelf: 'center',
    width: 120,
    height: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(15,23,42,0.10)',
    marginTop: 10,
    overflow: 'hidden',
  },

  entryBackdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  entryModalCard: {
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
  entryModalHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  entryModalTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '900',
    color: '#0F172A',
    paddingRight: 10,
  },
  entryModalCloseBtn: {
    width: 34,
    height: 34,
    borderRadius: 999,
    backgroundColor: 'rgba(15,23,42,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  entryModalCloseText: {
    fontSize: 14,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.65)',
  },
  entryModalMeta: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15,23,42,0.55)',
  },
  entryModalBody: {
    fontSize: 14,
    fontWeight: '700',
    color: 'rgba(15,23,42,0.78)',
    lineHeight: 21,
  },
});

export default JournalScreen;