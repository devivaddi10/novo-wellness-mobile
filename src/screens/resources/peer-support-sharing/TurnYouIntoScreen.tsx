import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors } from '../../../theme/colors';
import type { ResourcesStackParamList } from '../../../navigation/ResourcesStack';

type Props = NativeStackScreenProps<ResourcesStackParamList, 'TurnYouInto'>;

const TurnYouIntoScreen = ({ navigation }: Props) => {
  const [inputText, setInputText] = useState('');
  const [convertedText, setConvertedText] = useState('');

  const convertToIStatements = (text: string) => {
    // Simple conversion logic - can be enhanced as needed
    let result = text
      .replace(/\byou\b/gi, 'I')
      .replace(/\byour\b/gi, 'my')
      .replace(/\byou're\b/gi, "I'm")
      .replace(/\byou are\b/gi, "I am");
    return result;
  };

  const handleConvert = () => {
    if (inputText.trim()) {
      setConvertedText(convertToIStatements(inputText));
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="chevron-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Turn 'You' into 'I'</Text>
      </View>
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.description}>
            Convert 'you' statements to 'I' statements to take ownership of your feelings and improve communication.
          </Text>
          
          <TextInput
            style={styles.input}
            placeholder="Type a 'you' statement here (e.g., 'You make me angry')"
            placeholderTextColor={Colors.textSecondary}
            value={inputText}
            onChangeText={setInputText}
            multiline
          />
          
          <TouchableOpacity 
            style={[styles.convertButton, !inputText.trim() && styles.convertButtonDisabled]} 
            onPress={handleConvert}
            disabled={!inputText.trim()}
          >
            <Text style={styles.convertButtonText}>Convert to 'I' Statement</Text>
          </TouchableOpacity>
          
          {convertedText ? (
            <View style={styles.resultContainer}>
              <Text style={styles.resultLabel}>Converted Statement:</Text>
              <View style={styles.resultBox}>
                <Text style={styles.resultText}>{convertedText}</Text>
              </View>
            </View>
          ) : null}
          
          <View style={styles.tipContainer}>
            <Icon name="bulb-outline" size={20} color={Colors.primary} style={styles.tipIcon} />
            <Text style={styles.tipText}>
              <Text style={styles.tipTitle}>Tip: </Text>
              Using 'I' statements helps take responsibility for your feelings and reduces defensiveness in conversations.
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
    backgroundColor: Colors.blue,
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
    paddingBottom: 40,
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
  input: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    fontSize: 15,
    color: Colors.textPrimary,
    borderWidth: 1,
    borderColor: Colors.border,
    minHeight: 120,
    textAlignVertical: 'top',
    marginBottom: 16,
  },
  convertButton: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 24,
  },
  convertButtonDisabled: {
    opacity: 0.5,
  },
  convertButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  resultContainer: {
    marginBottom: 24,
  },
  resultLabel: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginBottom: 8,
    fontWeight: '600',
  },
  resultBox: {
    backgroundColor: 'rgba(76,29,149,0.05)',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  resultText: {
    fontSize: 15,
    color: Colors.textPrimary,
    lineHeight: 22,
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

export default TurnYouIntoScreen;
