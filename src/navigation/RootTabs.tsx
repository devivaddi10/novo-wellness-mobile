import React, { useEffect, useMemo, useRef, useState } from 'react';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { TabActions } from '@react-navigation/native';
import { StyleSheet, TouchableOpacity, View, Platform, Text, Image, Animated, Dimensions, Keyboard } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

// Import your screens
import HomeScreen from '../screens/home/HomeScreen';
import WellnessTabScreen from '../screens/WellnessTabScreen';
import TasksStack from './TasksStack';
import ResourcesStack from './ResourcesStack';
import BuddyBotScreen from '../screens/BuddyBotScreen';
import { Colors } from '../theme/colors';

const Tab = createBottomTabNavigator();

const DOCK_H = 80;
const DOCK_SIDE_PAD = 8;
const CUTOUT_W = 70;
const CUTOUT_DEPTH = 28;
const CORNER_R = 12

const BG = '#4C1D95';
const BORDER = 'rgba(224, 211, 250, 0.96)';

const CustomTabButton = ({ children, onPress }: { children: React.ReactNode; onPress?: (e: any) => void }) => (
  <TouchableOpacity
    style={styles.customButton}
    onPress={onPress}
    activeOpacity={0.7}
  >
    <View style={styles.customButtonContainer}>
      {children}
    </View>
  </TouchableOpacity>
);

// Top-level tab icon renderers (emoji-style icons per your request)
const activeColor = '#10cedbff';
const inactiveColor = '#FFFFFF';

// Short labels to prevent truncation
const TAB_LABELS: Record<string, string> = {
  Home: 'Home',
  Wellness: 'Wellness',
  Tasks: 'Cognitive\nTask',
  Resources: 'Resources',
};

const HomeTabIcon = ({ focused }: { focused: boolean; color: string }) => (
  <Text style={[styles.emojiIcon, { color: focused ? activeColor : inactiveColor }]}>🏠</Text>
);

const WellnessTabIcon = ({ focused }: { focused: boolean; color: string }) => (
  <Text style={[styles.emojiIcon, { color: focused ? activeColor : inactiveColor }]}>💚</Text>
);

const CognitiveTasksTabIcon = ({ focused }: { focused: boolean; color: string }) => (
  <Text style={[styles.emojiIcon, { color: focused ? activeColor : inactiveColor }]}>🧠</Text>
);

const ResourcesTabIcon = ({ focused }: { focused: boolean; color: string }) => (
  <Text style={[styles.emojiIcon, { color: focused ? activeColor : inactiveColor }]}>📚</Text>
);

// Stable render helpers to avoid nested component lint
const renderHomeIcon = ({ focused, color }: { focused: boolean; color: string }) => (
  <HomeTabIcon focused={focused} color={color} />
);
const renderWellnessIcon = ({ focused, color }: { focused: boolean; color: string }) => (
  <WellnessTabIcon focused={focused} color={color} />
);
const renderTasksIcon = ({ focused, color }: { focused: boolean; color: string }) => (
  <CognitiveTasksTabIcon focused={focused} color={color} />
);
const renderResourcesIcon = ({ focused, color }: { focused: boolean; color: string }) => (
  <ResourcesTabIcon focused={focused} color={color} />
);
const renderAddButton = (props: any) => (
  <CustomTabButton {...props}>
    <View style={styles.plusButton}>
      <Image source={require('../assets/images/buddybot.png')} style={styles.centerMascotIcon} resizeMode="contain" />
    </View>
  </CustomTabButton>
);

const CurvedBackground = ({ width }: { width: number }) => {
  const cutoutX = width / 2;
  const notchLeft = cutoutX - CUTOUT_W / 2;
  const notchRight = cutoutX + CUTOUT_W / 2;

  const notchLip = 50;
  const span = CUTOUT_W + notchLip * 2;
  const CUTOUT_DEPTH =40;
  const a = span * 0.38;
  const b = span * 0.20;
  
  const r = CORNER_R;

  const d = [
    `M ${r} 0`,
    `H ${notchLeft - notchLip}`,
    `C ${notchLeft - notchLip + a} 0, ${cutoutX - b} ${CUTOUT_DEPTH}, ${cutoutX} ${CUTOUT_DEPTH}`,
    `C ${cutoutX + b} ${CUTOUT_DEPTH}, ${notchRight + notchLip - a} 0, ${notchRight + notchLip} 0`,
    `H ${width - r}`,
    `Q ${width} 0, ${width} ${r}`,
    `V ${DOCK_H - r}`,
    `Q ${width} ${DOCK_H}, ${width - r} ${DOCK_H}`,
    `H ${r}`,
    `Q 0 ${DOCK_H}, 0 ${DOCK_H - r}`,
    `V ${r}`,
    `Q 0 0, ${r} 0`,
    'Z',
  ].join(' ');

  return (
    <Svg width={width} height={DOCK_H} style={styles.dockSvg}>
      <Path d={d} fill={BG} stroke={BORDER} strokeWidth={1} />
      <Path
        d={d}
        fill="none"
        stroke="rgba(15,23,42,0.06)"
        strokeWidth={8}
        strokeLinejoin="round"
        strokeLinecap="round"
        opacity={0.45}
        transform="translate(0, 2)"
      />
    </Svg>
  );
};

const CustomTabBar = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  const insets = useSafeAreaInsets();
  const [w, setW] = useState(Dimensions.get('window').width - DOCK_SIDE_PAD * 2);
  const centerScale = useRef(new Animated.Value(1)).current;
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
    const showSub = Keyboard.addListener(showEvent, () => setKeyboardVisible(true));
    const hideSub = Keyboard.addListener(hideEvent, () => setKeyboardVisible(false));
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const routes = useMemo(() => state.routes.filter(r => r.name !== 'BuddyBotTab'), [state.routes]);
  const leftRoutes = useMemo(() => routes.slice(0, 2), [routes]);
  const rightRoutes = useMemo(() => routes.slice(2), [routes]);

  const opticalNudgeX = (routeName: string) => {
    switch (routeName) {
      case 'Home':
        return -10;
      case 'Wellness':
        return -10;
      case 'Tasks':
        return 4;
      case 'Resources':
        return 10;
      default:
        return 0;
    }
  };

  const centerGapW = 48;

  return keyboardVisible ? null : (
    <View style={[styles.dockRoot, { paddingBottom: Math.max(8, insets.bottom) }]} pointerEvents="box-none">
      <View style={styles.dockWrap} pointerEvents="box-none">
        <View
          style={styles.dockCard}
          onLayout={(e) => {
            const nextW = e.nativeEvent.layout.width;
            if (nextW) setW(nextW);
          }}
        >
          <CurvedBackground width={w} />

          <View style={styles.itemsRow}>
            <View style={styles.sideGroup}>
              {leftRoutes.map((route) => {
                const { options } = descriptors[route.key];
                const label = TAB_LABELS[route.name] || route.name;

                const actualRouteIdx = state.routes.findIndex(r0 => r0.key === route.key);
                const isFocused = state.index === actualRouteIdx;

                const onPress = () => {
                  const event = navigation.emit({
                    type: 'tabPress',
                    target: route.key,
                    canPreventDefault: true,
                  });

                  if (!isFocused && !event.defaultPrevented) {
                    navigation.dispatch(TabActions.jumpTo(route.name));
                  }
                };

                const icon = options.tabBarIcon
                  ? (options.tabBarIcon as any)({
                      focused: isFocused,
                      color: isFocused ? activeColor : inactiveColor,
                      size: 18,
                    })
                  : null;

                return (
                  <TouchableOpacity key={route.key} style={styles.itemBtn} activeOpacity={0.85} onPress={onPress}>
                    <View style={styles.itemInner}>
                      {icon}
                      <Text style={[
                        styles.tabLabel,
                        { color: isFocused ? activeColor : inactiveColor, fontWeight: isFocused ? '700' : '500' }
                      ]} numberOfLines={2}>
                        {String(label)}
                      </Text>
                      {isFocused ? <View style={styles.activeDot} /> : <View style={styles.inactiveDotSpace} />}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View pointerEvents="none" style={{ width: centerGapW }} />

            <View style={styles.sideGroup}>
              {rightRoutes.map((route) => {
                const { options } = descriptors[route.key];
                const label = TAB_LABELS[route.name] || route.name;

                const actualRouteIdx = state.routes.findIndex(r0 => r0.key === route.key);
                const isFocused = state.index === actualRouteIdx;

                const onPress = () => {
                  const event = navigation.emit({
                    type: 'tabPress',
                    target: route.key,
                    canPreventDefault: true,
                  });

                  if (!isFocused && !event.defaultPrevented) {
                    navigation.dispatch(TabActions.jumpTo(route.name));
                  }
                };

                const icon = options.tabBarIcon
                  ? (options.tabBarIcon as any)({
                      focused: isFocused,
                      color: isFocused ? activeColor : inactiveColor,
                      size: 18,
                    })
                  : null;

                return (
                  <TouchableOpacity key={route.key} style={styles.itemBtn} activeOpacity={0.85} onPress={onPress}>
                    <View style={styles.itemInner}>
                      {icon}
                      <Text style={[
                        styles.tabLabel,
                        { color: isFocused ? activeColor : inactiveColor, fontWeight: isFocused ? '700' : '500' }
                      ]} numberOfLines={2}>
                        {String(label)}
                      </Text>
                      {isFocused ? <View style={styles.activeDot} /> : <View style={styles.inactiveDotSpace} />}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.92}
            style={styles.centerBtnTouch}
            onPressIn={() => {
              Animated.spring(centerScale, {
                toValue: 0.94,
                useNativeDriver: true,
                friction: 7,
                tension: 160,
              }).start();
            }}
            onPressOut={() => {
              Animated.spring(centerScale, {
                toValue: 1,
                useNativeDriver: true,
                friction: 7,
                tension: 160,
              }).start();
            }}
            onPress={() => (navigation as any).navigate('Main', { screen: 'BuddyBot' })}
          >
            <Animated.View style={{ transform: [{ scale: centerScale }] }}>
              <View style={styles.centerBtn}>
                <Image source={require('../assets/images/buddybot2.png')} style={styles.centerIcon} />
              </View>
            </Animated.View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const RootTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.hiddenTabBar,
      }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: renderHomeIcon,
          tabBarLabel: 'Home',
        }}
      />
      <Tab.Screen
        name="Wellness"
        component={WellnessTabScreen}
        options={({ route }: any) => ({
          tabBarIcon: renderWellnessIcon,
          tabBarLabel: 'Wellness',
        })}
      />
      <Tab.Screen
        name="BuddyBotTab"
        component={BuddyBotScreen}
        options={{
          tabBarLabel: () => null,
          tabBarStyle: { display: 'none' },
        }}
      />
      <Tab.Screen
        name="Tasks"
        component={TasksStack}
        options={{
          tabBarIcon: renderTasksIcon,
          tabBarLabel: 'Cognitive Tasks',
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Resources"
        component={ResourcesStack}
        options={{
          tabBarIcon: renderResourcesIcon,
          tabBarLabel: 'Resources',
          headerShown: false,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  hiddenTabBar: {
    position: 'absolute',
    height: 0,
    opacity: 0,
  },
  dockRoot: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 9999,
    elevation: 9999,
  },
  dockWrap: {
    paddingHorizontal: DOCK_SIDE_PAD,
  },
  dockCard: {
    height: DOCK_H,
    borderRadius: 22,
    backgroundColor: 'transparent',
    ...Platform.select({
      ios: {
        shadowColor: '#c7d2e7ff',
        shadowOffset: { width: 0, height: 14 },
        shadowOpacity: 0.10,
        shadowRadius: 20,
      },
      android: {
        elevation: 18,
      },
    }),
  },
  dockSvg: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
  itemsRow: {
    flex: 1,
    flexDirection: 'row',
    height: DOCK_H,
    paddingHorizontal: 4,
    paddingBottom: 4,
    paddingTop: 4,
    alignItems: 'center',
  },
  sideGroup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  itemBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 72,
    paddingVertical: 4,
  },
  itemInner: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 72,
    paddingHorizontal: 0,
    gap: 2,
  },
  activeDot: {
    marginTop: 2,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: activeColor,
  },
  inactiveDotSpace: {
    marginTop: 2,
    width: 4,
    height: 4,
  },
  emojiIcon: {
    fontSize: 22,
    lineHeight: 28,
  },
  tabLabel: {
    fontSize: 10,
    marginTop: 0,
    fontWeight: '600',
    includeFontPadding: false,
    textAlign: 'center',
    flexShrink: 1,
    minWidth: 0,
    lineHeight: 12,
  },
  iconContainerFocused: {
    backgroundColor: 'white',
    elevation: 5,
    shadowColor: '#fff3f3ff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  plusIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  customButton: {
    top: -22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  customButtonContainer: {
    width: 80,
    height: 80,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    backgroundColor: '#ca7e7eff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#b8acacff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  plusButton: {
    width: 60,
    height: 60,
    backgroundColor: 'white',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    ...Platform.select({
      ios: {
        shadowColor: '#4C1D95',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  centerMascotIcon: {
    width: 38,
    height: 38,
  },
  centerBtnTouch: {
    position: 'absolute',
    left: '50%',
    top: -30,
    marginLeft: -32,
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#4c1d95',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#ffffffff',
    ...Platform.select({
      ios: {
        shadowColor: '#fafafaff',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.22,
        shadowRadius: 18,
      },
      android: {
        elevation: 18,
      },
    }),
  },
  centerIcon: {
    width: 100,
    height: 100,
    top: -5,
  },
});
;
export default RootTabs;

