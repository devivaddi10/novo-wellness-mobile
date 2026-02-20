import React, { useRef, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Animated,
  PanResponder,
  Dimensions,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const BUTTON_SIZE = 60;

const FloatingBuddyBot = () => {
  const navigation = useNavigation();

  // Determine current active route (traverse nested navigators)
  const getActiveRouteName = (): string | null => {
    try {
      const state = (navigation as any)?.getState?.();
      const dive = (s: any): string | null => {
        if (!s) return null;
        const r = s.routes?.[s.index ?? 0];
        if (!r) return null;
        return r.state ? dive(r.state) : r.name;
      };
      return dive(state);
    } catch {
      return null;
    }
  };
  const activeRoute = getActiveRouteName();
  const shouldHide = activeRoute === 'BuddyBot' || activeRoute === 'BuddyBotTab';
  
  // Position state
  const pan = useRef(
    new Animated.ValueXY({
      x: SCREEN_WIDTH - BUTTON_SIZE - 20,
      y: SCREEN_HEIGHT - BUTTON_SIZE - 100,
    })
  ).current;

  // Pulse animation
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    );
    pulseAnimation.start();
    return () => pulseAnimation.stop();
  }, [pulseAnim]);

  // Pan responder for dragging
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        pan.setOffset({
          x: (pan.x as any)._value,
          y: (pan.y as any)._value,
        });
        pan.setValue({ x: 0, y: 0 });
      },
      onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: (_, gesture) => {
        pan.flattenOffset();
        
        // Snap to edges
        const currentX = (pan.x as any)._value;
        const currentY = (pan.y as any)._value;
        
        let finalX = currentX;
        let finalY = currentY;

        // Snap to left or right edge
        if (currentX < SCREEN_WIDTH / 2) {
          finalX = 20;
        } else {
          finalX = SCREEN_WIDTH - BUTTON_SIZE - 20;
        }

        // Keep within vertical bounds
        if (currentY < 50) {
          finalY = 50;
        } else if (currentY > SCREEN_HEIGHT - BUTTON_SIZE - 50) {
          finalY = SCREEN_HEIGHT - BUTTON_SIZE - 100;
        }

        Animated.spring(pan, {
          toValue: { x: finalX, y: finalY },
          useNativeDriver: false,
          friction: 7,
        }).start();

        // If it was a tap (not a drag), navigate
        if (Math.abs(gesture.dx) < 5 && Math.abs(gesture.dy) < 5) {
          // Navigate to nested Drawer route via Main stack screen to work from any context
          (navigation as any).navigate('Main', { screen: 'BuddySafe' })
        }
      },
    })
  ).current;

  if (shouldHide) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [
            { translateX: pan.x },
            { translateY: pan.y },
          ],
        },
      ]}
      {...panResponder.panHandlers}
    >
      <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={() => (navigation as any).navigate('Main', { screen: 'BuddySafe' })}
        >
          <View style={styles.iconContainer}>
            <Image 
              source={require('../assets/images/buddysafeicon.png')}
              style={styles.icon}
              resizeMode="contain"
            />
          </View>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    zIndex: 9999,
  },
  button: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    backgroundColor: 'transparent',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 52,
    height: 52,
  },
});

export default FloatingBuddyBot;
