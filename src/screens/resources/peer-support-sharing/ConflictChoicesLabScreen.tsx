import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors } from '../../../theme/colors';
import type { ResourcesStackParamList } from '../../../navigation/ResourcesStack';

type Props = NativeStackScreenProps<ResourcesStackParamList, 'ConflictChoicesLab'>;

interface Scenario {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const ConflictChoicesLabScreen = ({ navigation }: Props) => {
  const [currentScenario, setCurrentScenario] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);

  const scenarios: Scenario[] = [
    {
      id: 1,
      question: 'A friend keeps interrupting you while you\'re speaking. What\'s the best response?',
      options: [
        'Interrupt them back to show how it feels',
        'Say, "I feel frustrated when I\'m interrupted. Can we take turns speaking?"',
        'Stop talking to them completely',
        'Talk over them to finish your point'
      ],
      correctAnswer: 1,
      explanation: 'Using "I" statements helps express your feelings without blaming the other person.'
    },
    {
      id: 2,
      question: 'A classmate disagrees with your idea during a group project. What do you do?',
      options: [
        'Insist your idea is the best',
        'Ask them to explain their perspective',
        'Stay quiet and let them have their way',
        'Get upset and leave the group'
      ],
      correctAnswer: 1,
      explanation: 'Asking for their perspective shows you value their input and can lead to better solutions.'
    },
    {
      id: 3,
      question: 'Someone spreads a rumor about you. How do you respond?',
      options: [
        'Confront them angrily',
        'Spread a rumor about them',
        'Talk to them calmly to understand why they did it',
        'Ignore it completely'
      ],
      correctAnswer: 2,
      explanation: 'Addressing the issue directly but calmly can help resolve misunderstandings.'
    }
  ];

  const handleOptionSelect = (index: number) => {
    setSelectedOption(index);
    setShowFeedback(true);
    
    if (index === scenarios[currentScenario].correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentScenario < scenarios.length - 1) {
      setCurrentScenario(currentScenario + 1);
      setSelectedOption(null);
      setShowFeedback(false);
    } else {
      // Show completion screen or reset
      setCurrentScenario(0);
      setSelectedOption(null);
      setShowFeedback(false);
      setScore(0);
    }
  };

  const currentScenarioData = scenarios[currentScenario];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="chevron-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Conflict Choices Lab</Text>
      </View>
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.description}>
            Practice choosing helpful responses in tricky situations to build better communication skills.
          </Text>
          
          <View style={styles.progressContainer}>
            <Text style={styles.progressText}>Scenario {currentScenario + 1} of {scenarios.length}</Text>
            <Text style={styles.scoreText}>Score: {score}/{scenarios.length}</Text>
          </View>
          
          <View style={styles.scenarioCard}>
            <Text style={styles.questionText}>{currentScenarioData.question}</Text>
            
            {currentScenarioData.options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.optionButton,
                  selectedOption === index && styles.optionSelected,
                  showFeedback && 
                    index === currentScenarioData.correctAnswer && 
                    styles.optionCorrect,
                  showFeedback && 
                    selectedOption === index && 
                    index !== currentScenarioData.correctAnswer && 
                    styles.optionIncorrect
                ]}
                onPress={() => !showFeedback && handleOptionSelect(index)}
                disabled={showFeedback}
              >
                <View style={styles.optionTextContainer}>
                  <View style={[
                    styles.optionIndicator,
                    selectedOption === index && styles.optionIndicatorSelected,
                    showFeedback && 
                      index === currentScenarioData.correctAnswer && 
                      styles.optionIndicatorCorrect,
                    showFeedback && 
                      selectedOption === index && 
                      index !== currentScenarioData.correctAnswer && 
                      styles.optionIndicatorIncorrect
                  ]}>
                    {selectedOption === index && !showFeedback && (
                      <View style={styles.optionIndicatorInner} />
                    )}
                    {showFeedback && index === currentScenarioData.correctAnswer && (
                      <Icon name="checkmark" size={16} color="#FFF" />
                    )}
                    {showFeedback && selectedOption === index && index !== currentScenarioData.correctAnswer && (
                      <Icon name="close" size={16} color="#FFF" />
                    )}
                  </View>
                  <Text style={[
                    styles.optionText,
                    selectedOption === index && styles.optionTextSelected,
                    showFeedback && 
                      index === currentScenarioData.correctAnswer && 
                      styles.optionTextCorrect,
                    showFeedback && 
                      selectedOption === index && 
                      index !== currentScenarioData.correctAnswer && 
                      styles.optionTextIncorrect
                  ]}>
                    {option}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
            
            {showFeedback && (
              <View style={styles.feedbackContainer}>
                <Text style={styles.feedbackTitle}>
                  {selectedOption === currentScenarioData.correctAnswer 
                    ? 'Great Job!' 
                    : 'Here\'s Why:'}
                </Text>
                <Text style={styles.feedbackText}>
                  {currentScenarioData.explanation}
                </Text>
                <TouchableOpacity 
                  style={styles.nextButton}
                  onPress={handleNext}
                >
                  <Text style={styles.nextButtonText}>
                    {currentScenario < scenarios.length - 1 ? 'Next Scenario' : 'Start Over'}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
          
          <View style={styles.tipContainer}>
            <Icon name="bulb-outline" size={20} color={Colors.primary} style={styles.tipIcon} />
            <Text style={styles.tipText}>
              <Text style={styles.tipTitle}>Tip: </Text>
              In conflicts, focus on the issue, not the person. Use "I" statements and be open to finding a solution together.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.purple,
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  backButton: {
    padding: 8,
    marginRight: 20,
    marginTop: 20,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
    marginTop: 20,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 80, // Increased from 40 to 80 to add more space above the navigation bar
    paddingTop: 10,
  },
  content: {
    padding: 16,
  },
  description: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginBottom: 24,
    lineHeight: 22,
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  progressText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  scoreText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  scenarioCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  questionText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 20,
    lineHeight: 22,
  },
  optionButton: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    backgroundColor: '#FFF',
  },
  optionSelected: {
    borderColor: Colors.primary,
    backgroundColor: 'rgba(76,29,149,0.05)',
  },
  optionCorrect: {
    borderColor: Colors.green,
    backgroundColor: 'rgba(76,195,138,0.1)',
  },
  optionIncorrect: {
    borderColor: Colors.accent,
    backgroundColor: 'rgba(255, 99, 71, 0.1)',
  },
  optionTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionIndicator: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: Colors.border,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionIndicatorSelected: {
    borderColor: Colors.primary,
  },
  optionIndicatorCorrect: {
    backgroundColor: Colors.green,
    borderColor: Colors.green,
  },
  optionIndicatorIncorrect: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  optionIndicatorInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.primary,
  },
  optionText: {
    flex: 1,
    fontSize: 14,
    color: Colors.textPrimary,
    lineHeight: 20,
  },
  optionTextSelected: {
    color: Colors.primary,
    fontWeight: '500',
  },
  optionTextCorrect: {
    color: Colors.green,
    fontWeight: '500',
  },
  optionTextIncorrect: {
    color: Colors.accent,
    textDecorationLine: 'line-through',
  },
  feedbackContainer: {
    marginTop: 16,
    padding: 16,
    backgroundColor: 'rgba(76,29,149,0.05)',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },
  feedbackTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 8,
  },
  feedbackText: {
    fontSize: 14,
    color: Colors.textPrimary,
    lineHeight: 20,
    marginBottom: 16,
  },
  nextButton: {
    backgroundColor: Colors.primary,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '700',
  },
  tipContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(76,29,149,0.05)',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },
  tipIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  tipTitle: {
    fontWeight: '700',
    color: Colors.primary,
  },
});

export default ConflictChoicesLabScreen;
