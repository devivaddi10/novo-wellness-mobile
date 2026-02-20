import React, { useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors } from '../../../theme/colors';

type CallScreenParams = {
  Call: {
    phoneNumber: string;
    contactName?: string;
  };
};

const CallScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<CallScreenParams, 'Call'>>();
  const { phoneNumber, contactName } = route.params;

  const handleEndCall = () => {
    navigation.goBack();
  };

  // Simulate call status
  const [callStatus, setCallStatus] = React.useState('Calling...');
  const [callDuration, setCallDuration] = React.useState(0);

  useEffect(() => {
    // Simulate call being answered after 2 seconds
    const timer = setTimeout(() => {
      setCallStatus('In Call');
    }, 2000);

    // Set up call duration counter
    const interval = setInterval(() => {
      setCallDuration(prev => prev + 1);
    }, 1000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Call</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Icon name="person" size={80} color="#FFF" />
          </View>
        </View>

        <Text style={styles.contactName}>
          {contactName || phoneNumber}
        </Text>
        
        <Text style={styles.callStatus}>
          {callStatus} {callStatus === 'In Call' ? formatDuration(callDuration) : ''}
        </Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.button, styles.endCallButton]} 
          onPress={handleEndCall}
        >
          <Icon name="call" size={30} color="#FFF" />
          <Text style={styles.buttonText}>End Call</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  avatarContainer: {
    marginBottom: 24,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactName: {
    fontSize: 24,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  callStatus: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  footer: {
    padding: 24,
    alignItems: 'center',
  },
  button: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  endCallButton: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: '#FFF',
    marginTop: 8,
    fontSize: 12,
  },
});

export default CallScreen;
