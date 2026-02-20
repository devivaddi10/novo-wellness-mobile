import React from 'react';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import { ScrollView, StyleSheet, View, TouchableOpacity, Text, StatusBar, Dimensions, Animated, Platform, Image, TextInput } from "react-native"
import { useNavigation, DrawerActions } from "@react-navigation/native"
import LinearGradient from 'react-native-linear-gradient'

import { useSelector } from "react-redux" 
import { selectWellness } from "../../store/slices/wellnessSlice";

import CircularProgress from '../../components/CircularProgress'
import { Colors, palette } from "../../theme/colors"
 

const { width } = Dimensions.get('window')

const usePulseAnimation = () => {
  const pulseValue = React.useMemo(() => new Animated.Value(1), []);
  
  React.useEffect(() => {
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseValue, {
          toValue: 1.05,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    pulseAnimation.start();
    return () => pulseAnimation.stop();
  }, [pulseValue]);
  
  return pulseValue;
};

// Enhanced Home Tab Content Component
const HomeTabContent = () => {
  const navigation = useNavigation()
  const wellness = useSelector(selectWellness)
  const pulseAnim = usePulseAnimation()
  const insets = useSafeAreaInsets()
  const [headerHeight, setHeaderHeight] = React.useState(0)
  const headerHeightRef = React.useRef(0)
  const [dashboardHeight, setDashboardHeight] = React.useState(0)
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [searchQuery, setSearchQuery] = React.useState('')

  const QUICK_ACTIONS = [
    { icon: '🧪', title: 'Take Assessment', subtitle: 'check your wellbeing', colors: ['#EEF2FF', '#E0E7FF'], onPress: () => navigation.navigate('Assessments' as never) },
    { icon: '📚', title: 'Resources', subtitle: 'Browse helpful content', colors: ['#FFF7ED', '#FFEDD5'], onPress: () => navigation.navigate('Resources' as never) },
    { icon: '🤝', title: 'Get Support', subtitle: 'Talk to a counselor', colors: ['#E6FFFA', '#CCFBF1'], onPress: () => navigation.navigate('Wellness' as never) },
    
  ]

  const q = searchQuery.trim().toLowerCase()
  const actionsToShow = q.length === 0
    ? QUICK_ACTIONS
    : QUICK_ACTIONS.filter(a => a.title.toLowerCase().includes(q) || a.subtitle.toLowerCase().includes(q))

  const overallPct = Math.max(0, Math.min(100, Math.round((wellness.overallWellbeing || 0) * 100)))
  const streakDays = wellness.streaks?.studyDays ?? 0
  const weeklyPctLabel = `${wellness.weeklyProgress ?? 0}%`
  const weeklyPct = Math.max(0, Math.min(100, Number(wellness.weeklyProgress) || 0))
  const nextAssessmentTitle = wellness.nextAssessment?.title || 'Schedule now'
  const nextAssessmentMeta = wellness.nextAssessment?.schedule || 'No upcoming assessment scheduled'

  return (
    <SafeAreaView style={styles.safeArea} edges={['left','right','bottom']}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent={true} />
      <LinearGradient
        colors={["#FFFFFF", "#FFFFFF"]}
        style={styles.background}
      >
        <ScrollView
          contentContainerStyle={[styles.scrollContent, { paddingBottom: Math.max(10, insets.bottom + 120) }]}
          showsVerticalScrollIndicator={false}
        >
          {/* Modern Header */}
          <View
            onLayout={(e) => {
              const h = e.nativeEvent.layout.height
              // Update only when the height meaningfully changes to avoid measure storms while animating
              if (Math.abs(h - headerHeightRef.current) > 1) {
                headerHeightRef.current = h
                setHeaderHeight(h)
              }
            }}
          >
          <Animated.View style={[
            styles.headerCard,
            { paddingTop: (Platform.OS === 'android' ? (StatusBar.currentHeight || 24) : insets.top) + 12, transform: [{ scale: pulseAnim }] }
          ]}>
            {/* Removed gradient overlay to keep solid header color */}
            <View style={styles.headerAccentLeft} />
            <View style={styles.headerAccentRight} />
            
            {/* Top Navigation Row */}
            <View style={styles.topNavRow}>
              <View style={styles.leftNavRow}>
                <TouchableOpacity
                  accessibilityLabel="Open Menu"
                  onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
                  style={styles.navButton}
                >
                  <Text style={styles.navEmoji}>☰</Text>
                </TouchableOpacity>
                
              </View>

              <View style={styles.rightIconsRow}>
                <TouchableOpacity accessibilityLabel="Search" style={styles.iconButton} onPress={() => setSearchOpen(s => !s)}>
                  <Text style={styles.navEmoji}>{searchOpen ? '❌' : '🔍'}</Text>
                </TouchableOpacity>
                <TouchableOpacity accessibilityLabel="Notifications" style={styles.iconButton} onPress={() => navigation.navigate('Notifications' as never)}>
                  <Text style={styles.navEmoji}>🔔</Text>
                </TouchableOpacity>
                
              </View>
            </View>

            {searchOpen && (
              <View style={styles.searchBarWrap}>
                <View style={styles.searchBar}>
                  <TextInput
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    placeholder="Search activities, resources..."
                    placeholderTextColor="rgba(255,255,255,0.85)"
                    style={styles.searchInput}
                  />
                </View>
              </View>
            )}

            {/* Greeting Section */}
            <View style={styles.greetingSection}>
              <View style={styles.greetingCard}>
                <View style={styles.avatarContainer}>
                  <View style={styles.avatarCircle}>
                    <Image source={require('../../assets/images/profile image.jpg')} style={styles.avatarImage} resizeMode="cover" />
                  </View>
                </View>
                <View style={styles.greetingText}>
                  <Text style={styles.greeting}>{wellness.greeting}</Text>
                  <Text style={styles.greetingName}>{wellness.userName} !</Text>
                  <Text style={styles.welcomeTitle}>Welcome back, student!</Text>
                  <Text style={styles.motivation}>Let's check your wellbeing </Text>
                </View>
              </View>
            </View>
          </Animated.View>
          </View>

          {/* Wellness Dashboard - Fixed at top */}
          <View style={[styles.dashboardSection, { top: Math.max(0, headerHeight - 20) }]}>
            <View style={styles.dashboardCard} onLayout={(e) => setDashboardHeight(e.nativeEvent.layout.height)}>
              <View style={styles.dashboardHeaderRow}>
                <Text style={styles.dashboardTitle}>Your Wellness Dashboard</Text>
                
              </View>
              {/* <View style={styles.progressRow}>
                <View style={styles.progressCard}>
                  <CircularProgress
                    progress={wellness.overallWellbeing}
                    valueLabel={`${Math.round(wellness.overallWellbeing * 100)}%`}
                    label="Overall Wellbeing"
                    size={100}
                  />
                </View>
                
                <View style={styles.progressCard}>
                  <CircularProgress
                    progress={wellness.weeklyProgress / 100}
                    valueLabel={`${wellness.weeklyProgress}%`}
                    label="Week's Progress"
                    size={100}
                  />
                </View>
              </View> */}
              <View style={styles.statsGrid}>
                <View style={styles.statCard}>
                  <Text style={styles.statNumber}>{wellness.streaks?.sessions ?? 12}</Text>
                  <Text style={styles.statLabel}>Sessions</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statNumber}>{wellness.streaks?.studyDays ?? 7}</Text>
                  <Text style={styles.statLabel}>Day Streak</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statNumber}>{wellness.streaks?.mindfulMinutes ?? 45}</Text>
                  <Text style={styles.statLabel}>Minutes</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Spacer for fixed dashboard */}
          <View style={[styles.dashboardSpacer, { height: dashboardHeight + 24 }]} />

          <View style={styles.insightsSection}>
            <View style={styles.insightGrid}>
              <View style={[styles.insightCard, styles.insightCardGreen]}>
                <View style={styles.insightTopRow}>
                  <Text style={styles.insightKicker}>OVERALL WELLBEING</Text>
                  <View style={[styles.insightIconCircle, styles.insightIconCircleGreen]}>
                    <Text style={styles.insightIcon}>💚</Text>
                  </View>
                </View>
                <View style={styles.insightValueRow}>
                  <Text style={styles.insightValue}>{overallPct}</Text>
                  <Text style={styles.insightUnit}>%</Text>
                </View>
                <Text style={styles.insightSub}>Based on your recent assessment</Text>
                <View style={styles.insightTrack}>
                  <View style={[styles.insightFill, { width: `${overallPct}%` }]} />
                </View>
              </View>

              <View style={[styles.insightCard, styles.insightCardOrange]}>
                <View style={styles.insightTopRow}>
                  <Text style={styles.insightKicker}>CURRENT STREAK</Text>
                  <View style={[styles.insightIconCircle, styles.insightIconCircleOrange]}>
                    <Text style={styles.insightIcon}>🔥</Text>
                  </View>
                </View>
                <View style={styles.insightValueRow}>
                  <Text style={styles.insightValue}>{streakDays}</Text>
                  <Text style={styles.insightUnit}>d</Text>
                </View>
                <Text style={styles.insightSub}>Start your streak today!</Text>
                <View style={styles.insightTrack}>
                  <View style={[styles.insightFill, { width: `${Math.max(0, Math.min(100, Math.round((streakDays / 14) * 100)))}%` }]} />
                </View>
              </View>

              <View style={[styles.insightCard, styles.insightCardBlue]}>
                <View style={styles.insightTopRow}>
                  <Text style={styles.insightKicker}>WEEKLY PROGRESS</Text>
                  <View style={[styles.insightIconCircle, styles.insightIconCircleBlue]}>
                    <Text style={styles.insightIcon}>🎯</Text>
                  </View>
                </View>
                <View style={styles.insightValueRow}>
                  <Text style={styles.insightValue}>{weeklyPctLabel}</Text>
                </View>
                <Text style={styles.insightSub}>Mindfulness sessions this week</Text>
                <View style={styles.insightTrack}>
                  <View style={[styles.insightFill, { width: `${weeklyPct}%` }]} />
                </View>
              </View>

              <View style={[styles.insightCard, styles.insightCardYellow]}>
                <View style={styles.insightTopRow}>
                  <Text style={styles.insightKicker}>NEXT ASSESSMENT</Text>
                  <View style={[styles.insightIconCircle, styles.insightIconCircleYellow]}>
                    <Text style={styles.insightIcon}>📅</Text>
                  </View>
                </View>
                <Text style={styles.insightTitle} numberOfLines={2}>{nextAssessmentTitle}</Text>
                <Text style={styles.insightSub} numberOfLines={2}>{nextAssessmentMeta}</Text>
              </View>
            </View>
          </View>

         

          {/* Quick Actions */}
          <View style={styles.quickActionsSection}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionHeaderText}>Quick Actions</Text>
            </View>
            <View style={styles.actionsPanelCard}>
              <View style={styles.smallActionsGrid}>
                {actionsToShow.map((a, i) => {
                  const isFullWidth = actionsToShow.length % 2 === 1 && i === actionsToShow.length - 1;
                  return (
                  <TouchableOpacity key={i} style={[styles.smallActionCard, isFullWidth && styles.smallActionCardFull]} onPress={a.onPress}>
                    <LinearGradient colors={a.colors} style={[styles.smallActionGradient, isFullWidth && styles.smallActionGradientFull]}>
                      <View style={styles.smallActionIconWrap}>
                        <Text style={styles.smallActionIcon}>{a.icon}</Text>
                      </View>
                      <Text numberOfLines={1} ellipsizeMode="tail" style={styles.smallActionTitle}>{a.title}</Text>
                      <Text numberOfLines={1} ellipsizeMode="tail" style={styles.smallActionSubtitle}>{a.subtitle}</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </View>
          

          

        </ScrollView>
      </LinearGradient>
      
    </SafeAreaView>
  )
}

// Main HomeScreen Navigator
const HomeScreen = () => {
  return (
    <HomeTabContent />
    // <Tab.Navigator
    //   screenOptions={{
    //     headerShown: false,
    //     tabBarStyle: {
    //       backgroundColor: '#4C1D95',
    //       height: 70,
    //       paddingTop: 8,
    //       paddingBottom: 12,
    //       borderTopWidth: 0,
    //       elevation: 8,
    //       borderTopLeftRadius: 20,
    //       borderTopRightRadius: 20,
    //     },
    //     tabBarActiveTintColor: '#FFFFFF',
    //     tabBarInactiveTintColor: 'rgba(255,255,255,0.6)',
    //   }}
    // >
    //   <Tab.Screen
    //     name="HomeTab"
    //     component={HomeTabContent}
    //     options={{
    //       tabBarLabel: () => null,
    //       tabBarIcon: HomeTabIcon,
    //     }}
    //   />
    //   <Tab.Screen
    //     name="Wellness"
    //     component={WellnessTabScreen}
    //     options={{
    //       tabBarLabel: () => null,
    //       tabBarIcon: WellnessTabIcon,
    //     }}
    //   />
    //   <Tab.Screen
    //     name="CognitiveTasks"
    //     component={CognitiveTasksScreen}
    //     options={{
    //       tabBarLabel: () => null,
    //       tabBarIcon: CognitiveTasksTabIcon,
    //     }}
    //   />
    //   <Tab.Screen
    //     name="Resources"
    //     component={ResourcesScreen}
    //     options={{
    //       tabBarLabel: () => null,
    //       tabBarIcon: ResourcesTabIcon,
    //     }}
    //   />
    // </Tab.Navigator>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  background: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 10,
    paddingHorizontal: 0,
   
    //paddingTop: 20, // Space for overlapping dashboard under header
  },
  dashboardSpacer: {
    height: 10, // Further reduced to move Quick Actions up
  },
  insightsSection: {
    marginTop: 6,
    marginBottom: 8,
    marginHorizontal: 20,
  },
  insightGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  insightCard: {
    width: '48%',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    elevation: 2,
    shadowColor: 'rgba(16, 24, 40, 0.10)',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 12,
    overflow: 'hidden',
  },
  insightCardGreen: {
    backgroundColor: '#ECFDF5',
    borderColor: 'rgba(16, 185, 129, 0.18)',
  },
  insightCardOrange: {
    backgroundColor: '#FFF7ED',
    borderColor: 'rgba(249, 115, 22, 0.20)',
  },
  insightCardBlue: {
    backgroundColor: '#EEF2FF',
    borderColor: 'rgba(79, 70, 229, 0.18)',
  },
  insightCardYellow: {
    backgroundColor: '#FFFBEB',
    borderColor: 'rgba(245, 158, 11, 0.20)',
  },
  insightTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  insightKicker: {
    fontSize: 10,
    fontWeight: '800',
    color: 'rgba(15, 23, 42, 0.55)',
    letterSpacing: 0.4,
  },
  insightIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  insightIconCircleGreen: {
    backgroundColor: 'rgba(16, 185, 129, 0.14)',
  },
  insightIconCircleOrange: {
    backgroundColor: 'rgba(249, 115, 22, 0.14)',
  },
  insightIconCircleBlue: {
    backgroundColor: 'rgba(79, 70, 229, 0.12)',
  },
  insightIconCircleYellow: {
    backgroundColor: 'rgba(245, 158, 11, 0.14)',
  },
  insightIcon: {
    fontSize: 16,
  },
  insightValueRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 6,
  },
  insightValue: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0F172A',
  },
  insightUnit: {
    marginLeft: 3,
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(15, 23, 42, 0.75)',
    paddingBottom: 3,
  },
  insightTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 6,
  },
  insightSub: {
    fontSize: 11,
    fontWeight: '700',
    color: 'rgba(15, 23, 42, 0.62)',
    lineHeight: 16,
  },
  insightTrack: {
    marginTop: 10,
    width: '100%',
    height: 7,
    borderRadius: 999,
    backgroundColor: 'rgba(15, 23, 42, 0.08)',
    overflow: 'hidden',
  },
  insightFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: 'rgba(76, 29, 149, 0.85)',
  },
  progressSection: {
    marginTop: 2,
    marginHorizontal: 20,
    marginBottom: 12,
  },
  progressListCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  progressItem: {
    marginBottom: 12,
  },
  progressItemTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  progressItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 10,
  },
  progressItemEmoji: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: '#F7FAFC',
    textAlign: 'center',
    textAlignVertical: 'center',
    overflow: 'hidden',
    marginRight: 10,
    fontSize: 16,
  },
  progressItemTextWrap: {
    flex: 1,
  },
  progressItemTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1F2937',
  },
  progressItemMeta: {
    marginTop: 3,
    fontSize: 11,
    fontWeight: '700',
    color: '#6B7280',
  },
  progressItemPct: {
    fontSize: 12,
    fontWeight: '900',
    color: '#4C1D95',
  },
  progressTrack: {
    width: '100%',
    height: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(76, 29, 149, 0.10)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#4C1D95',
  },
  headerCard: {
    marginTop: 0,
    marginHorizontal: 0,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    backgroundColor: Colors.primaryLavenderDeep,
    elevation: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    overflow: 'hidden',
  
  },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  headerAccentLeft: {
    position: 'absolute',
    bottom: -10,
    left: -10,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  searchBarWrap: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  searchBar: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 12,
    paddingVertical: Platform.select({ ios: 10, android: 6 }) as number,
  },
  searchInput: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  headerAccentRight: {
    position: 'absolute',
    bottom: -10,
    right: -10,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  topNavRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    //paddingVertical: 16,
  },
  leftNavRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 10,
  },
  brandLogo: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginRight: 8,
  },
  brandWord: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  brandWordLight: {
    fontWeight: '600',
    color: 'rgba(255,255,255,0.9)',
  },
  brandLogoText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    textTransform: 'lowercase',
  },
  navButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navEmoji: {
    fontSize: 18,
    color: '#FFFFFF',
  },
  iconButton: {
    // width: 40,
    // height: 40,
    //borderRadius: 20,
    //backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  profileThumb: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    resizeMode: 'cover',
  },
  rightIconsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandSection: {
    flex: 1,
    alignItems: 'center',
  },
  brandTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  brandSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  greetingSection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  greetingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 20,
    padding: 20,
    marginTop: 10,
  },
  avatarContainer: {
    marginRight: 16,

  },
  avatarCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
  },
  avatarEmoji: {
    fontSize: 28,
    color: '#FFFFFF',
  },
  greetingText: {
    flex: 1,
  },
  greeting: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: "600",
    marginBottom: 4,
  },
  greetingName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  welcomeTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  motivation: {
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
    lineHeight: 20,
  },
  dashboardSection: {
    position: 'absolute',
    top: 300,
    left: 0,
    right: 0,
    zIndex: 10,
    elevation: 15,
    marginHorizontal: 20,
    marginTop: 0,
  },
  dashboardCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D3748',
    marginBottom: 14,
    textAlign: 'center',
  },
  dashboardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D3748',
    
    textAlign: 'center',
  },
  dashboardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  dashboardEmoji: {
    fontSize: 20,
  },
  dashboardImage: {
    width: 56,
    height: 56,
    resizeMode: 'contain',
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  progressCard: {
    alignItems: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 2,
  },
  statCard: {
    alignItems: 'center',
    padding: 10,
    borderRadius: 12,
    backgroundColor: '#F7FAFC',
    minWidth: 80,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: '#2D3748',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#718096',
  },
  quickActionsSection: {
    marginTop: 0,
    marginBottom: 2,
    marginHorizontal: 20,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionHeaderText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D3748',
    marginBottom: 2,
  
   
  },
  linkText: {
    fontSize: 13,
    color: '#6B46C1',
    fontWeight: '700',
  },
  actionsPanelCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e9eaeeff',
    padding: 10,
    marginBottom: 2,
  },
  smallActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  smallActionCard: {
    flexBasis: '48%',
    borderRadius: 12,
    padding: 0,
    marginBottom: 12,
  },
  smallActionCardFull: {
    flexBasis: '100%',
  },
  smallActionGradient: {
    borderRadius: 12,
    padding: 10,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    minHeight: 100,
  },
  smallActionGradientFull: {
    minHeight: 84,
  },
  smallActionIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  smallActionIcon: {
    fontSize: 18,
  },
  smallActionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1F2937',
    includeFontPadding: false,
  },
  smallActionSubtitle: {
    fontSize: 11,
    color: '#4B5563',
    marginTop: 2,
    includeFontPadding: false,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: (width - 60) / 2,
    marginBottom: 16,
    borderRadius: 16,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  actionGradient: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    height: 120,
    borderRadius: 16,
  },
  actionIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '500',
    textAlign: 'center',
  },
  activitySection: {
  marginTop: 2,
    marginHorizontal: 20,
    marginBottom: 80,
  },
  activityCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  activityIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3748',
    marginBottom: 4,
  },
  activitySubtitle: {
    fontSize: 14,
    color: '#718096',
  },
  assessmentSection: {
    marginTop: 40,
    marginHorizontal: 20,
  },
  assessmentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  assessmentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  assessmentIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E9D8FD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  assessmentEmoji: {
    fontSize: 18,
  },
  assessmentTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D3748',
    marginBottom: 2,
  },
  assessmentMeta: {
    fontSize: 12,
    color: '#718096',
  },
  assessmentButton: {
    marginTop: 12,
  },
  assessmentButtonGradient: {
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  assessmentButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  weeklySection: {
    marginTop: 20,
    marginHorizontal: 20,
  },
  weeklyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  barChartRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 120,
  },
  barWrapper: {
    alignItems: 'center',
    width: 28,
  },
  bar: {
    width: 16,
    borderRadius: 8,
    backgroundColor: Colors.primary,
  },
  barLabelText: {
    marginTop: 6,
    fontSize: 10,
    color: '#718096',
  },
  progressFootnote: {
    marginTop: 8,
    fontSize: 12,
    color: '#718096',
    textAlign: 'center',
  },
  infoCardsWrap: {
    marginTop: 12,
  },
  infoCard: {
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  infoCardGreen: {
    backgroundColor: '#F0FFF4',
    borderColor: '#C6F6D5',
  },
  infoCardPurple: {
    backgroundColor: '#F3E8FF',
    borderColor: '#E9D8FD',
  },
  infoIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoEmoji: {
    fontSize: 16,
  },
  infoIconCircleGreenBg: {
    backgroundColor: 'rgba(72,187,120,0.2)',
  },
  infoIconCirclePurpleBg: {
    backgroundColor: 'rgba(124,58,237,0.15)',
  },
  infoTextWrap: {
    flex: 1,
    marginLeft: 12,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2D3748',
    marginBottom: 2,
  },
  infoSubtitle: {
    fontSize: 12,
    color: '#2D3748',
  },
  dotIconContainer: {
    alignItems: 'center',
  },
  dotIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginBottom: 4,
  },
  dotIconActive: {
    backgroundColor: '#FFF',
  },
  dotIconInactive: {
    opacity: 0.8,
    fontWeight: '500',
  },
  dotIconText: {
    color: '#FFF',
    fontSize: 11,
  },
  dotIconTextActive: {
    opacity: 1,
    fontWeight: '700',
  },
  dotIconTextInactive: {
    opacity: 0.8,
    fontWeight: '500',
  },
  draggableBuddyBot: {
    position: 'absolute',
    top: '45%',
    right: 20,
    width: 64,
    height: 64,
    borderRadius: 32,
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    zIndex: 999,
  },
  buddyMascotGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  buddyMascotEmoji: {
    fontSize: 32,
  },
  buddyMascotPulse: {
    position: 'absolute',
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(16, 185, 129, 0.3)',
    top: 0,
    left: 0,
  },
})

export default HomeScreen
