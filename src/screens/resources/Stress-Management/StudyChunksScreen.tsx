import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Easing, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../../theme/colors';
import Icon from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');
const CIRCLE_SIZE = width * 0.7;

const STUDY_CHUNKS = [
  { id: 1, duration: 25 * 60, label: 'Focus', color: Colors.primaryLavender, type: 'focus' },
  { id: 2, duration: 5 * 60, label: 'Short Break', color: Colors.teal, type: 'short-break' },
  { id: 3, duration: 25 * 60, label: 'Focus', color: Colors.primaryLavender, type: 'focus' },
  { id: 4, duration: 5 * 60, label: 'Short Break', color: Colors.teal, type: 'short-break' },
  { id: 5, duration: 25 * 60, label: 'Focus', color: Colors.primaryLavender, type: 'focus' },
  { id: 6, duration: 15 * 60, label: 'Long Break', color: Colors.orange, type: 'long-break' },
];

const StudyChunksScreen = () => {
  const [isActive, setIsActive] = useState(false);
  const [currentChunk, setCurrentChunk] = useState(0);
  const [timeLeft, setTimeLeft] = useState(STUDY_CHUNKS[0].duration);
  const [isComplete, setIsComplete] = useState(false);
  const navigation = useNavigation();
  const progress = useRef(new Animated.Value(0)).current;
  
  const current = STUDY_CHUNKS[currentChunk];
  const totalChunks = STUDY_CHUNKS.length;
  
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    
    if (isActive && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      if (currentChunk < totalChunks - 1) {
        // Move to next chunk
        setCurrentChunk(prev => prev + 1);
        setTimeLeft(STUDY_CHUNKS[currentChunk + 1].duration);
      } else {
        // All chunks complete
        setIsComplete(true);
        setIsActive(false);
      }
    }
    
    return () => clearInterval(timer);
  }, [isActive, timeLeft, currentChunk, totalChunks]);
  
  useEffect(() => {
    // Reset time when chunk changes
    setTimeLeft(current.duration);
    
    // Reset animation
    progress.setValue(0);
    
    // Animate progress circle
    if (isActive) {
      Animated.timing(progress, {
        toValue: 1,
        duration: current.duration * 1000,
        useNativeDriver: false,
        easing: Easing.linear,
      }).start();
    }
  }, [currentChunk, current.duration, isActive]);
  
  const handleStartPause = () => {
    if (isComplete) {
      // Reset everything if completed
      setCurrentChunk(0);
      setTimeLeft(STUDY_CHUNKS[0].duration);
      setIsComplete(false);
    }
    setIsActive(!isActive);
  };
  
  const handleSkip = () => {
    if (currentChunk < totalChunks - 1) {
      setCurrentChunk(prev => prev + 1);
      setTimeLeft(STUDY_CHUNKS[currentChunk + 1].duration);
    }
  };
  
  const progressPercent = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });
  
  const rotation = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });
  
  const opacity = progress.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 0.5, 0],
  });
  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Study Chunks</Text>
        <Text style={styles.subtitle}>Pomodoro Technique</Text>
      </View>
      
      <View style={styles.progressContainer}>
        {STUDY_CHUNKS.map((chunk, index) => (
          <View 
            key={chunk.id} 
            style={[
              styles.progressDot, 
              index === currentChunk && styles.progressDotActive,
              index < currentChunk && styles.progressDotCompleted,
              { backgroundColor: chunk.color }
            ]} 
          />
        ))}
      </View>
      
      <View style={styles.circleContainer}>
        <View style={[styles.circle, { borderColor: current.color }]}>
          <Text style={[styles.timeText, { color: current.color }]}>
            {`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`}
          </Text>
          <Text style={[styles.phaseText, { color: current.color }]}>
            {current.label}
          </Text>
          <Text style={styles.cycleText}>
            {`${currentChunk + 1} of ${totalChunks}`}
          </Text>
        </View>
      </View>
      
      <View style={styles.controls}>
        <TouchableOpacity 
          style={[styles.controlButton, styles.skipButton]} 
          onPress={handleSkip}
          disabled={currentChunk === totalChunks - 1}
        >
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.controlButton, styles.mainButton, { backgroundColor: current.color }]} 
          onPress={handleStartPause}
        >
          <Text style={styles.buttonText}>
            {isComplete ? 'Start Over' : isActive ? 'Pause' : 'Start'}
          </Text>
        </TouchableOpacity>
      </View>
      
      <TouchableOpacity 
        style={styles.closeButton}
        onPress={() => navigation.goBack()}
      >
        <Icon name="close" size={24} color={Colors.textSecondary} />
      </TouchableOpacity>
    </SafeAreaView>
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
    marginBottom: 20,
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
  progressContainer: {
    flexDirection: 'row',
    marginBottom: 30,
    justifyContent: 'center',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
  },
  progressDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginHorizontal: 4,
    marginVertical: 4,
    opacity: 0.3,
  },
  progressDotActive: {
    transform: [{ scale: 1.3 }],
    opacity: 1,
  },
  progressDotCompleted: {
    opacity: 0.7,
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
    borderWidth: 8,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  timeText: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  phaseText: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
  },
  cycleText: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingHorizontal: 40,
  },
  controlButton: {
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 30,
    marginHorizontal: 10,
    minWidth: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainButton: {
    backgroundColor: Colors.primaryLavender,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  skipButton: {
    borderWidth: 1,
    borderColor: Colors.textSecondary,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  skipText: {
    color: Colors.textSecondary,
    fontSize: 16,
    fontWeight: '500',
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

export default StudyChunksScreen;
