import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Easing, SafeAreaView, Dimensions, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors } from '../../../theme/colors';

const { width } = Dimensions.get('window');

const STEPS = [
  {
    number: 5,
    sense: 'SEE',
    description: 'Look around and name 5 things you can see',
    icon: 'eye-outline',
    color: '#4A90E2',
    examples: 'e.g., a book, a plant, a chair, a window, a picture'
  },
  {
    number: 4,
    sense: 'TOUCH',
    description: 'Name 4 things you can feel',
    icon: 'hand-left-outline',
    color: '#8E44AD',
    examples: 'e.g., your feet on the floor, your clothes, the chair, your phone'
  },
  {
    number: 3,
    sense: 'HEAR',
    description: 'Name 3 things you can hear',
    icon: 'ear-outline',
    color: '#27AE60',
    examples: 'e.g., birds, traffic, your breath'
  },
  {
    number: 2,
    sense: 'SMELL',
    description: 'Name 2 things you can smell',
    icon: 'flower-outline',
    color: '#E67E22',
    examples: 'e.g., coffee, fresh air, your shampoo'
  },
  {
    number: 1,
    sense: 'TASTE',
    description: 'Name 1 thing you can taste',
    icon: 'restaurant-outline',
    color: '#E74C3C',
    examples: 'e.g., your last meal, toothpaste, or just notice the taste in your mouth'
  }
];

const FiveFourThreeTwoOneScreen = ({ navigation }: any) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
      })
    ]).start();
  }, [currentStep]);

  const nextStep = () => {
    if (currentStep < STEPS.length - 1) {
      // Reset animations for next step
      fadeAnim.setValue(0);
      slideAnim.setValue(50);
      setCurrentStep(currentStep + 1);
    } else {
      setIsComplete(true);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      fadeAnim.setValue(0);
      slideAnim.setValue(50);
      setCurrentStep(currentStep - 1);
      setIsComplete(false);
    }
  };

  const resetExercise = () => {
    setCurrentStep(0);
    setIsComplete(false);
    fadeAnim.setValue(0);
    slideAnim.setValue(50);
  };

  const renderStep = () => {
    const step = STEPS[currentStep];
    
    return (
      <Animated.View 
        style={[
          styles.stepContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >
        <View style={styles.stepHeader}>
          <View style={[styles.stepNumber, { backgroundColor: step.color }]}>
            <Text style={styles.stepNumberText}>{step.number}</Text>
          </View>
          <View style={styles.stepTitleContainer}>
            <Text style={styles.stepTitle}>5-4-3-2-1 Grounding Technique</Text>
            <Text style={styles.stepSubtitle}>Step {currentStep + 1} of {STEPS.length}</Text>
          </View>
        </View>
        
        <View style={styles.stepContent}>
          <View style={[styles.senseIcon, { backgroundColor: step.color + '20' }]}>
            <Icon name={step.icon} size={40} color={step.color} />
          </View>
          
          <Text style={styles.senseTitle}>{step.sense}</Text>
          <Text style={styles.senseDescription}>{step.description}</Text>
          
          <View style={styles.examplesBox}>
            <Text style={styles.examplesText}>{step.examples}</Text>
          </View>
          
          <View style={styles.progressContainer}>
            {STEPS.map((_, index) => (
              <View 
                key={index}
                style={[
                  styles.progressDot,
                  index === currentStep && { backgroundColor: step.color, transform: [{ scale: 1.3 }] },
                  index < currentStep && { backgroundColor: step.color, opacity: 0.5 },
                  index > currentStep && { backgroundColor: '#E0E0E0' }
                ]}
              />
            ))}
          </View>
        </View>
        
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.navButton, styles.prevButton, currentStep === 0 && { opacity: 0.5 }]} 
            onPress={prevStep}
            disabled={currentStep === 0}
          >
            <Icon name="arrow-back" size={20} color="#FFF" />
            <Text style={styles.navButtonText}>Previous</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.navButton, styles.nextButton, { backgroundColor: step.color }]} 
            onPress={nextStep}
          >
            <Text style={styles.navButtonText}>
              {currentStep === STEPS.length - 1 ? 'Complete' : 'Next'}
            </Text>
            <Icon name="arrow-forward" size={20} color="#FFF" />
          </TouchableOpacity>
        </View>
      </Animated.View>
    );
  };

  const renderComplete = () => {
    return (
      <View style={styles.completeContainer}>
        <View style={styles.completeIcon}>
          <Icon name="checkmark-done" size={60} color="#27AE60" />
        </View>
        <Text style={styles.completeTitle}>Exercise Complete!</Text>
        <Text style={styles.completeSubtitle}>
          You've completed the 5-4-3-2-1 Grounding Technique.
          This exercise helps bring you back to the present moment.
        </Text>
        <TouchableOpacity 
          style={styles.doneButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.doneButtonText}>Done</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.restartButton}
          onPress={resetExercise}
        >
          <Text style={[styles.restartButtonText, { color: STEPS[0].color }]}>
            Start Again
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Icon name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>5-4-3-2-1 Grounding</Text>
        <View style={styles.headerRight} />
      </View>
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {isComplete ? renderComplete() : renderStep()}
        </View>
      </ScrollView>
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
    marginTop: 30
  },
  headerRight: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  stepContainer: {
    flex: 1,
    marginTop: 20,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  stepNumber: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  stepNumberText: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  stepTitleContainer: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  stepSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  stepContent: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  senseIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  senseTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 10,
    textAlign: 'center',
  },
  senseDescription: {
    fontSize: 18,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 26,
  },
  examplesBox: {
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 12,
    width: '100%',
    marginBottom: 30,
  },
  examplesText: {
    fontSize: 15,
    color: Colors.textSecondary,
    fontStyle: 'italic',
    lineHeight: 22,
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 30,
  },
  progressDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
    backgroundColor: '#E0E0E0',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 'auto',
    marginBottom: 20,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    minWidth: 120,
  },
  prevButton: {
    backgroundColor: '#9E9E9E',
    opacity: 0.5,
  },
  nextButton: {
    backgroundColor: '#4A90E2',
  },
  navButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    marginHorizontal: 5,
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
  doneButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 8,
    marginBottom: 15,
    width: '100%',
    alignItems: 'center',
  },
  doneButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  restartButton: {
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    width: '100%',
    alignItems: 'center',
  },
  restartButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default FiveFourThreeTwoOneScreen;
