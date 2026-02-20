import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Modal } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors } from '../../../theme/colors';

type StudyPlan = {
  id: string;
  name: string;
  topic: string;
  pages: string;
  time: string;
  chunks: string;
  splitBy: 'pages' | 'time';
  createdAt: Date;
};

const StudyPlanner = ({ visible, onClose }: { visible: boolean; onClose: () => void }) => {
  const [topic, setTopic] = useState('');
  const [pages, setPages] = useState('');
  const [time, setTime] = useState('');
  const [chunks, setChunks] = useState('');
  const [splitBy, setSplitBy] = useState<'pages' | 'time'>('pages');
  const [savedPlans, setSavedPlans] = useState<StudyPlan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<StudyPlan | null>(null);

  const generatePlan = () => {
    if (!topic || !pages || !time) return;

    const newPlan: StudyPlan = {
      id: Date.now().toString(),
      name: topic.length > 10 ? `${topic.substring(0, 10)}...` : topic,
      topic,
      pages,
      time,
      chunks: chunks || '4', // Default to 4 chunks if not specified
      splitBy,
      createdAt: new Date(),
    };

    setSavedPlans([newPlan, ...savedPlans]);
    resetForm();
  };

  const resetForm = () => {
    setTopic('');
    setPages('');
    setTime('');
    setChunks('');
    setSelectedPlan(null);
  };

  const loadPlan = (plan: StudyPlan) => {
    setTopic(plan.topic);
    setPages(plan.pages);
    setTime(plan.time);
    setChunks(plan.chunks);
    setSplitBy(plan.splitBy);
    setSelectedPlan(plan);
  };

  const deletePlan = (id: string) => {
    setSavedPlans(savedPlans.filter(plan => plan.id !== id));
    if (selectedPlan?.id === id) {
      resetForm();
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Study Planner</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Icon name="close" size={24} color={Colors.text} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.scrollView}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Topic / Chapter</Text>
              <TextInput
                style={styles.input}
                value={topic}
                onChangeText={setTopic}
                placeholder="E.g., Biology Chapter 5"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                <Text style={styles.label}>Total pages</Text>
                <TextInput
                  style={styles.input}
                  value={pages}
                  onChangeText={setPages}
                  placeholder="0"
                  keyboardType="numeric"
                  placeholderTextColor="#999"
                />
              </View>

              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.label}>Time available (min)</Text>
                <TextInput
                  style={styles.input}
                  value={time}
                  onChangeText={setTime}
                  placeholder="0"
                  keyboardType="numeric"
                  placeholderTextColor="#999"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Chunks (optional)</Text>
              <TextInput
                style={styles.input}
                value={chunks}
                onChangeText={setChunks}
                placeholder="4"
                keyboardType="numeric"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Split by</Text>
              <View style={styles.splitByContainer}>
                <TouchableOpacity
                  style={[
                    styles.splitByButton,
                    splitBy === 'pages' && styles.splitByButtonActive
                  ]}
                  onPress={() => setSplitBy('pages')}
                >
                  <Text style={[
                    styles.splitByText,
                    splitBy === 'pages' && styles.splitByTextActive
                  ]}>
                    Pages
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.splitByButton,
                    splitBy === 'time' && styles.splitByButtonActive
                  ]}
                  onPress={() => setSplitBy('time')}
                >
                  <Text style={[
                    styles.splitByText,
                    splitBy === 'time' && styles.splitByTextActive
                  ]}>
                    Time
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              style={styles.generateButton}
              onPress={generatePlan}
              disabled={!topic || !pages || !time}
            >
              <Text style={styles.generateButtonText}>Generate Plan</Text>
            </TouchableOpacity>

            {savedPlans.length > 0 && (
              <View style={styles.savedPlansContainer}>
                <Text style={styles.savedPlansTitle}>Saved Plans</Text>
                {savedPlans.map((plan) => (
                  <View key={plan.id} style={styles.planItem}>
                    <View style={styles.planInfo}>
                      <Text style={styles.planName}>{plan.name}</Text>
                      <Text style={styles.planDetails}>
                        {plan.pages} pages • {plan.time} min • {plan.chunks} chunks
                      </Text>
                    </View>
                    <View style={styles.planActions}>
                      <TouchableOpacity
                        style={[styles.planButton, styles.loadButton]}
                        onPress={() => loadPlan(plan)}
                      >
                        <Text style={styles.loadButtonText}>Load</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.planButton, styles.deleteButton]}
                        onPress={() => deletePlan(plan.id)}
                      >
                        <Text style={styles.deleteButtonText}>Delete</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '90%',
    padding: 20,
    paddingBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingTop: 8,
    paddingBottom: 8,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
  },
  closeButton: {
    padding: 8,
  },
  scrollView: {
    maxHeight: '100%',
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: Colors.text,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  splitByContainer: {
    flexDirection: 'row',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  splitByButton: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
  },
  splitByButtonActive: {
    backgroundColor: Colors.primary,
  },
  splitByText: {
    color: '#666',
    fontWeight: '500',
  },
  splitByTextActive: {
    color: '#fff',
  },
  generateButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 24,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  generateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  savedPlansContainer: {
    marginTop: 8,
  },
  savedPlansTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 12,
  },
  planItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  planInfo: {
    flex: 1,
    marginRight: 12,
  },
  planName: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.text,
    marginBottom: 4,
  },
  planDetails: {
    fontSize: 12,
    color: '#888',
  },
  planActions: {
    flexDirection: 'row',
  },
  planButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginLeft: 8,
  },
  loadButton: {
    backgroundColor: '#e8f0fe',
  },
  deleteButton: {
    backgroundColor: '#fef2f2',
  },
  loadButtonText: {
    color: Colors.primary,
    fontWeight: '500',
    fontSize: 12,
  },
  deleteButtonText: {
    color: '#ef4444',
    fontWeight: '500',
    fontSize: 12,
  },
});

export default StudyPlanner;
