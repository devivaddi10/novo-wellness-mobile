import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Modal, StatusBar, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../../../theme/colors';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { ResourcesStackParamList } from '../../../navigation/ResourcesStack';

type Props = NativeStackScreenProps<ResourcesStackParamList, 'WorryBox'>;

const WorryBoxScreen = ({ navigation }: Props) => {
  const [worry, setWorry] = useState('');
  const [showTips, setShowTips] = useState(false);
  const insets = useSafeAreaInsets();

  const handleSubmit = () => {
    if (worry.trim()) {
      setShowTips(true);
    }
  };

  const handleClose = () => {
    setShowTips(false);
    setWorry('');
  };

  const tips = [
    'Take 3 deep breaths to calm your mind',
    'Write down 3 things you can do about this worry',
    'Ask yourself: Will this matter in 5 years?',
    'Practice the 5-4-3-2-1 grounding technique',
    'Talk to someone you trust about your concern'
  ];

  const getRandomTip = () => {
    return tips[Math.floor(Math.random() * tips.length)];
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <LinearGradient
        colors={['#4F46E5', '#7C3AED']}
        style={[styles.header, { paddingTop: insets.top + 10 }]}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Icon name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Worry Box</Text>
          <View style={{ width: 24 }} />
        </View>
      </LinearGradient>

      <KeyboardAvoidingView 
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={100}
      >
        <View style={styles.card}>
          <Text style={styles.subtitle}>Put your worry in, get quick tips to overcome it</Text>
          
          <TextInput
            style={styles.input}
            placeholder="Write your worry here..."
            placeholderTextColor="#9CA3AF"
            multiline
            numberOfLines={6}
            textAlignVertical="top"
            value={worry}
            onChangeText={setWorry}
          />
          
          <TouchableOpacity 
            style={[styles.button, !worry.trim() && styles.buttonDisabled]}
            onPress={handleSubmit}
            disabled={!worry.trim()}
          >
            <Text style={styles.buttonText}>Put it in the box</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      <Modal
        visible={showTips}
        animationType="slide"
        transparent={true}
        onRequestClose={handleClose}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
              <Icon name="close" size={24} color="#6B7280" />
            </TouchableOpacity>
            
            <Text style={styles.modalTitle}>Here's a tip for you</Text>
            <Text style={styles.tipText}>{getRandomTip()}</Text>
            
            <TouchableOpacity 
              style={[styles.button, styles.modalButton]}
              onPress={handleClose}
            >
              <Text style={styles.buttonText}>Got it, thanks!</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  subtitle: {
    fontSize: 16,
    color: '#4B5563',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  input: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#111827',
    minHeight: 150,
    marginBottom: 24,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#4F46E5',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    position: 'relative',
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    padding: 8,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 24,
  },
  tipText: {
    fontSize: 16,
    color: '#4B5563',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  modalButton: {
    marginTop: 8,
  },
});

export default WorryBoxScreen;
