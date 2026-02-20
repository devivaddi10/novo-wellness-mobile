import React, { useState, useCallback, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  StatusBar, 
  Keyboard,
  Platform,
  ScrollView,
  KeyboardAvoidingView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../../theme/colors';
import Icon from 'react-native-vector-icons/Ionicons';

interface ThoughtInputProps {
  index: number;
  value: string;
  isFocused: boolean;
  onChangeText: (text: string, index: number) => void;
  onFocus: (index: number) => void;
  onBlur: () => void;
  onSubmitEditing: () => void;
  isLast: boolean;
  placeholder: string;
}

const ThoughtInput = React.forwardRef<TextInput, Omit<ThoughtInputProps, 'ref'>>(({
  index,
  value,
  isFocused,
  onChangeText,
  onFocus,
  onBlur,
  onSubmitEditing,
  isLast,
  placeholder
}, ref) => {
  const inputStyle = {
    ...styles.inputWrapper,
    ...(isFocused ? styles.inputWrapperFocused : {})
  };

  return (
    <View style={inputStyle}>
      <Text style={styles.inputNumber}>{index + 1}.</Text>
      <TextInput
        ref={ref}
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={value}
        onChangeText={(text) => onChangeText(text, index)}
        onFocus={() => onFocus(index)}
        onBlur={onBlur}
        multiline
        textAlignVertical="top"
        blurOnSubmit={false}
        onSubmitEditing={onSubmitEditing}
        returnKeyType={isLast ? 'done' : 'next'}
      />
    </View>
  );
});

export default function ThoughtReframingScreen({ navigation }: any) {
  const [thoughts, setThoughts] = useState<{negative: string, positive: string}[]>([
    { negative: '', positive: '' },
    { negative: '', positive: '' },
    { negative: '', positive: '' }
  ]);
  
  const [focusedInput, setFocusedInput] = useState<{index: number, type: 'negative' | 'positive'} | null>(null);
  const scrollViewRef = useRef<ScrollView>(null);
  
  const negativeRefs = [
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null)
  ];
  
  const positiveRefs = [
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null)
  ];

  const handleThoughtChange = useCallback((text: string, index: number, type: 'negative' | 'positive') => {
    const newThoughts = [...thoughts];
    newThoughts[index] = { ...newThoughts[index], [type]: text };
    setThoughts(newThoughts);
  }, [thoughts]);
  
  const getHandleThoughtChange = useCallback((index: number, type: 'negative' | 'positive') => {
    return (text: string) => handleThoughtChange(text, index, type);
  }, [handleThoughtChange]);

  const handleFocus = useCallback((index: number, type: 'negative' | 'positive') => {
    setFocusedInput({ index, type });
  }, []);
  
  const getHandleFocus = useCallback((index: number, type: 'negative' | 'positive') => {
    return () => handleFocus(index, type);
  }, [handleFocus]);

  const handleBlur = useCallback(() => {
    setFocusedInput(null);
  }, []);

  const handleSubmit = useCallback(() => {
    const allFilled = thoughts.every(thought => 
      thought.negative.trim() !== '' && thought.positive.trim() !== ''
    );
    
    if (allFilled) {
      console.log('Thoughts saved:', thoughts);
      Keyboard.dismiss();
      setTimeout(() => {
        navigation.goBack();
      }, 200);
    }
  }, [thoughts, navigation]);

  const completedCount = thoughts.filter(thought => 
    thought.negative.trim() !== '' && thought.positive.trim() !== ''
  ).length;
  
  const isSubmitDisabled = completedCount !== 3;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => {
            Keyboard.dismiss();
            navigation.goBack();
          }} 
          style={styles.backButton}
        >
          <Icon name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Thought Reframing</Text>
        <View style={styles.headerRight} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={80}
      >
        <ScrollView
          ref={scrollViewRef}
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            <View style={styles.introContainer}>
              <Text style={styles.introTitle}>Reframe Your Thoughts</Text>
              <Text style={styles.introSubtitle}>
                Challenge negative thoughts by finding more balanced, positive alternatives.
              </Text>
            </View>

            <View style={styles.counterContainer}>
              <Text style={styles.counterText}>
                {completedCount}/3 completed
              </Text>
            </View>

            <View style={styles.inputsContainer}>
              {thoughts.map((thought, index) => (
                <View key={index} style={styles.thoughtPairContainer}>
                  <View style={styles.thoughtTypeContainer}>
                    <Text style={styles.thoughtTypeLabel}>Negative Thought</Text>
                    <ThoughtInput
                      ref={negativeRefs[index]}
                      index={index}
                      value={thought.negative}
                      isFocused={focusedInput?.index === index && focusedInput?.type === 'negative'}
                      onChangeText={getHandleThoughtChange(index, 'negative')}
                      onFocus={getHandleFocus(index, 'negative')}
                      onBlur={handleBlur}
                      onSubmitEditing={() => {
                        if (index < 2) {
                          positiveRefs[index].current?.focus();
                        } else {
                          handleSubmit();
                        }
                      }}
                      isLast={index === 2}
                      placeholder="I'm not good enough..."
                    />
                  </View>
                  
                  <View style={styles.thoughtTypeContainer}>
                    <Text style={[styles.thoughtTypeLabel, { color: Colors.primary }]}>
                      Reframed Thought
                    </Text>
                    <ThoughtInput
                      ref={positiveRefs[index]}
                      index={index}
                      value={thought.positive}
                      isFocused={focusedInput?.index === index && focusedInput?.type === 'positive'}
                      onChangeText={getHandleThoughtChange(index, 'positive')}
                      onFocus={getHandleFocus(index, 'positive')}
                      onBlur={handleBlur}
                      onSubmitEditing={() => {
                        if (index < 2) {
                          negativeRefs[index + 1].current?.focus();
                        } else {
                          handleSubmit();
                        }
                      }}
                      isLast={index === 2}
                      placeholder="I'm still learning and growing..."
                    />
                  </View>
                </View>
              ))}
            </View>

            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[
                  styles.submitButton,
                  isSubmitDisabled && styles.submitButtonDisabled
                ]}
                onPress={handleSubmit}
                disabled={isSubmitDisabled}
                activeOpacity={0.8}
              >
                <Text style={styles.submitButtonText}>
                  {isSubmitDisabled ? 'Complete all fields to continue' : 'Done'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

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
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    flex: 1,
  },
  headerRight: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  content: {
    padding: 20,
  },
  buttonContainer: {
    marginTop: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  introContainer: {
    marginBottom: 24,
  },
  introTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
    lineHeight: 28,
  },
  introSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  counterContainer: {
    marginBottom: 16,
  },
  counterText: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  inputsContainer: {
    marginBottom: 32,
  },
  thoughtPairContainer: {
    marginBottom: 24,
  },
  thoughtTypeContainer: {
    marginBottom: 12,
  },
  thoughtTypeLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5563',
    marginBottom: 8,
    marginLeft: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
    backgroundColor: '#F9FAFB',
    minHeight: 100,
    alignItems: 'flex-start',
  },
  inputWrapperFocused: {
    borderColor: Colors.primary,
    backgroundColor: '#FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  inputNumber: {
    fontSize: 16,
    color: '#4B5563',
    marginRight: 8,
    fontWeight: '600',
    marginTop: 4,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
    minHeight: 24,
    padding: 0,
    textAlignVertical: 'top',
    paddingTop: 0,
    paddingBottom: 0,
    includeFontPadding: false,
  },
  submitButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  submitButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
