import React, { useEffect, useRef } from "react"
import { Animated, Easing, StyleSheet, Text, TouchableOpacity, View, Image } from "react-native"
import Svg, { Polygon, Rect, Line, Circle } from 'react-native-svg'
import LinearGradient from 'react-native-linear-gradient'
import { useTheme } from '../context/ThemeContext'

export type SideMenuItem = {
  key: string
  label: string
  icon: string
  onPress?: () => void
  active?: boolean
  destructive?: boolean
}

export type SideMenuProps = {
  visible: boolean
  onClose: () => void
  header?: {
    initials?: string
    name: string
    phone?: string
  }
  items: SideMenuItem[]
  embedded?: boolean // when used as Drawer content, avoid backdrop and absolute overlay
}

const CareerIcon: React.FC<{ color?: string; size?: number }> = ({ color = '#4B5563', size = 20 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Polygon points="12,3 2,9 12,15 22,9" fill={color} />
    <Rect x="9" y="12" width="6" height="3.5" fill={color} rx="0.8" />
    <Line x1="22" y1="9" x2="22" y2="14" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <Circle cx="22" cy="15.2" r="1.2" fill={color} />
  </Svg>
)

const SideMenu: React.FC<SideMenuProps> = ({ visible, onClose, header, items, embedded }) => {
  const slideX = useRef(new Animated.Value(0)).current
  const fade = useRef(new Animated.Value(0)).current
  const { isDark, toggleTheme } = useTheme()

  const getIconEmoji = (iconName: string) => {
    const iconMap: { [key: string]: string } = {
      'person': '👤',
      'buddy-safe': '🛡️',
      'progress-report': '📊',
      'assessments': '📋',
      'career-councelling': '🎓',
      'career-counselling': '🎓',
      'buddy-bot': '🤖',
      'resources': '📚',
      'cognitive': '🧠',
      'notifications': '🔔',
      'settings': '⚙️',
      'help-center': '💬',
      'logout': '🔓',
      'travel': '🚗',
      'fee-status': '💳',
      'syllabus': '📖',
      'holidays': '🏖️',
      'co-curricular': '🎭',
      'gallery': '🖼️',
      'downloads': '📥',
    }
    return iconMap[iconName] || '📱'
  }

  

  const renderIcon = (iconName: string, active?: boolean, destructive?: boolean) => {
    if (iconName === 'buddy-bot') {
      return <Image source={require('../assets/images/buddysafeicon.png')} style={styles.menuIconImage} />
    }
    if (iconName === 'career-counselling' || iconName === 'career-councelling') {
      const color = destructive ? '#DC2626' : (active ? '#FFFFFF' : '#4B5563')
      return <CareerIcon color={color} />
    }
    return (
      <Text style={[styles.menuIcon, active && styles.menuIconActive, destructive && styles.menuIconDestructive]}>
        {getIconEmoji(iconName)}
      </Text>
    )
  }

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(slideX, { toValue: 1, duration: 260, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(fade, { toValue: 1, duration: 200, useNativeDriver: true }),
      ]).start()
    } else {
      Animated.parallel([
        Animated.timing(slideX, { toValue: 0, duration: 220, easing: Easing.in(Easing.cubic), useNativeDriver: true }),
        Animated.timing(fade, { toValue: 0, duration: 180, useNativeDriver: true }),
      ]).start()
    }
  }, [visible, slideX, fade])

  const translateX = slideX.interpolate({ inputRange: [0, 1], outputRange: [-300, 0] })

  // Embedded mode: used inside Drawer navigator content; center a card
  if (embedded) {
    return (
      <View style={styles.embeddedContainer}>
        <View style={styles.menuCard}>
          {header && (
            <LinearGradient
              colors={['#6B21A8', '#7C3AED', '#8B5CF6']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.headerBanner}
            >
              <View style={styles.headerAccent} />
              <View style={styles.headerInner}>
                <View style={styles.mainAvatarWrap}>
                  <View style={styles.avatarGlow} />
                  <Image source={require('../assets/images/profile image.jpg')} style={styles.mainAvatar} resizeMode="cover" />
                </View>
                <View style={styles.flex1}>
                  <Text style={styles.headerName}>{header.name}</Text>
                  {header.phone ? <Text style={styles.headerSub}>{header.phone}</Text> : null}
                </View>
              </View>
            </LinearGradient>
          )}
          <View style={styles.menuList}>
            {items.map((item) => (
              <TouchableOpacity
                key={item.key}
                style={[styles.menuItem, item.active && styles.menuItemActive]}
                onPress={() => {
                  item.onPress?.()
                  onClose()
                }}
                activeOpacity={0.7}
              >
                <View style={[styles.menuIconWrapper, item.active && styles.menuIconWrapperActive]}>
                  {renderIcon(item.icon, item.active, item.destructive)}
                </View>
                <Text style={[styles.menuText, item.active && styles.menuTextActive, item.destructive && styles.menuTextDestructive]}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          
          {/* Dark Mode Toggle */}
          {/* <View style={styles.darkModeSection}>
            <TouchableOpacity 
              style={styles.darkModeToggle}
              onPress={toggleTheme}
              activeOpacity={0.7}
            >
              <View style={styles.darkModeLeft}>
                <View style={styles.darkModeIconWrapper}>
                  <Text style={styles.darkModeIcon}>{isDark ? '🌙' : '☀️'}</Text>
                </View>
                <Text style={styles.darkModeText}>{isDark ? 'Dark Mode' : 'Light Mode'}</Text>
              </View>
              <View style={[styles.toggleSwitch, isDark && styles.toggleSwitchActive]}>
                <View style={[styles.toggleThumb, isDark && styles.toggleThumbActive]} />
              </View>
            </TouchableOpacity>
          </View> */}
        </View>
      </View>
    )
  }

  // Overlay mode: used as independent side menu with backdrop
  if (!visible) return null

  return (
    <>
      <Animated.View style={[styles.backdrop, { opacity: fade }]} onTouchEnd={onClose} />
      <View style={styles.overlayContainer}>
        <Animated.View style={[styles.menuCard, { transform: [{ translateX }] }]}> 
          {header && (
            <LinearGradient
              colors={['#6B21A8', '#7C3AED', '#8B5CF6']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.headerBanner}
            >
              <View style={styles.headerAccent} />
              <View style={styles.headerInner}>
                <View style={styles.mainAvatarWrap}>
                  <View style={styles.avatarGlow} />
                  <Image source={require('../assets/images/profile image.jpg')} style={styles.mainAvatar} resizeMode="cover" />
                </View>
                <View style={styles.flex1}>
                  <Text style={styles.headerName}>{header.name}</Text>
                  {header.phone ? <Text style={styles.headerSub}>{header.phone}</Text> : null}
                </View>
              </View>
            </LinearGradient>
          )}

          <View style={styles.menuList}>
            {items.map((item) => (
              <TouchableOpacity
                key={item.key}
                style={[styles.menuItem, item.active && styles.menuItemActive]}
                onPress={() => {
                  item.onPress?.()
                  onClose()
                }}
                activeOpacity={0.7}
              >
                <View style={[styles.menuIconWrapper, item.active && styles.menuIconWrapperActive]}>
                  {renderIcon(item.icon, item.active, item.destructive)}
                </View>
                <Text style={[styles.menuText, item.active && styles.menuTextActive, item.destructive && styles.menuTextDestructive]}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          
          {/* Dark Mode Toggle */}
          <View style={styles.darkModeSection}>
            <TouchableOpacity 
              style={styles.darkModeToggle}
              onPress={toggleTheme}
              activeOpacity={0.7}
            >
              <View style={styles.darkModeLeft}>
                <View style={styles.darkModeIconWrapper}>
                  <Text style={styles.darkModeIcon}>{isDark ? '🌙' : '☀️'}</Text>
                </View>
                <Text style={styles.darkModeText}>{isDark ? 'Dark Mode' : 'Light Mode'}</Text>
              </View>
              <View style={[styles.toggleSwitch, isDark && styles.toggleSwitchActive]}>
                <View style={[styles.toggleThumb, isDark && styles.toggleThumbActive]} />
              </View>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  backdrop: { 
    ...StyleSheet.absoluteFillObject, 
    backgroundColor: 'rgba(0,0,0,0.5)' 
  },
  overlayContainer: { 
    ...StyleSheet.absoluteFillObject, 
    padding: 0, 
    justifyContent: 'center', 
    alignItems: 'flex-start' 
  },
  embeddedContainer: { 
    flex: 1, 
    width: '100%', 
    padding: 0, 
    justifyContent: 'flex-start', 
    alignItems: 'flex-start' 
  },
  menuCard: { 
    width: '85%', 
    height: '100%', 
    backgroundColor: '#FFFFFF', 
    paddingTop: 0, 
    paddingHorizontal: 0, 
    borderTopRightRadius: 32, 
    borderBottomRightRadius: 32, 
    borderTopLeftRadius: 0, 
    borderBottomLeftRadius: 0, 
    elevation: 16, 
    shadowColor: '#000', 
    shadowOpacity: 0.25, 
    shadowRadius: 20, 
    shadowOffset: { width: 4, height: 0 },
    overflow: 'hidden' 
  },
  headerBanner: { 
    height: 180, 
    justifyContent: 'flex-end',
    position: 'relative',
    overflow: 'hidden',
  },
  headerAccent: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  headerInner: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 20,
    paddingBottom: 24,
  },
  mainAvatarWrap: { 
    width: 64, 
    height: 64, 
    borderRadius: 32, 
    overflow: 'hidden', 
    borderWidth: 3, 
    borderColor: '#fff', 
    marginRight: 14,
    position: 'relative',
  },
  avatarGlow: {
    position: 'absolute',
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255,255,255,0.3)',
    top: -3,
    left: -3,
  },
  mainAvatar: { 
    width: '100%', 
    height: '100%' 
  },
  headerName: { 
    color: '#FFFFFF', 
    fontWeight: '800',
    fontSize: 18,
    marginBottom: 2,
  },
  headerSub: { 
    color: 'rgba(255,255,255,0.9)', 
    fontSize: 13, 
    fontWeight: '500',
  },
  menuList: { 
    paddingVertical: 20,
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  menuItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingVertical: 12, 
    paddingHorizontal: 14,
    borderRadius: 10, 
    marginBottom: 4,
    position: 'relative',
  },
  menuItemActive: { 
    backgroundColor: '#7C3AED',
  },
  menuIconWrapper: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  menuIconWrapperActive: {
    // No background for active state
  },
  menuIcon: { 
    fontSize: 18,
    color: '#4B5563',
  },
  menuIconImage: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  menuIconActive: {
    color: '#FFFFFF',
  },
  menuIconDestructive: {
    color: '#DC2626',
  },
  menuText: { 
    color: '#374151', 
    fontSize: 15,
    fontWeight: '500',
    flex: 1,
  },
  menuTextActive: { 
    color: '#FFFFFF', 
    fontWeight: '600' 
  },
  menuTextDestructive: { 
    color: '#DC2626', 
    fontWeight: '600' 
  },
  darkModeSection: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#F9FAFB',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  darkModeToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
  },
  darkModeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  darkModeIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  darkModeIcon: {
    fontSize: 18,
  },
  darkModeText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
  },
  toggleSwitch: {
    width: 48,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#D1D5DB',
    padding: 2,
    justifyContent: 'center',
  },
  toggleSwitchActive: {
    backgroundColor: '#7C3AED',
  },
  toggleThumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  toggleThumbActive: {
    transform: [{ translateX: 20 }],
  },
  flex1: { flex: 1 },
})

export default SideMenu
