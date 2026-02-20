import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Image, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors } from '../../../theme/colors';
import type { ResourcesStackParamList } from '../../../navigation/ResourcesStack';
import LinearGradient from 'react-native-linear-gradient';

type Props = NativeStackScreenProps<ResourcesStackParamList, 'DesignSupportCircle'>;

interface SupportPerson {
  id: string;
  name: string;
  relationship: string;
  contact: string;
}

const DesignSupportCircleScreen = ({ navigation }: Props) => {
  const [supportPeople, setSupportPeople] = useState<SupportPerson[]>([]);
  const [newPerson, setNewPerson] = useState({
    name: '',
    relationship: '',
    contact: ''
  });
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddPerson = () => {
    if (newPerson.name && newPerson.relationship && newPerson.contact) {
      setSupportPeople([
        ...supportPeople,
        {
          id: Date.now().toString(),
          ...newPerson
        }
      ]);
      setNewPerson({ name: '', relationship: '', contact: '' });
      setShowAddForm(false);
    }
  };

  const removePerson = (id: string) => {
    setSupportPeople(supportPeople.filter(person => person.id !== id));
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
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
            <Icon name="chevron-back" size={24} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Design Your Support Circle</Text>
          <View style={styles.headerRightSpacer} />
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <Text style={styles.description}>
            Add people you trust and can reach out to when you need help, advice, or just someone to talk to.
          </Text>
          
          {/* Add Support Person Card */}
          <TouchableOpacity 
            style={styles.addCard}
            onPress={() => setShowAddForm(true)}
          >
            <View style={styles.addCardIcon}>
              <Icon name="person-add-outline" size={24} color={Colors.primary} />
            </View>
            <Text style={styles.addCardText}>Add Support Person</Text>
          </TouchableOpacity>

          {/* Support People Grid */}
          <View style={styles.gridContainer}>
            {supportPeople.map((person) => (
              <View key={person.id} style={styles.personCard}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {person.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </Text>
                </View>
                <Text style={styles.personName} numberOfLines={1}>{person.name}</Text>
                <Text style={styles.personRole} numberOfLines={1}>{person.relationship}</Text>
                <TouchableOpacity 
                  style={styles.removeButton}
                  onPress={() => removePerson(person.id)}
                >
                  <Icon name="close" size={16} color={Colors.textSecondary} />
                </TouchableOpacity>
              </View>
            ))}
          </View>

          {/* Add Person Form */}
          {showAddForm && (
            <View style={styles.modalContainer}>
              <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>Add Support Person</Text>
                
                <TextInput
                  style={styles.input}
                  placeholder="Full Name"
                  value={newPerson.name}
                  onChangeText={(text) => setNewPerson({...newPerson, name: text})}
                  placeholderTextColor={Colors.textSecondary}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Relationship (e.g., Friend, Family, Mentor)"
                  value={newPerson.relationship}
                  onChangeText={(text) => setNewPerson({...newPerson, relationship: text})}
                  placeholderTextColor={Colors.textSecondary}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Contact Info (Phone, Email, etc.)"
                  value={newPerson.contact}
                  onChangeText={(text) => setNewPerson({...newPerson, contact: text})}
                  placeholderTextColor={Colors.textSecondary}
                />
                
                <View style={styles.modalButtons}>
                  <TouchableOpacity 
                    style={[styles.modalButton, styles.cancelButton]}
                    onPress={() => setShowAddForm(false)}
                  >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={[styles.modalButton, styles.saveButton]}
                    onPress={handleAddPerson}
                  >
                    <Text style={styles.saveButtonText}>Save</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}
          
          {/* Tip Section */}
          <View style={styles.tipContainer}>
            <Icon name="bulb-outline" size={20} color={Colors.primary} style={styles.tipIcon} />
            <View>
              <Text style={styles.tipTitle}>Tip</Text>
              <Text style={styles.tipText}>
                A strong support circle includes different types of people: friends, family members, teachers, 
                or counselors. Think about who makes you feel heard and supported.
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
    paddingBottom: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    overflow: 'hidden',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerRightSpacer: {
    width: 36,
    height: 36,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
    marginRight: 36, // To balance with the back button
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
    paddingTop: 16,
  },
  content: {
    padding: 16,
  },
  description: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginBottom: 20,
    lineHeight: 22,
    textAlign: 'center',
    paddingHorizontal: 16,
  },
  // Grid Layout
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  
  // Add Card
  addCard: {
    width: '48%',
    aspectRatio: 1,
    backgroundColor: '#FFF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E8E9EF',
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  addCardIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(91, 33, 182, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  addCardText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
    textAlign: 'center',
  },
  
  // Person Card
  personCard: {
    width: '48%',
    aspectRatio: 1,
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E8E9EF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#EDE9FE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#5B21B6',
  },
  personName: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
    textAlign: 'center',
    width: '100%',
  },
  personRole: {
    fontSize: 13,
    color: Colors.textSecondary,
    textAlign: 'center',
    width: '100%',
  },
  removeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  // Modal/Form Styles
  modalContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  modalContent: {
    width: '85%',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: Colors.background,
    borderRadius: 10,
    padding: 14,
    marginBottom: 16,
    fontSize: 15,
    color: Colors.textPrimary,
    borderWidth: 1,
    borderColor: '#E8E9EF',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    backgroundColor: '#F4F4F5',
    marginRight: 8,
  },
  saveButton: {
    backgroundColor: Colors.primary,
    marginLeft: 8,
  },
  cancelButtonText: {
    color: Colors.textSecondary,
    fontWeight: '600',
    fontSize: 15,
  },
  saveButtonText: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: 15,
  },
  
  // Tip Section
  tipContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(91, 33, 182, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
  },
  tipIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  tipTitle: {
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 4,
    fontSize: 14,
  },
  tipText: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
});

export default DesignSupportCircleScreen;
