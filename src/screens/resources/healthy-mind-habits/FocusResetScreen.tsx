import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Animated, 
  Easing,
  Dimensions,
  StatusBar,
  Modal,
  ViewStyle
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';

const { width, height } = Dimensions.get('window');
const DOT_SIZE = 30;
const DURATION = 30000; // 30 seconds
const BOX_SIZE = width * 0.8; // 80% of screen width

export default function FocusResetScreen() {
  const navigation = useNavigation();
  const [isActive, setIsActive] = useState(true);
  const [timeLeft, setTimeLeft] = useState(DURATION / 1000);
  const [showModal, setShowModal] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);
  const [insets, setInsets] = useState(useSafeAreaInsets());
 

  
  const dotPosition = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const animationRef = useRef<Animated.CompositeAnimation | null>(null);
  const lastPositionRef = useRef({ x: 0, y: 0 });
  
  // Format time as MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  // Start the focus reset exercise
  const startExercise = () => {
    setIsActive(true);
    setIsCompleted(false);
    setTimeLeft(DURATION / 1000);
    
    // Start timer
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          setIsActive(false);
          setIsCompleted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    // Start dot movement
    moveDot();
  };
  
  // Move the dot to a random position within the box
  const moveDot = () => {
    if (animationRef.current) {
      animationRef.current.stop();
    }
    
    // Calculate the maximum x and y positions to keep the dot fully inside the box
    // Subtract DOT_SIZE to ensure the dot doesn't go outside the box
    const maxX = BOX_SIZE - DOT_SIZE;
    const maxY = BOX_SIZE - DOT_SIZE;
    
    // Generate random positions within the box boundaries
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;
    
    // Smoother movement with timing
    animationRef.current = Animated.timing(dotPosition, {
      toValue: { x: newX, y: newY },
      useNativeDriver: true,
      duration: 1500, // 1.5 seconds to move
      easing: Easing.inOut(Easing.ease)
    });
    
    animationRef.current.start(({ finished }) => {
      if (finished && isActive) {
        // Move again after a short delay
        const delay = 800 + Math.random() * 700; // 0.8-1.5 second delay
        setTimeout(() => {
          if (isActive) moveDot();
        }, delay);
      }
    });
  };
  
  // Start the exercise when modal is shown
  useEffect(() => {
    if (showModal) {
      startExercise();
    }
    
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (animationRef.current) animationRef.current.stop();
    };
  }, [showModal]);
  
  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (animationRef.current) animationRef.current.stop();
    };
  }, []);
  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      <Modal
        visible={showModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {/* Close Button */}
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => setShowModal(false)}
            >
              <Icon name="close" size={24} color="#000" />
            </TouchableOpacity>
            
            {/* Title */}
            <Text style={styles.modalTitle}>Focus Reset</Text>
            
            {/* Description */}
            <Text style={styles.modalDescription}>
              Track the glowing dot with your eyes for 30 seconds
            </Text>
            
            {!isCompleted ? (
              <>
                {/* Box with dashed border */}
                <View style={styles.dashedBox}>
                  <Animated.View 
                    style={[
                      styles.dot,
                      {
                        transform: [
                          { translateX: dotPosition.x },
                          { translateY: dotPosition.y },
                        ],
                      },
                    ]}
                  />
                </View>
                
                {/* Timer */}
                <Text style={styles.timerText}>
                  {Math.ceil(timeLeft)}s
                </Text>
              </>
            ) : (
              <View style={styles.completionContainer}>
                <Text style={styles.completionTitle}>Exercise Complete! 🎉</Text>
                <Text style={styles.completionText}>
                  Great job! You've completed the focus reset exercise.
                </Text>
                <TouchableOpacity 
                  style={styles.doneButton}
                  onPress={() => {
                    setShowModal(false);
                    navigation.goBack();
                  }}
                >
                  <Text style={styles.doneButtonText}>Done</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '90%',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    padding: 8,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
    color: '#000',
  },
  modalDescription: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  dashedBox: {
    width: BOX_SIZE,
    height: BOX_SIZE,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#CCC',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    position: 'relative',
    overflow: 'hidden', // This ensures the dot stays within the box
  },
  dot: {
    position: 'absolute',
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: Number(DOT_SIZE) / 2,
    backgroundColor: '#FF7F50',
    shadowColor: '#FF7F50',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 5,
    left: 0,
    top: 0,
  },
  timerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 16,
    textAlign: 'center',
    width: '100%',
    marginBottom: 24,
  },
  completionContainer: {
    alignItems: 'center',
    padding: 20,
    width: '100%',
  },
  completionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 12,
    textAlign: 'center',
  },
  completionText: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  doneButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 25,
    width: '80%',
    alignItems: 'center',
    elevation: 3,
  },
  doneButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  }
});
