import React, { useMemo, useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  Image,
  ImageBackground, 
  FlatList, 
  Platform, 
  Animated, 
  NativeSyntheticEvent, 
  NativeScrollEvent,
  StatusBar
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import ColoredHeader from '../../components/ColoredHeader';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons'
import { Colors } from '../../theme/colors';
import { resourcesData } from './resourcesData'
import type { ResourceItem } from './resourcesData'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { ResourcesStackParamList } from '../../navigation/ResourcesStack'
//import { useBottomTabBarScrollHandler } from '../../context/TabBarVisibilityContext'

type Nav = NativeStackNavigationProp<ResourcesStackParamList>

type ResourceCardProps = {
  item: ResourceItem;
  onPress: () => void;
};

const LIST_PADDING = 16
const LIST_GAP = 12
const THUMB_SIZE = 76

const HEADER_BG = Colors.primary // Using primary color as header background

const resources = resourcesData

const CATEGORY_STYLES: Record<
  'All' | 'Mind' | 'Sleep' | 'Energy' | 'Calm',
  { bg: string; border: string; fg: string; iconBg: string }
> = {
  All: { bg: '#E6F6FF', border: '#A5E5FF', fg: HEADER_BG, iconBg: '#FFFFFF' },
  Mind: { bg: '#F3E8FF', border: '#D8B4FE', fg: '#6D28D9', iconBg: '#FFFFFF' },
  Sleep: { bg: '#E0F2FE', border: '#7DD3FC', fg: '#0369A1', iconBg: '#FFFFFF' },
  Energy: { bg: '#FEF3C7', border: '#FCD34D', fg: '#B45309', iconBg: '#FFFFFF' },
  Calm: { bg: '#DCFCE7', border: '#86EFAC', fg: '#166534', iconBg: '#FFFFFF' },
}

const estimateReadMinutes = (item: ResourceItem) => {
  const bulletsText = item.sections
    .flatMap(s => s.bullets)
    .join(' ')

  const text = `${item.title} ${item.description} ${bulletsText}`
  const words = text.trim().split(/\s+/).filter(Boolean).length
  const minutes = Math.max(2, Math.round(words / 160))
  return minutes
}

const ResourceCard: React.FC<ResourceCardProps> = ({ item, onPress }) => (
  <TouchableOpacity 
    style={styles.card}
    activeOpacity={0.9}
    onPress={onPress}
  >
    <ImageBackground
      source={item.image}
      style={styles.thumb}
      imageStyle={styles.thumbImage}
    >
      <LinearGradient colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.28)']} style={styles.thumbOverlay} />
    </ImageBackground>
    <View style={styles.cardBody}>
      <Text style={styles.cardTitle} numberOfLines={1} ellipsizeMode="tail">{item.title}</Text>
      <Text style={styles.cardDescription} numberOfLines={2} ellipsizeMode="tail">{item.description}</Text>
      <View style={styles.metaRow}>
        <View style={styles.categoryPill}>
          <Text style={styles.categoryPillText}>{item.category}</Text>
        </View>
        <Text style={styles.metaText}>{`Guide • ${estimateReadMinutes(item)} min`}</Text>
      </View>
    </View>
  </TouchableOpacity>
);

const ResourcesScreen = () => {
  const navigation = useNavigation<Nav>()
  const [activeCategory, setActiveCategory] = useState<'All' | 'Mind' | 'Sleep' | 'Energy' | 'Calm'>('All');
  //const { onScroll, scrollEventThrottle } = useBottomTabBarScrollHandler();
  const scrollY = useRef(new Animated.Value(0)).current;
  const categories = [
    { id: 'All', label: 'All', iconName: 'star' },
    { id: 'Mind', label: 'Mind', iconName: 'bulb' },
    { id: 'Sleep', label: 'Sleep', iconName: 'moon' },
    { id: 'Energy', label: 'Energy', iconName: 'flash' },
    { id: 'Calm', label: 'Calm', iconName: 'leaf' },
  ] as const;
  const filtered = useMemo(() => {
    if (activeCategory === 'All') return resources;
    if (activeCategory === 'Mind') {
      return resources.filter(r => r.category === 'Mind' || r.category === 'Focus' || r.category === 'Habits');
    }
    return resources.filter(r => r.category === (activeCategory as any));
  }, [activeCategory]);

  const insets = useSafeAreaInsets();

  // Set status bar color for Android
  useEffect(() => {
    if (Platform.OS === 'android') {
      StatusBar.setBackgroundColor(Colors.blue, true);
      StatusBar.setBarStyle('light-content');
      StatusBar.setTranslucent(false);
    }
  }, []);

 return (
     <SafeAreaView style={styles.container} edges={['bottom']}>
       <StatusBar barStyle="light-content" backgroundColor={Colors.primary} translucent={true} />
       <LinearGradient 
         colors={[Colors.blue, Colors.blue]} 
         style={[styles.header, { paddingTop: insets.top + 10 }]}
       >
         <View style={styles.headerTopRow}>
           <TouchableOpacity 
             style={styles.backBtn} 
             activeOpacity={0.85} 
             onPress={() => navigation.goBack()}
           >
             <Icon name="chevron-back" size={20} color="#FFF" />
           </TouchableOpacity>
           <Text style={styles.headerTitle}>Resources</Text>
           <View style={styles.headerRight}>
             <View style={styles.notificationContainer}>
               <TouchableOpacity style={styles.headerIconBtn} activeOpacity={0.8}>
                 <Icon name="notifications-outline" size={20} color={Colors.white} />
                 <View style={styles.notificationBadge} />
               </TouchableOpacity>
             </View>
             <TouchableOpacity style={styles.headerAvatar}>
               <Image 
                 source={require('../../assets/images/profile image.jpg')}
                 style={styles.profileImage}
                 resizeMode="cover"
               />
             </TouchableOpacity>
           </View>
         </View>
           </LinearGradient>
            <TouchableOpacity style={styles.headerAvatar}>
             
            </TouchableOpacity>
          <View style={styles.navOuter}>
        <View style={styles.pillsContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.pillsRow}
          >
            {categories.map((c) => {
              const active = activeCategory === (c.id as any)
              const activeStyle = CATEGORY_STYLES[c.id]
              return (
                <TouchableOpacity
                  key={c.id}
                  style={[
                    styles.pill,
                    active && styles.pillActive,
                    active && { backgroundColor: activeStyle.bg, borderColor: activeStyle.border },
                  ]}
                  onPress={() => setActiveCategory(c.id as any)}
                  activeOpacity={0.85}
                >
                  <View
                    style={[
                      styles.pillIconWrap,
                      active && styles.pillIconWrapActive,
                      active && { backgroundColor: activeStyle.iconBg },
                    ]}
                  >
                    <Icon name={c.iconName} size={16} color={active ? activeStyle.fg : Colors.textSecondary} />
                  </View>
                  <Text style={[styles.pillLabel, active && styles.pillLabelActive, active && { color: activeStyle.fg }]}>{c.label}</Text>
                </TouchableOpacity>
              )
            })}
          </ScrollView>
        </View>
      </View>

      {/* Resources Grid */}
      <Animated.FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        // onScroll={onScroll}
        // scrollEventThrottle={scrollEventThrottle}
        renderItem={({ item }) => (
          <ResourceCard
            item={item}
            onPress={() => {
              if (item.id === 'stress') {
                navigation.navigate('StressManagement')
             } else if (item.id === 'sleep') {
                navigation.navigate('SleepRelaxation')
              } else if (item.id === 'healthy-mind') {
                navigation.navigate('HealthyMindHabits')
              } else if (item.id === 'focus-study') {
                navigation.navigate('FocusStudySkills')
              } else if (item.id === 'peer-support-sharing') {
                navigation.navigate('PeerSupportSharing')
              } else if (item.id === 'digital-wellness') {
                navigation.navigate('DigitalWellness')
              } else if (item.id === 'growth-mindset-motivation') {
                navigation.navigate('GrowthMindsetMotivation')
              } else if (item.id === 'values-and-citizenship-education') {
                navigation.navigate('ValuesCitizenshipEducation')
              } else if (item.id === 'physical-wellness-nutrition') {
                navigation.navigate('PhysicalWellnessNutrition')
              } else if (item.id === 'when-to-ask-for-help') {
                navigation.navigate('WhenToAskForHelp') 
              } else {
                navigation.navigate('ResourceDetail', { id: item.id })
              }
            }}
          />
        )}
        contentContainerStyle={styles.resourcesList}
        showsVerticalScrollIndicator={false}
      />
      </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.blue,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: Colors.white,
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  notificationContainer: {
    position: 'relative',
  },
  headerIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF3B30',
  },
  headerAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.7)',
    overflow: 'hidden',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  headerBar: {
    backgroundColor: Colors.blue,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  headerTitleText: {
    color: Colors.white,
    fontSize: 20,
    fontWeight: '700',
    paddingTop: 12,
    paddingBottom: 4,
    marginBottom: 8,
  },
  
  
  headerIcon: { 
    color: Colors.white, 
    fontSize: 18 
  },
  
  notificationIcon: { 
    color: Colors.white, 
    fontSize: 22,
    lineHeight: 34,
  },
  navOuter: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 6,
  },
  pillsContainer: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    paddingVertical: 9,
    paddingHorizontal: 10,
    marginTop: -35,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  pillsRow: {
    gap: 10,
    paddingRight: 6,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#EEF2F7',
    borderWidth: 1,
    borderColor: '#EEF2F7',
  },
  pillActive: {
    backgroundColor: HEADER_BG,
  },
  pillIconWrap: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.7)',
    marginRight: 8,
  },
  pillIconWrapActive: {
    backgroundColor: 'rgba(255,255,255,0.90)',
  },
  pillLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#111827',
  },
  pillLabelActive: {
    color: Colors.white,
  },

  resourcesList: { 
    paddingHorizontal: LIST_PADDING, 
    paddingTop: 5, 
    paddingBottom: 50, // Increased bottom padding to add more space above the navigation bar
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 10, // Increased space between cards
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  thumb: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#F3F4F6',
  },
  thumbImage: {
    resizeMode: 'cover',
  },
  thumbOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  cardBody: {
    flex: 1,
    marginLeft: 12,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 2,
    lineHeight: 20,
  },
  cardDescription: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 18,
    fontWeight: '400',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  categoryPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(86,204,242,0.16)',
    marginRight: 10,
  },
  categoryPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: HEADER_BG,
  },
  metaText: {
    fontSize: 10,
    color: '#9CA3AF',
  },
});

export default ResourcesScreen;
