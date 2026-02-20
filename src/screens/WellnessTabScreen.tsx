import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import DashboardScreen from './wellness/DashboardScreen';
import MoodScreen from './wellness/MoodScreen';
import JournalScreen from './wellness/JournalScreen';
import GoalsScreen from './wellness/GoalsScreen';
import AchievementsScreen from './wellness/AchivementsScreen';
// import ContactScreen from './wellness/ContactScreen';
// import FeedbackScreen from './wellness/FeedbackScreen';
import ErrorBoundary from '../components/ErrorBoundary';
import { Colors } from '../theme/colors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';

 type ModuleItem = {
  id: string;
  label: string;
  icon: string;
 };

 const moduleItems: ModuleItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'home' },
  { id: 'mood', label: 'Mood', icon: 'happy' },
  { id: 'journal', label: 'Journal', icon: 'book' },
  { id: 'goals', label: 'Goals', icon: 'trophy' },
  { id: 'achievements', label: 'Badges', icon: 'ribbon' },
  // { id: 'contact', label: 'Contact', icon: 'call' },
  // { id: 'feedback', label: 'Feedback', icon: 'chatbubbles' },
 ];

 const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

const WellnessTabScreen = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();

  const HEADER_BAR_H = 58;
  const EXTRA_TOP_SPACING = 10;
  const headerTotalH = useMemo(() => insets.top + EXTRA_TOP_SPACING + HEADER_BAR_H, [insets.top]);

  const contentOpacity = useRef(new Animated.Value(1)).current;
  const contentTranslateY = useRef(new Animated.Value(0)).current;
  const tabsScrollX = useRef(new Animated.Value(0)).current;
  const tabsScrollRef = useRef<any>(null);
  const tabScaleAnims = useRef<Record<string, Animated.Value>>({}).current;
  moduleItems.forEach((i) => {
    if (!tabScaleAnims[i.id]) tabScaleAnims[i.id] = new Animated.Value(1);
  });

  const onTabPress = (id: string) => {
    if (id === activeTab) return;
    setActiveTab(id);
  };

  const onTabPressIn = (id: string) => {
    const v = tabScaleAnims[id];
    if (!v) return;
    Animated.spring(v, { toValue: 0.96, useNativeDriver: true, speed: 24, bounciness: 0 }).start();
  };

  const onTabPressOut = (id: string) => {
    const v = tabScaleAnims[id];
    if (!v) return;
    Animated.spring(v, { toValue: 1, useNativeDriver: true, speed: 18, bounciness: 6 }).start();
  };

  useEffect(() => {
    const target = route?.params?.switchTo as string | undefined;
    if (target) {
      setActiveTab(target);
      navigation.setParams({ switchTo: undefined });
    }
  }, [route?.params, navigation]);

  useEffect(() => {
    contentOpacity.setValue(0);
    contentTranslateY.setValue(8);
    Animated.parallel([
      Animated.timing(contentOpacity, { toValue: 1, duration: 220, useNativeDriver: true }),
      Animated.timing(contentTranslateY, { toValue: 0, duration: 220, useNativeDriver: true }),
    ]).start();
  }, [activeTab, contentOpacity, contentTranslateY]);

  const ActiveComponent = useMemo(() => {
    switch (activeTab) {
      case 'dashboard':
        return DashboardScreen;
      case 'mood':
        return MoodScreen;
      case 'journal':
        return JournalScreen;
      case 'goals':
        return GoalsScreen;
      case 'achievements':
        return AchievementsScreen;
      // case 'contact':
      //   return ContactScreen;
      // case 'feedback':
      //   return FeedbackScreen;
      default:
        return DashboardScreen;
    }
  }, [activeTab]);

  return (
    <ErrorBoundary>
      <View style={styles.container}>
        <View style={[styles.headerWrap, { height: headerTotalH }]}> 
          <View style={styles.headerSolid}>
            <View style={{ height: insets.top + EXTRA_TOP_SPACING }} />
            <View style={styles.tabsScrollWrap}>
              <Animated.ScrollView
                ref={tabsScrollRef}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.tabsRow}
                // style={styles.tabsScroll}
                decelerationRate="fast"
                snapToInterval={92}
                scrollEventThrottle={16}
                onScroll={Animated.event(
                  [{ nativeEvent: { contentOffset: { x: tabsScrollX } } }],
                  { useNativeDriver: true }
                )}
              >
                {moduleItems.map((item) => {
                  const active = activeTab === item.id;
                  return (
                    <AnimatedTouchableOpacity
                      key={item.id}
                      activeOpacity={0.86}
                      onPress={() => onTabPress(item.id)}
                      onPressIn={() => onTabPressIn(item.id)}
                      onPressOut={() => onTabPressOut(item.id)}
                      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                      style={[
                        styles.tabBtn,
                        active && styles.tabBtnActive,
                        { transform: [{ scale: tabScaleAnims[item.id] || 1 }] },
                      ]}
                    >
                      <Icon
                        name={item.icon}
                        size={23}
                        color={active ? '#FFFFFF' : 'rgba(255,255,255,0.84)'}
                        style={styles.tabIcon}
                      />
                      <Text style={[styles.tabLabel, active && styles.tabLabelActive]} numberOfLines={1}>
                        {item.label}
                      </Text>
                      {active ? <View style={styles.activeUnderline} /> : <View style={styles.inactiveUnderlineSpace} />}
                    </AnimatedTouchableOpacity>
                  );
                })}
              </Animated.ScrollView>

              <Animated.View
                pointerEvents="none"
                style={[
                  styles.edgeFadeLeft,
                  {
                    opacity: tabsScrollX.interpolate({
                      inputRange: [0, 10, 24],
                      outputRange: [0, 0.7, 1],
                      extrapolate: 'clamp',
                    }),
                  },
                ]}
              />
              <View pointerEvents="none" style={styles.edgeFadeRight} />
            </View>
          </View>
        </View>

        <View style={[styles.contentWrap, { paddingTop: headerTotalH }]}>
          <Animated.View style={{ flex: 1, opacity: contentOpacity, transform: [{ translateY: contentTranslateY }] }}>
            <ActiveComponent />
          </Animated.View>
        </View>
      </View>
    </ErrorBoundary>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  contentWrap: {
    flex: 1,
  },
  headerWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  headerSolid: {
    flex: 1,
    backgroundColor: '#4C1D95',
    paddingHorizontal: 0,
    shadowColor: 'rgba(0,0,0,0.06)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 14,
    elevation: 6,
  },
  tabsScrollWrap: {
    height: 58,
  },
  tabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingRight: 34,
  },
  tabBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 14,
    paddingHorizontal: 12,
    marginRight: 10,
    minWidth: 74,
  },
  tabBtnActive: {
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  tabIcon: {
    marginBottom: 4,
  },
  tabLabel: {
    marginTop: 0,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.2,
    color: 'rgba(255,255,255,0.86)',
  },
  tabLabelActive: {
    color: 'rgba(255,255,255,0.98)',
  },
  activeUnderline: {
    marginTop: 6,
    width: 22,
    height: 3,
    borderRadius: 99,
    backgroundColor: 'rgba(255,255,255,0.96)',
    shadowColor: 'rgba(255,255,255,0.55)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
  inactiveUnderlineSpace: {
    marginTop: 6,
    width: 22,
    height: 3,
    backgroundColor: 'transparent',
  },
  edgeFadeLeft: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 18,
    backgroundColor: '#4C1D95',
    opacity: 0,
  },
  edgeFadeRight: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 26,
    backgroundColor: '#4C1D95',
    opacity: 1,
  },
});

export default WellnessTabScreen;