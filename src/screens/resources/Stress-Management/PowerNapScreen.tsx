import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Easing, Vibration, SafeAreaView, Dimensions, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors } from '../../../theme/colors';

const { width } = Dimensions.get('window');

const NAP_TIMES = [
  { minutes: 10, label: '10 min', description: 'Quick refresh' },
  { minutes: 20, label: '20 min', description: 'Energy boost' },
  { minutes: 30, label: '30 min', description: 'Full recharge' },
];

const PowerNapScreen = ({ navigation }: any) => {
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [selectedTime, setSelectedTime] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    return () => {
      // Clean up any running timers when component unmounts
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  const startNap = (minutes: number) => {
    setSelectedTime(minutes);
    setTimeLeft(minutes * 60);
    setIsActive(true);
    
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          handleComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopNap = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsActive(false);
    setTimeLeft(0);
  };

  const handleBackPress = () => {
    // Clear any running timers
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    
    // Add fade out animation before navigating back
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      // Use navigation.pop() instead of goBack()
      navigation.pop();
    });
  };

  const handleComplete = () => {
    // Vibrate for feedback
    Vibration.vibrate([0, 500, 200, 500]);
    
    // Show completion animation
    Animated.sequence([
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1.1,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0.8,
          duration: 200,
          useNativeDriver: true,
        })
      ]),
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        })
      ])
    ]).start();
    
    setIsComplete(true);
  };

  const resetNap = () => {
    setIsComplete(false);
    setIsActive(false);
    setTimeLeft(0);
    scaleAnim.setValue(1);
    fadeAnim.setValue(1);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = selectedTime > 0 ? (timeLeft / (selectedTime * 60)) * 100 : 0;

  // Set navigation options
  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={handleBackPress}
          activeOpacity={0.7}
        >
          <Icon name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
      ),
      headerTitle: 'Power Nap',
      headerTitleAlign: 'center',
      headerStyle: {
        backgroundColor: Colors.primary,
      },
      headerTintColor: '#FFF',
    });
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View 
        style={[
          styles.container,
          { opacity: fadeAnim, flex: 1 }
        ]}
      >
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {!isActive && !isComplete ? (
            <View style={styles.selectionContainer}>
              <Text style={styles.title}>Select Nap Time</Text>
              <Text style={styles.subtitle}>Wake up refreshed and energized</Text>
              
              <View style={styles.timeOptions}>
                {NAP_TIMES.map((time, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.timeOption,
                      { backgroundColor: Colors.primary + '10', borderColor: Colors.primary }
                    ]}
                    onPress={() => startNap(time.minutes)}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.timeLabel, { color: Colors.primary }]}>{time.label}</Text>
                    <Text style={styles.timeDescription}>{time.description}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              
              <View style={styles.tipBox}>
                <Icon name="information-circle" size={20} color={Colors.primary} />
                <Text style={styles.tipText}>
                  A 20-minute nap can improve alertness and performance without leaving you feeling groggy.
                </Text>
              </View>
            </View>
          ) : isComplete ? (
            <Animated.View 
              style={[
                styles.completeContainer,
                { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }
              ]}
            >
              <View style={styles.completeIcon}>
                <Icon name="checkmark-done" size={60} color="#27AE60" />
              </View>
              <Text style={styles.completeTitle}>Time's Up!</Text>
              <Text style={styles.completeSubtitle}>
                Your {selectedTime}-minute power nap is complete.
                You should feel refreshed and re-energized!
              </Text>
              
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => navigation.goBack()}
              >
                <Text style={styles.actionButtonText}>Done</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.actionButton, styles.secondaryButton]}
                onPress={resetNap}
              >
                <Text style={[styles.actionButtonText, { color: Colors.primary }]}>
                  Start New Nap
                </Text>
              </TouchableOpacity>
            </Animated.View>
          ) : (
            <View style={styles.timerContainer}>
              <Text style={styles.timerTitle}>Power Nap in Progress</Text>
              <Text style={styles.timerSubtitle}>Relax and breathe deeply</Text>
              
              <View style={styles.timerCircle}>
                <View style={styles.timerBackground} />
                <View 
                  style={[
                    styles.timerProgress,
                    { 
                      height: `${progress}%`,
                      backgroundColor: Colors.primary,
                    }
                  ]}
                />
                <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
              </View>
              
              <Text style={styles.timeLeftText}>
                {Math.ceil(timeLeft / 60)} minutes remaining
              </Text>
              
              <TouchableOpacity 
                style={styles.stopButton}
                onPress={stopNap}
              >
                <Icon name="stop-circle-outline" size={24} color="#E74C3C" />
                <Text style={styles.stopButtonText}>Stop Nap</Text>
              </TouchableOpacity>
              
              <View style={styles.tipBox}>
                <Icon name="moon-outline" size={18} color={Colors.primary} />
                <Text style={styles.tipText}>
                  Find a quiet, comfortable place. Close your eyes and focus on your breathing.
                </Text>
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  // Header styles removed as we're using the navigation header
  backButton: {
    marginLeft: 16,
    padding: 8,
  },
  // Header title styles removed as they're now handled by navigation options
  content: {
    flex: 1,
    padding: 20,
  },
  selectionContainer: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 40,
    textAlign: 'center',
  },
  timeOptions: {
    width: '100%',
    marginBottom: 30,
  },
  timeOption: {
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    alignItems: 'center',
  },
  timeLabel: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  timeDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  tipBox: {
    flexDirection: 'row',
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 12,
    marginTop: 'auto',
    width: '100%',
    alignItems: 'flex-start',
  },
  tipText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 14,
    color: '#0D47A1',
    lineHeight: 20,
  },
  timerContainer: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 20,
  },
  timerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  timerSubtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 40,
  },
  timerCircle: {
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  timerBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#F5F5F5',
  },
  timerProgress: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  timerText: {
    fontSize: 42,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  timeLeftText: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 30,
  },
  stopButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    backgroundColor: '#FFEBEE',
    marginBottom: 30,
  },
  stopButtonText: {
    color: '#E74C3C',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  completeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  completeIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  completeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 10,
    textAlign: 'center',
  },
  completeSubtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  actionButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 8,
    marginBottom: 15,
    width: '100%',
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: Colors.primary,
  },
});

export default PowerNapScreen;
