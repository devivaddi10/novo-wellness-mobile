import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors } from '../../theme/colors';
import PositiveSelfTalkModal from '../../components/PositiveSelfTalkModal';

const PositiveSelfTalkScreen = ({ navigation }: any) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [completedAffirmations, setCompletedAffirmations] = useState<string[]>([]);

  const handleOpenModal = () => {
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
  };

  const handleCompleteAffirmations = (affirmations: string[]) => {
    setCompletedAffirmations(affirmations);
    setIsModalVisible(false);
    // Here you could also save the affirmations to AsyncStorage or your state management
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Icon name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Positive Self-Talk</Text>
        <View style={styles.headerRight}>
          <Text>{''}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Positive Self-Talk</Text>
        <Text style={styles.subtitle}>
          Write kind sentences about yourself to build self-confidence and positive thinking.
        </Text>

        <TouchableOpacity 
          style={styles.button} 
          onPress={handleOpenModal}
          activeOpacity={0.8}
        >
          <Icon name="pencil" size={20} color="#FFF" style={styles.buttonIcon} />
          <Text style={styles.buttonText}>Write Affirmations</Text>
        </TouchableOpacity>

        {completedAffirmations.length > 0 && (
          <View style={styles.completedContainer}>
            <Text style={styles.completedTitle}>Your Affirmations:</Text>
            {completedAffirmations.map((affirmation, index) => (
              <View key={index} style={styles.affirmationItem}>
                <Text style={styles.affirmationText}>• {affirmation}</Text>
              </View>
            ))}
          </View>
        )}
      </View>

      <PositiveSelfTalkModal
        visible={isModalVisible}
        onClose={handleCloseModal}
        onComplete={handleCompleteAffirmations}
      />
    </SafeAreaView>
  );
};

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
    paddingTop: 12,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    flex: 1,
    textAlign: 'center',
    marginRight: 40,
  },
  headerRight: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#4B5563',
    marginBottom: 32,
    textAlign: 'center',
    lineHeight: 24,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: Colors.purple,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonIcon: {
    marginRight: 10,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  completedContainer: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  completedTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  affirmationItem: {
    marginBottom: 8,
  },
  affirmationText: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 22,
  },
});

export default PositiveSelfTalkScreen;
