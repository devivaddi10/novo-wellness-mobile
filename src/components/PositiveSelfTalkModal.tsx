import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors } from '../theme/colors';

interface PositiveSelfTalkModalProps {
  visible: boolean;
  onClose: () => void;
  onComplete: (sentences: string[]) => void;
}

const PositiveSelfTalkModal: React.FC<PositiveSelfTalkModalProps> = ({ visible, onClose, onComplete }) => {
  const [sentences, setSentences] = useState(['', '', '']);
  const filledCount = sentences.filter(s => s.trim().length > 0).length;

  const handleSentenceChange = (text: string, index: number) => {
    const newSentences = [...sentences];
    newSentences[index] = text;
    setSentences(newSentences);
  };

  const handleComplete = () => {
    onComplete(sentences.filter(s => s.trim().length > 0));
    setSentences(['', '', '']);
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.header}>
              <Text style={styles.modalTitle}>Positive Self-Talk</Text>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Icon name="close" size={24} color="#6B7280" />
              </TouchableOpacity>
            </View>
            
            <Text style={styles.instructions}>
              Type 3 kind sentences about yourself.
            </Text>
            
            <View style={styles.counterContainer}>
              <Text style={styles.counterText}>
                {filledCount}/3
              </Text>
            </View>
            
            <View style={styles.inputsContainer}>
              {[0, 1, 2].map((index) => (
                <View key={index} style={styles.inputWrapper}>
                  <TextInput
                    style={styles.input}
                    placeholder="Write a kind sentence about yourself..."
                    placeholderTextColor="#9CA3AF"
                    multiline
                    value={sentences[index]}
                    onChangeText={(text) => handleSentenceChange(text, index)}
                    returnKeyType={index < 2 ? 'next' : 'done'}
                    blurOnSubmit={false}
                  />
                </View>
              ))}
            </View>
            
            <TouchableOpacity 
              style={[
                styles.doneButton,
                filledCount === 3 && styles.doneButtonActive
              ]} 
              onPress={handleComplete}
              disabled={filledCount !== 3}
            >
              <Text style={styles.doneButtonText}>
                {filledCount === 3 ? 'Done' : 'Complete the sentences'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  keyboardAvoidingView: {
    flex: 1,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    paddingBottom: 32,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  closeButton: {
    padding: 4,
  },
  instructions: {
    fontSize: 16,
    color: '#4B5563',
    marginBottom: 24,
    textAlign: 'center',
  },
  counterContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  counterText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.purple,
  },
  inputsContainer: {
    marginBottom: 24,
  },
  inputWrapper: {
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#111827',
    minHeight: 60,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  doneButton: {
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneButtonActive: {
    backgroundColor: Colors.purple,
  },
  doneButtonText: {
    color: '#9CA3AF',
    fontSize: 16,
    fontWeight: '600',
  },
  doneButtonActiveText: {
    color: '#FFFFFF',
  },
});

export default PositiveSelfTalkModal;
