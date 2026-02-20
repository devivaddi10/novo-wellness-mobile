import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors } from '../../../theme/colors';

const { width } = Dimensions.get('window');

const EXERCISES = [
  {
    id: 'box-breathing',
    title: 'Box Breathing',
    description: 'A simple technique to reduce stress and improve focus',
    duration: '2 min',
    steps: [
      { text: 'Breathe in for 4 seconds', duration: 4 },
      { text: 'Hold your breath for 4 seconds', duration: 4 },
      { text: 'Exhale slowly for 4 seconds', duration: 4 },
      { text: 'Hold for 4 seconds', duration: 4 },
    ],
    icon: 'cube-outline',
    color: '#4C9BFF',
  },
  {
    id: 'grounding',
    title: '5-4-3-2-1 Grounding',
    description: 'A technique to bring you back to the present moment',
    duration: '3 min',
    steps: [
      { text: '5 things you can see around you', duration: 5 },
      { text: '4 things you can touch', duration: 5 },
      { text: '3 things you can hear', duration: 5 },
      { text: '2 things you can smell', duration: 5 },
      { text: '1 thing you can taste', duration: 5 },
    ],
    icon: 'earth-outline',
    color: '#6C5CE7',
  },
  {
    id: 'stretching',
    title: 'Quick Stretches',
    description: 'Release tension with these simple stretches',
    duration: '4 min',
    steps: [
      { text: 'Neck rolls - 30 seconds each direction', duration: 30 },
      { text: 'Shoulder rolls - 30 seconds forward and back', duration: 30 },
      { text: 'Seated forward fold - hold for 30 seconds', duration: 30 },
      { text: 'Seated spinal twist - 30 seconds each side', duration: 30 },
    ],
    icon: 'body-outline',
    color: '#00B894',
  },
];

const QuickExerciseScreen = ({ navigation }: any) => {
  const [selectedExercise, setSelectedExercise] = useState<any>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let interval: ReturnType<typeof setTimeout> | null = null;
    
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      if (selectedExercise && currentStep < selectedExercise.steps.length - 1) {
        setCurrentStep(currentStep + 1);
        setTimeLeft(selectedExercise.steps[currentStep + 1].duration);
      } else if (selectedExercise && currentStep === selectedExercise.steps.length - 1) {
        setIsActive(false);
        setIsComplete(true);
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, currentStep, selectedExercise]);

  const startExercise = (exercise: any) => {
    setSelectedExercise(exercise);
    setCurrentStep(0);
    setTimeLeft(exercise.steps[0].duration);
    setIsActive(true);
    setIsComplete(false);
  };

  const resetExercise = () => {
    setSelectedExercise(null);
    setIsActive(false);
    setCurrentStep(0);
    setTimeLeft(0);
    setIsComplete(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const renderExerciseList = () => (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Icon name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Quick Exercises</Text>
        <View style={styles.headerRight} />
      </View>

      <View style={styles.content}>
        <Text style={styles.subtitle}>Choose an exercise to reduce stress and improve focus</Text>
        
        {EXERCISES.map((exercise) => (
          <TouchableOpacity 
            key={exercise.id}
            style={[styles.exerciseCard, { borderLeftColor: exercise.color }]}
            onPress={() => startExercise(exercise)}
            activeOpacity={0.8}
          >
            <View style={styles.exerciseIconContainer}>
              <Icon name={exercise.icon} size={24} color={exercise.color} />
            </View>
            <View style={styles.exerciseInfo}>
              <Text style={styles.exerciseTitle}>{exercise.title}</Text>
              <Text style={styles.exerciseDescription}>{exercise.description}</Text>
              <View style={styles.exerciseMeta}>
                <View style={styles.metaItem}>
                  <Icon name="time-outline" size={14} color={Colors.textSecondary} />
                  <Text style={styles.metaText}>{exercise.duration}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Icon name="list-outline" size={14} color={Colors.textSecondary} />
                  <Text style={styles.metaText}>{exercise.steps.length} steps</Text>
                </View>
              </View>
            </View>
            <Icon name="chevron-forward" size={20} color={Colors.textSecondary} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderExerciseInProgress = () => {
    if (!selectedExercise) return null;

    const progress = (currentStep / selectedExercise.steps.length) * 100;
    const currentStepData = selectedExercise.steps[currentStep];

    return (
      <View style={[styles.container, { backgroundColor: selectedExercise.color + '15' }]}>
        <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
        
        <View style={styles.exerciseHeader}>
          <TouchableOpacity 
            style={styles.closeButton} 
            onPress={resetExercise}
            activeOpacity={0.7}
          >
            <Icon name="close" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.exerciseHeaderTitle}>{selectedExercise.title}</Text>
          <View style={styles.headerRight} />
        </View>

        <View style={styles.exerciseContent}>
          <View style={styles.progressBarContainer}>
            <View 
              style={[
                styles.progressBar, 
                { 
                  width: `${progress}%`,
                  backgroundColor: selectedExercise.color,
                }
              ]} 
            />
          </View>
          
          <View style={styles.stepIndicator}>
            <Text style={styles.stepCount}>Step {currentStep + 1} of {selectedExercise.steps.length}</Text>
          </View>
          
          <View style={styles.timerContainer}>
            <Text style={[styles.timer, { color: selectedExercise.color }]}>
              {formatTime(timeLeft)}
            </Text>
          </View>
          
          <View style={styles.instructionContainer}>
            <Text style={styles.instructionText}>{currentStepData.text}</Text>
          </View>
          
          <TouchableOpacity 
            style={[styles.actionButton, { backgroundColor: selectedExercise.color }]}
            onPress={() => {
              if (currentStep < selectedExercise.steps.length - 1) {
                setCurrentStep(currentStep + 1);
                setTimeLeft(selectedExercise.steps[currentStep + 1].duration);
              } else {
                setIsComplete(true);
                setIsActive(false);
              }
            }}
            activeOpacity={0.8}
          >
            <Text style={styles.actionButtonText}>
              {currentStep < selectedExercise.steps.length - 1 ? 'Next Step' : 'Finish'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderCompleteScreen = () => {
    if (!selectedExercise) return null;
    
    return (
      <View style={[styles.container, { backgroundColor: selectedExercise.color + '15' }]}>
        <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
        
        <View style={styles.exerciseHeader}>
          <TouchableOpacity 
            style={styles.closeButton} 
            onPress={resetExercise}
            activeOpacity={0.7}
          >
            <Icon name="close" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.exerciseHeaderTitle}>Complete!</Text>
          <View style={styles.headerRight} />
        </View>

        <View style={styles.completeContent}>
          <View style={[styles.completeIcon, { backgroundColor: selectedExercise.color + '33' }]}>
            <Icon name="checkmark" size={48} color={selectedExercise.color} />
          </View>
          
          <Text style={styles.completeTitle}>Great job!</Text>
          <Text style={styles.completeSubtitle}>You've completed the {selectedExercise.title} exercise</Text>
          
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{selectedExercise.steps.length}</Text>
              <Text style={styles.statLabel}>Steps</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {selectedExercise.steps.reduce((acc: number, step: any) => acc + step.duration, 0)}s
              </Text>
              <Text style={styles.statLabel}>Total Time</Text>
            </View>
          </View>
          
          <TouchableOpacity 
            style={[styles.actionButton, { backgroundColor: selectedExercise.color }]}
            onPress={resetExercise}
            activeOpacity={0.8}
          >
            <Text style={styles.actionButtonText}>Back to Exercises</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.secondaryButton, { borderColor: selectedExercise.color }]}
            onPress={() => startExercise(selectedExercise)}
            activeOpacity={0.8}
          >
            <Text style={[styles.secondaryButtonText, { color: selectedExercise.color }]}>
              Repeat Exercise
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  if (isComplete) {
    return renderCompleteScreen();
  }
  
  if (selectedExercise) {
    return renderExerciseInProgress();
  }
  
  return renderExerciseList();
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: Colors.primary,
    paddingTop: 12,
  },
  backButton: {
    padding: 8,
    marginTop: 30,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    flex: 1,
    textAlign: 'center',
    marginRight: 40,
    marginTop: 30,
  },
  headerRight: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 20,
    textAlign: 'center',
  },
  exerciseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  exerciseIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0,0,0,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  exerciseInfo: {
    flex: 1,
    marginRight: 12,
  },
  exerciseTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  exerciseDescription: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  exerciseMeta: {
    flexDirection: 'row',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  metaText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginLeft: 4,
  },
  // Exercise in progress styles
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: 16 + (StatusBar.currentHeight || 0),
  },
  exerciseHeaderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    flex: 1,
    textAlign: 'center',
    marginRight: 40,
  },
  closeButton: {
    padding: 8,
    zIndex: 10,
  },
  exerciseContent: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  progressBarContainer: {
    height: 6,
    backgroundColor: '#F0F0F0',
    borderRadius: 3,
    marginBottom: 30,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 3,
  },
  stepIndicator: {
    marginBottom: 40,
    alignItems: 'center',
  },
  stepCount: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  timer: {
    fontSize: 64,
    fontWeight: 'bold',
    fontVariant: ['tabular-nums'],
  },
  instructionContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)', 
    padding: 20,
    borderRadius: 16,
    marginBottom: 40,
  },
  instructionText: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.textPrimary,
    textAlign: 'center',
    lineHeight: 28,
  },
  actionButton: {
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  actionButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  // Complete screen styles
  completeContent: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  completeIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  completeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  completeSubtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 32,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  secondaryButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    backgroundColor: '#FFF',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default QuickExerciseScreen;
