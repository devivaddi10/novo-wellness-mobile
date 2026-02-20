import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Easing, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../theme/colors';
import Icon from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');
const CIRCLE_SIZE = width * 0.7;

type Phase = 'inhale' | 'hold' | 'exhale' | 'rest';

const BreathingExerciseScreen = () => {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<Phase>('inhale');
  const [cycleCount, setCycleCount] = useState(0);
  const navigation = useNavigation();
  const [timeLeft, setTimeLeft] = useState(4);
  
  const scaleAnim = useRef<Animated.Value>(new Animated.Value(0.5)).current;
  const opacityAnim = useRef<Animated.Value>(new Animated.Value(0.2)).current;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const getPhaseConfig = (currentPhase: Phase) => {
    switch (currentPhase) {
      case 'inhale':
        return { duration: 4000, next: 'hold', text: 'Breathe In', count: 4 };
      case 'hold':
        return { duration: 7000, next: 'exhale', text: 'Hold', count: 7 };
      case 'exhale':
        return { duration: 8000, next: 'rest', text: 'Breathe Out', count: 8 };
      case 'rest':
        return { duration: 4000, next: 'inhale', text: 'Rest', count: 4 };
    }
  };

  const startBreathing = () => {
    if (!isActive) {
      // Reset everything when starting fresh
      resetAnimation();
      setIsActive(true);
      // Small delay to ensure state is updated
      setTimeout(() => {
        startPhase('inhale');
      }, 100);
    } else {
      // Stop the exercise
      setIsActive(false);
      resetAnimation();
    }
  };

  const startPhase = (nextPhase: Phase) => {
    const config = getPhaseConfig(nextPhase);
    
    // Update phase and reset timer
    setPhase(nextPhase);
    setTimeLeft(config.count);

    // Clear any existing animations and intervals
    scaleAnim.stopAnimation();
    opacityAnim.stopAnimation();
    
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
      countdownRef.current = null;
    }

    // Set initial animation values
    const initialScale = nextPhase === 'inhale' ? 0.5 : 1;
    const targetScale = nextPhase === 'inhale' || nextPhase === 'hold' ? 1 : 0.5;
    const targetOpacity = nextPhase === 'exhale' || nextPhase === 'rest' ? 0.2 : 1;
    
    scaleAnim.setValue(initialScale);
    opacityAnim.setValue(nextPhase === 'inhale' ? 0.2 : 1);

    // Start countdown
    let count = config.count;
    setTimeLeft(count);
    
    countdownRef.current = setInterval(() => {
      count--;
      if (count >= 0) {
        setTimeLeft(count);
      } else {
        if (countdownRef.current) {
          clearInterval(countdownRef.current);
          countdownRef.current = null;
        }
      }
    }, 1000);

    // Start animations
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: targetScale,
        duration: config.duration,
        useNativeDriver: true,
        easing: Easing.inOut(Easing.ease)
      }),
      Animated.timing(opacityAnim, {
        toValue: targetOpacity,
        duration: config.duration,
        useNativeDriver: true,
        easing: Easing.inOut(Easing.ease)
      })
    ]).start(({ finished }) => {
      if (!finished) return;
      
      if (countdownRef.current) {
        clearInterval(countdownRef.current);
        countdownRef.current = null;
      }
      
      if (isActive) {
        if (nextPhase === 'rest') {
          const newCycleCount = cycleCount + 1;
          setCycleCount(newCycleCount);
          
          if (newCycleCount > 2) { // Complete after 3 cycles (0, 1, 2)
            resetAnimation();
            setIsActive(false);
            return;
          }
        }
        
        // Move to next phase
        startPhase(config.next as Phase);
      }
    });
  };

  const resetAnimation = () => {
    // Stop all animations
    scaleAnim.stopAnimation();
    opacityAnim.stopAnimation();
    
    // Reset animation values
    scaleAnim.setValue(0.5);
    opacityAnim.setValue(0.2);
    
    // Reset state
    setPhase('inhale');
    setTimeLeft(4);
    setCycleCount(0);
    
    // Clear any running intervals
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
      countdownRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (countdownRef.current) {
        clearInterval(countdownRef.current);
        countdownRef.current = null;
      }
    };
  }, []);

  const getPhaseInstructions = () => {
    switch (phase) {
      case 'inhale':
        return 'Breathe in through your nose';
      case 'hold':
        return 'Hold your breath';
      case 'exhale':
        return 'Breathe out through your mouth';
      case 'rest':
        return 'Rest before next breath';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Deep Breathing</Text>
        <Text style={styles.subtitle}>4-7-8 Breathing Exercise</Text>
      </View>

      <View style={styles.circleContainer}>
        <Animated.View 
          style={[
            styles.circle,
            {
              transform: [{ scale: scaleAnim }],
              opacity: opacityAnim,
              backgroundColor: Colors.primaryLavender,
            },
          ]}
        >
          <Text style={styles.phaseText}>
            {getPhaseConfig(phase).text}
          </Text>
          <Text style={styles.timeText}>
            {timeLeft}s
          </Text>
        </Animated.View>
      </View>

      <Text style={styles.instructions}>
        {getPhaseInstructions()}
      </Text>

      <View style={styles.progressContainer}>
        {[0, 1, 2].map((i) => (
          <View 
            key={i} 
            style={[
              styles.progressDot, 
              i < cycleCount && styles.progressDotActive
            ]} 
          />
        ))}
      </View>

      <TouchableOpacity 
        style={styles.button} 
        onPress={startBreathing}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>
          {isActive ? 'Stop' : 'Start Breathing'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.closeButton}
        onPress={() => navigation.goBack()}
      >
        <Icon name="close" size={24} color={Colors.textSecondary} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  circleContainer: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  circle: {
    width: '100%',
    height: '100%',
    borderRadius: CIRCLE_SIZE / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  phaseText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  timeText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
  },
  instructions: {
    fontSize: 18,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  progressContainer: {
    flexDirection: 'row',
    marginBottom: 40,
  },
  progressDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 5,
  },
  progressDotActive: {
    backgroundColor: Colors.primaryLavender,
  },
  button: {
    backgroundColor: Colors.primaryLavender,
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,
    width: '80%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default BreathingExerciseScreen;
