import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Image,
  StatusBar,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Colors, palette } from '../theme/colors';

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
};

const BuddyBotScreen = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm here to help. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [inputFocused, setInputFocused] = useState(false);

  const formatTime = (d: Date) => {
    try {
      return new Date(d).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    } catch {
      return '';
    }
  };

  const handleSend = () => {
    const normalizedText = inputText
      .replace(/\s*\n\s*/g, ' ')
      .replace(/\s{2,}/g, ' ')
      .trim();
    if (normalizedText) {
      const userMessage: Message = {
        id: Date.now().toString(),
        text: normalizedText,
        sender: 'user',
        timestamp: new Date(),
      };

      setMessages([...messages, userMessage]);
      setInputText('');

      // Simulate bot response
      setTimeout(() => {
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: "I understand. Let me help you with that. How else can I assist you?",
          sender: 'bot',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMessage]);
      }, 1000);
    }
  };

  const bottomOffset = (insets?.bottom || 0) + 8;

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 6 }]}>
        <View style={styles.headerAccentLeft} />
        <View style={styles.headerAccentRight} />
        <View style={styles.headerLeft}>
          <View style={styles.botAvatar}>
            <Image 
              source={require('../assets/images/buddybot.png')} 
              style={styles.botAvatarImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.headerTitle}>BuddyBot</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeButton}>
          <Text style={styles.closeIcon}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <ScrollView 
        style={styles.messagesContainer}
        contentContainerStyle={[styles.messagesContent, { paddingBottom: bottomOffset + 90 }]}
      >
        {messages.map((message) => (
          <View key={message.id} style={styles.messageGroup}>
            <View
              style={[
                styles.messageRow,
                message.sender === 'user' ? styles.userMessageRow : styles.botMessageRow,
              ]}
            >
              {message.sender === 'bot' && (
                <View style={styles.messageBotAvatar}>
                  <Image 
                    source={require('../assets/images/buddybot.png')} 
                    style={styles.messageAvatarImage}
                    resizeMode="contain"
                  />
                </View>
              )}

              {message.sender === 'user' ? (
                <View style={styles.bubbleWrapRight}>
                  <View style={[styles.messageBubble, styles.userBubble, styles.userBubbleSolid]}>
                    <Text style={[styles.messageText, styles.userText]}>{message.text}</Text>
                  </View>
                  <View style={[styles.tail, styles.rightTail, styles.rightTailSolid]} />
                </View>
              ) : (
                <View style={styles.bubbleWrapLeft}>
                  <View style={[styles.messageBubble, styles.botBubble]}>
                    <Text style={[styles.messageText, styles.botText]}>{message.text}</Text>
                  </View>
                  <View style={[styles.tail, styles.leftTail]} />
                </View>
              )}

              {message.sender === 'user' && (
                <View style={styles.messageUserAvatar}>
                  <Image 
                    source={require('../assets/images/profile image.jpg')}
                    style={styles.userAvatarImage}
                    resizeMode="cover"
                  />
                </View>
              )}
            </View>
            <Text
              style={[
                styles.timestamp,
                message.sender === 'user' ? styles.timestampRight : styles.timestampLeft,
              ]}
            >
              {formatTime(message.timestamp)}
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* Input */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <View
          style={[
            styles.inputContainer,
            { position: 'absolute', left: 0, right: 0, bottom: bottomOffset, zIndex: 10 },
          ]}
        >
          <View style={[
            styles.composer,
            { borderColor: inputFocused ? Colors.primaryLavenderDeep : Colors.cardBorder }
          ]}>
            <TextInput
              style={styles.composerInput}
              placeholder="Type here"
              placeholderTextColor={Colors.textLight}
              value={inputText}
              onChangeText={setInputText}
              multiline={false}
              onFocus={() => setInputFocused(true)}
              onBlur={() => setInputFocused(false)}
              selectionColor={Colors.primaryLavenderDeep}
              returnKeyType="send"
              onSubmitEditing={() => inputText.trim() && handleSend()}
            />
          </View>
          <TouchableOpacity style={styles.sendFab} onPress={() => (inputText.trim() ? handleSend() : null)} activeOpacity={0.85}>
            <Text style={styles.sendEmoji}>➤</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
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
    justifyContent: 'space-between',
    backgroundColor: Colors.primaryLavenderDeep,
    paddingHorizontal: 20,
    paddingVertical: 16,
    position: 'relative',
    overflow: 'hidden',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerAccentLeft: {
    position: 'absolute',
    bottom: -10,
    left: -10,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  headerAccentRight: {
    position: 'absolute',
    bottom: -10,
    right: -10,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  botAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  botAvatarImage: {
    width: 28,
    height: 28,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIcon: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  messagesContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  messagesContent: {
    padding: 16,
    paddingBottom: 12,
  },
  messageGroup: {
    marginBottom: 12,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  userMessageRow: {
    justifyContent: 'flex-end',
  },
  botMessageRow: {
    justifyContent: 'flex-start',
  },
  bubbleWrapRight: {
    position: 'relative',
    maxWidth: '82%',
  },
  bubbleWrapLeft: {
    position: 'relative',
    maxWidth: '82%',
  },
  messageBotAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E0F2F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  messageAvatarImage: {
    width: 20,
    height: 20,
  },
  messageUserAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFF0F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
    overflow: 'hidden',
  },
  userAvatarImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  messageBubble: {
    maxWidth: '75%',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    minWidth: 80,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
  },
  userBubble: {
    borderBottomRightRadius: 4,
  },
  userBubbleSolid: {
    backgroundColor: palette.primaryEnd,
  },
  botBubble: {
    backgroundColor: '#F3F4F6',
    borderBottomLeftRadius: 4,
  },
  tail: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 2,
    transform: [{ rotate: '45deg' }],
    top: 12,
  },
  rightTail: {
    right: -6,
  },
  rightTailSolid: {
    backgroundColor: palette.primaryEnd,
  },
  leftTail: {
    left: -6,
    backgroundColor: '#F3F4F6',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'left',
    textAlignVertical: 'center',
    includeFontPadding: false,
    flexShrink: 1,
  },
  userText: {
    color: '#FFFFFF',
  },
  botText: {
    color: '#1F2937',
  },
  timestamp: {
    fontSize: 11,
    color: Colors.textLight,
    marginTop: 4,
  },
  timestampRight: {
    alignSelf: 'flex-end',
    marginRight: 8,
  },
  timestampLeft: {
    alignSelf: 'flex-start',
    marginLeft: 8,
  },
  helpButtonContainer: {
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  helpButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFE3ED',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
  },
  refreshIcon: {
    fontSize: 18,
    color: '#FF4F81',
    fontWeight: '700',
  },
  helpIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  helpText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D97706',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  composer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 24,
    paddingHorizontal: 12,
    paddingVertical: 8,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    marginHorizontal: 0,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  plusCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.purpleSoft,
    marginRight: 8,
  },
  plusText: {
    fontSize: 18,
    color: Colors.primaryLavenderDeep,
    fontWeight: '700',
    lineHeight: 20,
  },
  composerInput: {
    flex: 1,
    minHeight: 40,
    maxHeight: 100,
    paddingHorizontal: 12,
    paddingVertical: 0,
    color: Colors.textPrimary,
    textAlignVertical: 'center',
    fontSize: 16,
    lineHeight: 20,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    marginLeft: 6,
  },
  emojiIcon: {
    fontSize: 18,
    color: Colors.primaryLavenderDeep,
  },
  sendFab: {
    width: 44,
    height: 44,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
    backgroundColor: palette.primaryEnd,
  },
  sendFabDisabled: {
    backgroundColor: Colors.purple, // slightly lighter
    opacity: 0.6,
  },
  sendEmoji: {
    fontSize: 16,
    color: Colors.white,
    fontWeight: '700',
  },
  plusButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFE3ED',
    marginRight: 8,
  },
  plusIcon: {
    fontSize: 20,
    color: '#FF4F81',
    fontWeight: '700',
  },
  input: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
    color: '#1F2937',
    maxHeight: 100,
  },
  micButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  micIcon: {
    fontSize: 18,
  },
  sendButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#14B8A6',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
    marginLeft: 8,
  },
  sendIcon: {
    fontSize: 16,
    color: '#FFFFFF',
    marginRight: 4,
  },
  sendText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default BuddyBotScreen;
