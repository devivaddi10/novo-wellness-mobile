import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Pressable, Modal } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors } from '../../../theme/colors';
import type { ResourcesStackParamList } from '../../../navigation/ResourcesStack';

type Props = NativeStackScreenProps<ResourcesStackParamList, 'ActiveListeningLab'>;

const ActiveListeningLabScreen = ({ navigation }: Props) => {
  const [selectedProblem, setSelectedProblem] = useState<string | null>(null);
  const [selectedReply, setSelectedReply] = useState<string | null>(null);

  const problemOptions = [
    "It skips caring and goes to strategy.",
    "It asks what's happening.",
    "It validates the fear."
  ];

  const replyOptions = [
    "Just block everyone.",
    "It doesn't matter.",
    "That sounds scary. Do you want to tell me what's going on?"
  ];

  const handleNext = () => {
    // Navigate back to PeerSupportSharing screen
    navigation.navigate('PeerSupportSharing');
  };
  
  // Handle back button press
  const handleBack = () => {
    navigation.navigate('PeerSupportSharing');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="chevron-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Active Listening Lab</Text>
      </View>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.description}>
            Walk through short chats and repair replies so your friend feels heard.
          </Text>
          
          <View style={styles.chatBubble}>
            <Text style={styles.chatName}>Friend</Text>
            <View style={styles.chatMessage}>
              <Text>I'm scared about a rumor about me.</Text>
            </View>
          </View>
          
          <View style={[styles.chatBubble, styles.userChatBubble]}>
            <Text style={styles.chatName}>You (needs repair)</Text>
            <View style={[styles.chatMessage, styles.userChatMessage]}>
              <Text>Ignore it, it'll die.</Text>
            </View>
          </View>
          
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>What's the problem with this reply?</Text>
            {problemOptions.map((option, index) => (
              <Pressable 
                key={index} 
                style={[styles.option, selectedProblem === option && styles.optionSelected]}
                onPress={() => setSelectedProblem(option)}
              >
                <View style={styles.radioOuter}>
                  {selectedProblem === option && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.optionText}>{option}</Text>
              </Pressable>
            ))}
          </View>
          
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Now pick a better reply.</Text>
            {replyOptions.map((option, index) => (
              <Pressable 
                key={index} 
                style={[styles.option, selectedReply === option && styles.optionSelected]}
                onPress={() => setSelectedReply(option)}
              >
                <View style={styles.radioOuter}>
                  {selectedReply === option && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.optionText}>{option}</Text>
              </Pressable>
            ))}
          </View>
          
          <Text style={styles.hintText}>
            Hint: Look for the choice that respects and reflects their feelings.
          </Text>
          
          <View style={styles.progressContainer}>
            <Text style={styles.progressText}>Scenario 1 of 2</Text>
          </View>
          
          <TouchableOpacity 
            style={[styles.nextButton, (!selectedProblem || !selectedReply) && styles.nextButtonDisabled]} 
            disabled={!selectedProblem || !selectedReply}
            onPress={handleNext}
          >
            <Text style={styles.nextButtonText}>Next scenario</Text>
          </TouchableOpacity>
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
    paddingBottom: 40, // Increased bottom padding
    paddingTop: 10, // Added some top padding
  },
  content: {
    padding: 16,
  },
  description: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginBottom: 20,
    lineHeight: 22,
  },
  chatBubble: {
    marginBottom: 16,
  },
  userChatBubble: {
    marginBottom: 24,
  },
  chatName: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 4,
    fontWeight: '600',
  },
  chatMessage: {
    backgroundColor: '#F5F5F5',
    padding: 12,
    borderRadius: 16,
    borderTopLeftRadius: 4,
    alignSelf: 'flex-start',
    maxWidth: '85%',
  },
  userChatMessage: {
    backgroundColor: Colors.primaryLavender,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 4,
    alignSelf: 'flex-end',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 8,
    backgroundColor: '#FFF',
  },
  optionSelected: {
    borderColor: Colors.primary,
    backgroundColor: 'rgba(76,29,149,0.05)',
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.textSecondary,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioInner: {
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
  hintText: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontStyle: 'italic',
    marginBottom: 16,
    lineHeight: 20,
  },
  progressContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  progressText: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  nextButton: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 30,
    marginHorizontal: 16,
  },
  nextButtonDisabled: {
    opacity: 0.5,
  },
  nextButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default ActiveListeningLabScreen;
