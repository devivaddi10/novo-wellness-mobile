import React, { useState, useCallback, useRef, useMemo } from 'react';
import { 
  View, 
  Text, 
  StyleSheet,
  ScrollView, 
  TextInput, 
  TouchableOpacity, 
  StatusBar,
  Keyboard,
  Platform,
  KeyboardAvoidingView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../../theme/colors';
import Icon from 'react-native-vector-icons/Ionicons';

interface GratitudeInputProps {
  index: number;
  value: string;
  isFocused: boolean;
  onChangeText: (text: string, index: number) => void;
  onFocus: (index: number) => void;
  onBlur: () => void;
  onSubmitEditing: () => void;
  isLast: boolean;
}

// Add display name for better debugging
const GratitudeInput = React.forwardRef<TextInput, Omit<GratitudeInputProps, 'inputRef'>>(({
  index,
  value,
  isFocused,
  onChangeText,
  onFocus,
  onBlur,
  onSubmitEditing,
  isLast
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
        placeholder={`I'm grateful for...`}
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

export default function GratitudeJournalScreen({ navigation }: any) {
  const [gratitudeItems, setGratitudeItems] = useState<string[]>(['', '', '']);
  const [focusedInput, setFocusedInput] = useState<number | null>(null);
  const inputRefs = [
    React.useRef<TextInput>(null),
    React.useRef<TextInput>(null),
    React.useRef<TextInput>(null)
  ];

  const handleGratitudeChange = useCallback((text: string, index: number) => {
    setGratitudeItems(prevItems => {
      const newItems = [...prevItems];
      newItems[index] = text;
      return newItems;
    });
  }, []);
  
  const getHandleGratitudeChange = useCallback((index: number) => {
    return (text: string) => handleGratitudeChange(text, index);
  }, [handleGratitudeChange]);

  const handleFocus = useCallback((index: number) => {
    setFocusedInput(index);
  }, []);
  
  const getHandleFocus = useCallback((index: number) => {
    return () => handleFocus(index);
  }, [handleFocus]);

  const handleBlur = useCallback(() => {
    setFocusedInput(null);
  }, []);

  const handleSubmit = useCallback(() => {
    const completedItems = gratitudeItems.filter(item => item.trim() !== '');
    if (completedItems.length === 3) {
      console.log('Gratitude items saved:', completedItems);
      Keyboard.dismiss();
      // Add a small delay before navigating back to ensure keyboard is dismissed
      setTimeout(() => {
        navigation.goBack();
      }, 200);
    }
  }, [gratitudeItems, navigation]);

  const completedCount = gratitudeItems.filter(item => item.trim() !== '').length;
  const isSubmitDisabled = completedCount !== 3;

  const scrollViewRef = useRef<ScrollView>(null);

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
        <Text style={styles.headerTitle}>Gratitude Journal</Text>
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
            <Text style={styles.introTitle}>Write 3 things you're grateful for today</Text>
            <Text style={styles.introSubtitle}>
              Taking time to appreciate the good in your life can boost your mood and help you feel more positive.
            </Text>
          </View>

          <View style={styles.counterContainer}>
            <Text style={styles.counterText}>
              {completedCount}/3 completed
            </Text>
          </View>

          <View style={styles.inputsContainer}>
            {gratitudeItems.map((item, index) => (
              <GratitudeInput
                key={index}
                ref={inputRefs[index]}
                index={index}
                value={item}
                isFocused={focusedInput === index}
                onChangeText={getHandleGratitudeChange(index)}
                onFocus={getHandleFocus(index)}
                onBlur={handleBlur}
                onSubmitEditing={() => {
                  if (index < 2) {
                    inputRefs[index + 1].current?.focus();
                  } else {
                    handleSubmit();
                  }
                }}
                isLast={index === 2}
              />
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
    justifyContent: 'flex-start',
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
    flexGrow: 1,   // ✅ important
   paddingBottom: 20,
  },
  content: {
    padding: 20,
  },
  buttonContainer: {
    marginTop: 20,
    paddingTop: 20,
    paddingBottom: 40,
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
  inputWrapper: {
    flexDirection: 'row',
  borderWidth: 1,
  borderColor: '#E5E7EB',
  borderRadius: 12,
  padding: 12,
  marginBottom: 12,
  backgroundColor: '#F9FAFB',
  minHeight: 100,
  alignItems: 'flex-start',   // keep this
  // ❌ remove justifyContent
  },
  inputWrapperFocused: {
    borderColor: Colors.primary,
    backgroundColor: '#FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    // Ensure consistent dimensions when focused
    minHeight: 100,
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
    // Ensure consistent text input behavior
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
    marginBottom: 16,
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
