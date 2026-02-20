import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, TextInput, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors } from '../../../theme/colors';
import type { ResourcesStackParamList } from '../../../navigation/ResourcesStack';
import LinearGradient from 'react-native-linear-gradient';

type Props = NativeStackScreenProps<ResourcesStackParamList, 'SafeGroupRoleCheck'>;

interface RoleCheckItem {
  id: string;
  question: string;
  isPositive: boolean;
  isChecked: boolean;
}

const SafeGroupRoleCheckScreen = ({ navigation }: Props) => {
  const [checklist, setChecklist] = useState<RoleCheckItem[]>([
    { id: '1', question: 'Does everyone get a chance to speak?', isPositive: true, isChecked: false },
    { id: '2', question: 'Are people respectful of different opinions?', isPositive: true, isChecked: false },
    { id: '3', question: 'Is there any pressure to do things you\'re uncomfortable with?', isPositive: false, isChecked: false },
    { id: '4', question: 'Do you feel safe sharing your thoughts?', isPositive: true, isChecked: false },
    { id: '5', question: 'Is there any teasing or put-downs?', isPositive: false, isChecked: false },
    { id: '6', question: 'Are decisions made fairly?', isPositive: true, isChecked: false },
  ]);

  const toggleCheck = (id: string) => {
    setChecklist(checklist.map(item => 
      item.id === id ? { ...item, isChecked: !item.isChecked } : item
    ));
  };

  const calculateScore = () => {
    const total = checklist.length;
    const positiveCount = checklist.filter(item => item.isPositive).length;
    const negativeCount = total - positiveCount;
    
    const positiveChecked = checklist
      .filter(item => item.isPositive && item.isChecked)
      .length;
    
    const negativeUnchecked = checklist
      .filter(item => !item.isPositive && !item.isChecked)
      .length;
    
    return Math.round(((positiveChecked + negativeUnchecked) / total) * 100);
  };

  const score = calculateScore();
  let feedback = '';
  let feedbackColor = Colors.green;

  if (score >= 80) {
    feedback = 'This group seems very supportive and respectful!';
  } else if (score >= 50) {
    feedback = 'This group has some positive aspects, but there\'s room for improvement.';
    feedbackColor = Colors.orange;
  } else {
    feedback = 'This group may not be the healthiest environment. Consider talking to someone you trust.';
    feedbackColor = Colors.accent;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      
      <LinearGradient 
        colors={[Colors.primary, Colors.primary]} 
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-back" size={24} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Safe Group Role Check</Text>
          <View style={styles.headerRight} />
        </View>
      </LinearGradient>

      <ScrollView style={styles.scrollView}>
        <View style={styles.contentContainer}>
          <View style={styles.scoreContainer}>
            <Text style={styles.scoreText}>Group Health Score</Text>
            <View style={[styles.scoreCircle, { borderColor: feedbackColor }]}>
              <Text style={[styles.score, { color: feedbackColor }]}>{score}%</Text>
            </View>
            <Text style={[styles.feedback, { color: feedbackColor }]}>{feedback}</Text>
          </View>

          <View style={styles.checklistContainer}>
            <Text style={styles.checklistTitle}>Group Health Checklist</Text>
            <Text style={styles.checklistSubtitle}>
              Check the boxes that apply to your group. Be honest with yourself!
            </Text>
            
            {checklist.map((item) => (
              <TouchableOpacity 
                key={item.id} 
                style={styles.checklistItem}
                onPress={() => toggleCheck(item.id)}
              >
                <View style={[
                  styles.checkbox, 
                  item.isChecked && styles.checkboxChecked,
                  item.isPositive ? styles.positiveBorder : styles.negativeBorder
                ]}>
                  {item.isChecked && (
                    <Icon 
                      name="checkmark" 
                      size={16} 
                      color={item.isPositive ? Colors.green : Colors.accent} 
                    />
                  )}
                </View>
                <Text style={[
                  styles.checklistText,
                  item.isPositive ? styles.positiveText : styles.negativeText
                ]}>
                  {item.question}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.tipContainer}>
            <View style={styles.tipIcon}>
              <Icon name="bulb-outline" size={20} color={Colors.primary} />
            </View>
            <View>
              <Text style={styles.tipTitle}>Tip</Text>
              <Text style={styles.tipText}>
                A healthy group should make you feel respected, heard, and comfortable. 
                If you often feel uncomfortable or pressured, consider talking to a trusted adult.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingTop: 10,
    paddingBottom: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 10,
  },
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  headerTitle: {
    flex: 1,
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    marginRight: 40, // To balance the back button
  },
  headerRight: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  scoreContainer: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  scoreText: {
    fontSize: 16,
    color: Colors.textPrimary,
    marginBottom: 12,
    fontWeight: '600',
  },
  scoreCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  score: {
    fontSize: 24,
    fontWeight: '700',
  },
  feedback: {
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
  },
  checklistContainer: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  checklistTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  checklistSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 16,
    lineHeight: 18,
  },
  checklistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: 'rgba(0,0,0,0.03)',
  },
  positiveBorder: {
    borderColor: Colors.green,
  },
  negativeBorder: {
    borderColor: Colors.accent,
  },
  checklistText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  positiveText: {
    color: Colors.textPrimary,
  },
  negativeText: {
    color: Colors.textPrimary,
  },
  tipContainer: {
    backgroundColor: 'rgba(138, 97, 255, 0.08)',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  tipIcon: {
    backgroundColor: 'rgba(138, 97, 255, 0.12)',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  tipTitle: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  tipText: {
    color: Colors.textSecondary,
    fontSize: 13,
    lineHeight: 18,
  },
});

export default SafeGroupRoleCheckScreen;
