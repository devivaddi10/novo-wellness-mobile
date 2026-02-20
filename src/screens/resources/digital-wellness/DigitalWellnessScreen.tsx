import React, { useState, useEffect, useRef } from 'react'

import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Linking, Image, Modal, Pressable, Animated, Easing, Dimensions, TextInput } from 'react-native'

import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'

import LinearGradient from 'react-native-linear-gradient'

import Icon from 'react-native-vector-icons/Ionicons'

import type { NativeStackScreenProps } from '@react-navigation/native-stack'

import { Colors } from '../../../theme/colors'
import type { ResourcesStackParamList } from '../../../navigation/ResourcesStack'

type Tone = 'blue' | 'purple' | 'green' | 'orange'



type WhyCard = {

  title: string

  body: string

  icon: string

  tone: Tone

}



type MindfulnessCard = {

  title: string

  body: string

  icon: string

  tone: Tone

  cta: string

  progress?: number

  energy?: number

  showProgress?: boolean

}



type GuidelineItem = {

  title: string

  body: string

  subBody?: string

  icon: string

  tone: Tone

}



const buddyBot = require('../../../assets/images/buddybot.png')



const toneBg: Record<Tone, { backgroundColor: string; borderColor: string }> = {

  blue: { backgroundColor: Colors.cardColors.blue, borderColor: 'rgba(78,155,255,0.25)' },

  purple: { backgroundColor: Colors.purpleSoft, borderColor: 'rgba(76,29,149,0.18)' },

  green: { backgroundColor: Colors.cardColors.green, borderColor: 'rgba(76,195,138,0.25)' },

  orange: { backgroundColor: Colors.orangeSoft, borderColor: 'rgba(236,168,97,0.25)' },

}



const toneText: Record<Tone, string> = {

  blue: Colors.blue,

  purple: Colors.primaryLavenderDeep,

  green: Colors.green,

  orange: Colors.orange,

}



const toneButton: Record<Tone, string> = {

  blue: Colors.blue,

  purple: Colors.purple,

  green: Colors.green,

  orange: Colors.orange,

}



type Scenario = {

  id: number;

  time: string;

  title: string;

  description: string;

  options: {

    id: string;

    text: string;

    subtext: string;

  }[];

};



const scenarios: Scenario[] = [

  {

    id: 1,

    time: '7:15 AM',

    title: 'Getting Ready',

    description: "You're getting dressed. Do you check your phone?",

    options: [

      {

        id: 'constant',

        text: 'Constant checking',

        subtext: 'Phone in hand the whole time'

      },

      {

        id: 'glance',

        text: 'Quick glance',

        subtext: 'Check notifications once'

      },

      {

        id: 'away',

        text: 'Phone stays away',

        subtext: 'Focus on getting ready'

      }

    ]

  },

  // Add more scenarios as needed

];



export default function DigitalWellnessScreen({ navigation }: NativeStackScreenProps<ResourcesStackParamList, 'DigitalWellness'>) {

  const insets = useSafeAreaInsets()

  const [showSimulator, setShowSimulator] = useState(false)

  const [showBreatheAndFlow, setShowBreatheAndFlow] = useState(false)

  const [showChatSmart, setShowChatSmart] = useState(false)

  const [showChatInterface, setShowChatInterface] = useState(false)

  const [showVibeModal, setShowVibeModal] = useState(false)

  const [currentScenario, setCurrentScenario] = useState(0)

  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [message, setMessage] = useState('')

  // State for sliders in the Vibe modal
  const [screenTimeValue, setScreenTimeValue] = useState(5)
  const [socialMedia, setSocialMedia] = useState(5)
  const [notifications, setNotifications] = useState(5)
  const [sleep, setSleep] = useState(5)
  const [anxiety, setAnxiety] = useState(5)


  // Archetype modal state
  const [showArchetypeModal, setShowArchetypeModal] = useState(false)

  

  // Breathing animation states

  const [breathPhase, setBreathPhase] = useState('Breathe In')

  const [cycleCount, setCycleCount] = useState(0)

  const scaleAnim = useRef(new Animated.Value(0.8)).current

  const opacityAnim = useRef(new Animated.Value(0.6)).current

  const startNewDay = () => {

    setCurrentScenario(0)

    setSelectedOption(null)

    setShowSimulator(true)

  }

  

  const exitSimulator = () => {

    setShowSimulator(false)

  }

  

  const startBreatheAndFlow = () => {

    setShowBreatheAndFlow(true)

    startBreathingCycle()

  }

  

  const exitBreatheAndFlow = () => {

    setShowBreatheAndFlow(false)

    setCycleCount(0)

    scaleAnim.setValue(0.8)

    opacityAnim.setValue(0.6)

  }

  

  const startChatSmart = () => {

    setShowChatSmart(true)

  }

  

  const exitChatSmart = () => {

    setShowChatSmart(false)

    setShowChatInterface(false)

  }

  

  const openChatInterface = () => {

    setShowChatInterface(true)

  }

  

  const startBreathingCycle = () => {

    // Reset animations

    scaleAnim.setValue(0.8)

    opacityAnim.setValue(0.6)

    

    // Breathing in (3 seconds)

    Animated.parallel([

      Animated.timing(scaleAnim, {

        toValue: 1.2,

        duration: 3000,

        useNativeDriver: true,

      }),

      Animated.timing(opacityAnim, {

        toValue: 1,

        duration: 3000,

        useNativeDriver: true,

      })

    ]).start(({ finished }) => {

      if (finished) {

        setBreathPhase('Hold')

        // Hold breath (1.5 seconds)

        setTimeout(() => {

          setBreathPhase('Breathe Out')

          // Breathing out (3 seconds)

          Animated.parallel([

            Animated.timing(scaleAnim, {

              toValue: 0.8,

              duration: 3000,

              useNativeDriver: true,

            }),

            Animated.timing(opacityAnim, {

              toValue: 0.6,

              duration: 3000,

              useNativeDriver: true,

            })

          ]).start(({ finished }) => {

            if (finished) {

              setCycleCount(prev => prev + 1)

              // Start next cycle if still in breathe and flow mode

              if (showBreatheAndFlow) {

                setBreathPhase('Breathe In')

                startBreathingCycle()

              }

            }

          })

        }, 1500)

      }

    })

  }

  

  const handleOptionSelect = (optionId: string) => {

    setSelectedOption(optionId)

    // Here you would typically handle the user's choice and move to next scenario

    // For now, we'll just show a simple alert

    setTimeout(() => {

      if (currentScenario < scenarios.length - 1) {

        setCurrentScenario(prev => prev + 1)

        setSelectedOption(null)

      } else {

        // End of scenarios

        setShowSimulator(false)

      }

    }, 1000)

  }



  const whyCards: WhyCard[] = [

    { title: 'Less Digital Stress', body: 'You reduce digital stress by setting boundaries instead of constant scrolling.', icon: 'heart-outline', tone: 'green' },

    { title: 'Sleep Better', body: 'You sleep better because your brain rests without blue light exposure.', icon: 'moon-outline', tone: 'purple' },

    { title: 'Feel Present', body: 'You feel confident being present in real moments without digital distractions.', icon: 'sparkles-outline', tone: 'blue' },

    { title: 'More Time for You', body: 'You save time for hobbies, exercise, or connecting with friends face-to-face.', icon: 'time-outline', tone: 'orange' },

  ]



  const screenTimeGuidelines: GuidelineItem[] = [

    { 

      title: 'Set clear daily limits', 

      body: 'Example: Keep recreational screen time to 1–2 hours. For example, watch a 30‑minute show, then switch to reading or going outside.\n\nBenefit: Frees time for other activities and reduces eye strain.', 

      icon: 'timer-outline', 

      tone: 'green' 

    },

    { 

      title: 'Create tech‑free times and spaces', 

      body: 'Example: Keep devices away during meals, family time, and 30–60 minutes before bed.\n\nBenefit: Supports real conversation and better sleep.', 

      icon: 'walk-outline', 

      tone: 'green' 

    },

    { 

      title: 'Silence non‑essential notifications', 

      body: 'Example: Mute group chats and game alerts during study hours; keep only important alerts on.\n\nBenefit: Cuts distractions and keeps you in control.', 

      icon: 'notifications-off-outline', 

      tone: 'green' 

    }

  ];





  const cyberSafety: GuidelineItem[] = [

  { 

    title: 'Spot cyberbullying early', 

    body: 'Example: Look out for repeated mean messages, rumors, or exclusion. If it happens, tell a trusted adult.',

    subBody: 'Benefit: Helps you act quickly and stay safe.', 

    icon: 'key-outline', 

    tone: 'blue' 

  },

  { 

    title: 'Use privacy controls', 

    body: 'Example: Review and adjust your privacy settings on social media. Keep your profile private and limit who can see your posts.',

    subBody: 'Benefit: Protects your personal information and online presence.',

    icon: 'chatbubble-ellipses-outline', 

    tone: 'blue' 

  },

  { 

    title: 'Practice positive online behavior', 

    body: 'Example: Be kind and respectful in all online interactions. If someone is mean or creepy, block them and tell an adult.',

    subBody: 'Benefit: Creates a safer and more positive online environment for everyone.',

    icon: 'alert-circle-outline', 

    tone: 'blue' 

  },

]

  const mindfulness: MindfulnessCard[] = [

    { 

      title: '"Day in the Life" Simulator', 

      body: 'A resource management game about balance, not perfection.', 

      icon: 'game-controller-outline', 

      tone: 'orange', 

      cta: 'try Now',

      progress: 0.3, // 30% progress

      energy: 75, // Energy level out of 100

      showProgress: true

    },

    { 

      title: 'Breathe and Flow', 

      body: 'A functional breathing and focus utility.', 

      icon: 'leaf-outline', 

      tone: 'green', 

      cta: 'Try Now' 

    },

    { 

      title: 'Chat Smart', 

      body: 'A realistic chat interface mimicking iMessage/WhatsApp.', 

      icon: 'chatbubbles-outline', 

      tone: 'blue', 

      cta: 'Try Now' 

    },

    { 

      title: "What's Your Vibe?", 

      body: 'Discover your digital personality type.', 

      icon: 'pulse-outline', 

      tone: 'purple', 

      cta: 'Try Now' 

    },

  ]



  const scrollTrap = ['more content to scroll']

  const resetJoy = ['Friends laughing together', 'Physical activity', 'Creative expression', 'Learning something new', 'Nature & fresh air','Meaningful reflection']



  const openExternal = (title: string, url: string) => {

    if (!url) {

      console.warn(`No URL provided for: ${title}`);

      return; // Don't navigate if URL is empty

    }

    navigation.navigate('ExternalResource', { title, url });

  }



  const callNumber = (digits: string) => {
    navigation.navigate('Call', { 
      phoneNumber: digits,
      contactName: 'Support' // You can customize this or pass it as a parameter
    });
  }



  // Render the Chat Interface

  if (showChatInterface) {

    return (

      <SafeAreaView style={styles.chatInterfaceContainer}>

        <StatusBar barStyle="dark-content" backgroundColor="#FFF" />

        

        {/* Security Prompt */}

        <View style={styles.securityPrompt}>

          <View style={styles.securityIcon}>

            <Icon name="shield-checkmark" size={24} color="#FF3B30" />

          </View>

          <View style={styles.securityTextContainer}>

            <Text style={styles.securityTitle}>{'Do you know this person?'}</Text>

            <Text style={styles.securitySubtitle}>{'This message is from an unknown number. Be careful with personal info.'}</Text>

          </View>

        </View>

        

        {/* Chat Header */}

        <View style={styles.chatHeader}>

          <TouchableOpacity onPress={() => setShowChatInterface(false)} style={styles.backButton}>

            <Icon name="arrow-back" size={24} color="#000" />

          </TouchableOpacity>

          

          <View style={styles.chatProfile}>

            <View style={styles.chatAvatar}>

              <Icon name="person" size={28} color="#FF8C00" />

            </View>

            <View style={styles.chatInfo}>

              <Text style={styles.chatName}>{'Unknown'}</Text>

              <View style={styles.chatStatusContainer}>

                <View style={styles.onlineDot}>
                  <Text>{'\u00A0'}</Text>
                </View>

                <Text style={styles.chatStatus}>{'Online'}</Text>

              </View>

            </View>

          </View>

          

          <View style={styles.chatHeaderIcons}>

            <TouchableOpacity style={styles.chatHeaderButton}>

              <Icon name="call-outline" size={22} color="#000" />

            </TouchableOpacity>

            <TouchableOpacity style={styles.chatHeaderButton}>

              <Icon name="ellipsis-vertical" size={22} color="#000" />

            </TouchableOpacity>

          </View>

        </View>

        

        {/* Chat Messages */}

        <ScrollView style={styles.chatMessages} contentContainerStyle={styles.chatMessagesContent}>

          <View style={[styles.messageBubble, styles.receivedMessage]}>

            <Text style={styles.messageText}>{'Wanna be friends? I saw your profile'}</Text>

            <Text style={styles.messageTime}>{'9:41 AM'}</Text>

          </View>

          

          <View style={[styles.messageBubble, styles.sentMessage]}>

            <Text style={[styles.messageText, { color: '#FFF' }]}>Hi! How do you know me?</Text>

            <Text style={[styles.messageTime, { textAlign: 'right', color: 'rgba(255,255,255,0.7)' }]}>{'9:42 AM ✓✓'}</Text>

          </View>

        </ScrollView>

        

        {/* Action Buttons */}

        <View style={styles.actionButtonsContainer}>

          <TouchableOpacity style={[styles.actionButton, styles.knowButton]}>

            <Text style={styles.actionButtonText}>{'Yes, I know them'}</Text>

          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionButton, styles.dontKnowButton]}>

            <Text style={[styles.actionButtonText, { color: '#FF3B30' }]}>{'No, I don\'t know them'}</Text>

          </TouchableOpacity>

        </View>

        

        {/* Message Input */}

        <View style={styles.messageInputContainer}>

          <View style={styles.lockContainer}>

            <Icon name="lock-closed" size={14} color="#8E8E93" />

            <Text style={styles.encryptedText}>{'Not your number?'}</Text>

          </View>

          

          <View style={styles.inputWrapper}>

            <TouchableOpacity style={styles.attachmentButton}>

              <Icon name="plus" size={24} color="#007AFF" />

            </TouchableOpacity>

            

            <TextInput

              style={styles.messageInput}

              placeholder="iMessage"

              placeholderTextColor="#8E8E93"

              value={message}

              onChangeText={setMessage}

              multiline

            />

            

            {message ? (

              <TouchableOpacity style={styles.sendButton}>

                <Icon name="arrow-up-circle" size={36} color="#007AFF" />

              </TouchableOpacity>

            ) : (

              <TouchableOpacity style={styles.voiceButton}>

                <Icon name="mic-outline" size={24} color="#FFF" />

              </TouchableOpacity>

            )}

          </View>

        </View>

      </SafeAreaView>

    )

  }

  

  // Render the Chat Smart notification screen

  if (showChatSmart) {

    return (

      <SafeAreaView style={styles.chatSmartContainer}>

        <StatusBar barStyle="dark-content" backgroundColor="#FFF" />

        

        <View style={styles.chatSmartHeader}>

          <TouchableOpacity onPress={exitChatSmart} style={styles.backButton}>

            <Icon name="arrow-back" size={24} color="#000" />

          </TouchableOpacity>

          <Text style={styles.chatSmartTitle}>{'Chat Smart'}</Text>

          <View style={styles.headerRightSpacer} />

        </View>

        

        <View style={styles.chatSmartContent}>
          <View style={styles.messageNotification}>

            <View style={styles.notificationHeader}>

              <Text style={styles.timeText}>9:41</Text>

              <View style={styles.statusIcons}>

                <Icon name="wifi" size={14} color="#000" style={styles.statusIcon} />

              </View>

            </View>

            

            <View style={styles.messageBubble}>

              <Text style={styles.messageText}>Hi! How do you know me?</Text>

              <Text style={[styles.messageText, { fontWeight: 'bold', marginTop: 4 }]}>Wanna be friends? I saw your profile</Text>

              

              <View style={styles.notificationText}>

                <Text style={styles.notificationBody}>

                  {'You received a message from an unknown number. What do you do?'}

                </Text>

              </View>

              

              <TouchableOpacity 

                style={styles.openMessageButton}

                onPress={openChatInterface}

              >

                <Text style={styles.openMessageButtonText}>Open Message</Text>

              </TouchableOpacity>

            </View>

          </View>

        </View>

      </SafeAreaView>

    )

  }



  // Render the Breathe and Flow screen

  if (showBreatheAndFlow) {

    return (

      <SafeAreaView style={styles.breatheContainer}>

        <StatusBar barStyle="dark-content" backgroundColor="#FFF" />

        

        <View style={styles.breatheHeader}>

          <TouchableOpacity onPress={exitBreatheAndFlow} style={styles.backButton}>

            <Icon name="close" size={24} color="#333" />

          </TouchableOpacity>

          <Text style={styles.breatheTitle}>Breathe and Flow</Text>

          <View style={styles.headerRightSpacer} />

        </View>

        

        <View style={styles.breatheContent}>

          <Text style={styles.breathPhaseText}>{breathPhase}</Text>

          

          <View style={styles.circleContainer}>

            <Animated.View 

              style={[

                styles.breathingCircle,

                {

                  transform: [{ scale: scaleAnim }],

                  opacity: opacityAnim,

                },

              ]}

            >

              <LinearGradient 

                colors={['#4F46E5', '#7C3AED']} 

                style={styles.gradientCircle}

                start={{ x: 0, y: 0 }}

                end={{ x: 1, y: 1 }}

              >

                <Text style={styles.breathText}>{breathPhase}</Text>

              </LinearGradient>

            </Animated.View>

          </View>

          

          <Text style={styles.instructionText}>

            Follow the circle's rhythm and colors. Breathe in as it expands, 

            hold as it stays, breathe out as it contracts.

          </Text>

          

          <Text style={styles.cycleCount}>Cycle: {cycleCount}</Text>

        </View>

      </SafeAreaView>

    )

  }



  // Render the simulator screen

  if (showSimulator) {

    return (

      <SafeAreaView style={styles.simulatorContainer}>

        <StatusBar barStyle="dark-content" backgroundColor="#FFF" />

        

        <View style={styles.simulatorHeader}>

          <TouchableOpacity onPress={exitSimulator} style={styles.backButton}>

            <Icon name="arrow-back" size={24} color="#000" />

          </TouchableOpacity>

          <Text style={styles.simulatorHeaderTitle}>"Day in the Life" Simulator</Text>

          <View style={styles.headerRightSpacer} />

        </View>

        

        <ScrollView style={styles.simulatorScrollView}>

          <View style={styles.simulatorContent}>

            {scenarios.length > 0 && (

              <View>

                <View style={styles.scenarioHeader}>

                  <Text style={styles.timeText}>{scenarios[currentScenario].time}</Text>

                  <Text style={styles.progressText}>Scenario {currentScenario + 1}/{scenarios.length}</Text>

                </View>

                

                <View style={styles.scenarioCard}>

                  <Text style={styles.scenarioTitle}>{scenarios[currentScenario].title}</Text>

                  <Text style={styles.scenarioDescription}>{scenarios[currentScenario].description}</Text>

                  

                  <View style={styles.optionsContainer}>

                    {scenarios[currentScenario].options.map((option) => (

                      <TouchableOpacity

                        key={option.id}

                        style={[

                          styles.optionButton,

                          selectedOption === option.id && styles.optionButtonSelected

                        ]}

                        onPress={() => handleOptionSelect(option.id)}

                        disabled={selectedOption !== null}

                      >

                        <Text style={[

                          styles.optionText,

                          selectedOption === option.id && styles.optionTextSelected

                        ]}>

                          {option.text}

                        </Text>

                        <Text style={[

                          styles.optionSubtext,

                          selectedOption === option.id && styles.optionSubtextSelected

                        ]}>

                          {option.subtext}

                        </Text>

                      </TouchableOpacity>

                    ))}

                  </View>

                </View>

              </View>

            )}

          </View>

        </ScrollView>

      </SafeAreaView>

    );

  }



  // Render the main digital wellness screen

  return (

    <SafeAreaView style={styles.container} edges={['bottom']}>

      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />



      <LinearGradient colors={[Colors.primary, Colors.primary]} style={[styles.header, { paddingTop: insets.top + 10 }]}>

        <View style={styles.headerTopRow}>

          <TouchableOpacity style={styles.backBtn} activeOpacity={0.85} onPress={() => navigation.goBack()}>

            <Icon name="chevron-back" size={20} color="#FFF" />

          </TouchableOpacity>

          <Text style={styles.headerTitle}>Digital Wellness</Text>

          <View style={styles.headerRightSpacer}>
            <Text>{'\u00A0'}</Text>
          </View>

        </View>

        <Text style={styles.headerSubtitle} numberOfLines={2}>
          {'Reduce distractions, protect your privacy, and make space for real life.'}
        </Text>

      </LinearGradient>



      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        <View style={styles.sectionCard}>

          <View style={styles.sectionHeaderRow}>

            <View style={styles.sectionHeaderLeft}>

              <Text style={styles.sectionTitle}>Why Digital Habits Matter</Text>

              <Text style={styles.sectionSubtitle}>

                Balanced screen time makes life feel less overwhelming and more manageable.

              </Text>

            </View>

            <Image source={buddyBot} style={styles.sectionMascot} resizeMode="contain" />

          </View>



          <View style={styles.stack}>

            {whyCards.map((c) => (

              <View key={c.title} style={styles.mobileCard}>

                <View style={styles.mobileCardHeaderRow}>

                  <View style={[styles.mobileIconCircle, toneBg[c.tone]]}>

                    <Icon name={c.icon} size={18} color={toneText[c.tone]} />

                  </View>

                  <View style={styles.mobileCardTextCol}>

                    <Text style={styles.mobileCardTitle} numberOfLines={1}>{c.title}</Text>

                    <Text style={styles.mobileCardBody} numberOfLines={2}>{c.body}</Text>

                  </View>

                </View>

              </View>

            ))}

          </View>



          <Text style={styles.smallNote}>

            For example, taking regular screen breaks can help you recharge your mind and body, and a digital-free evening can make sleep come more naturally.

          </Text>

        </View>



        <View style={styles.sectionCard}>

          <Text style={styles.sectionTitle}>Be Smart, Stay Safe</Text>

          <Text style={styles.sectionSubtitle}>Healthy tech habits protect your focus, safety, and peace of mind.</Text>



          <Text style={styles.subTitle}>Screen Time Guidelines</Text>

          <View style={styles.stack}>

            {screenTimeGuidelines.map((g) => (

              <View key={g.title} style={styles.mobileCard}>

                <View style={styles.mobileCardHeaderRow}>

                  <View style={[styles.mobileIconCircle, toneBg[g.tone]]}>

                    <Icon name={g.icon} size={18} color={toneText[g.tone]} />

                  </View>

                  <View style={styles.mobileCardTextCol}>

                    <Text style={styles.mobileCardTitle} numberOfLines={1}>{g.title}</Text>

                    <Text style={styles.mobileCardBody} numberOfLines={2}>{g.body}</Text>

                  </View>

                </View>

              </View>

            ))}

          </View>



          <Text style={[styles.subTitle, { marginTop: 14 }]}>Cyber Safety</Text>

          <View style={styles.stack}>

            {cyberSafety.map((g) => (

              <View key={g.title} style={styles.mobileCard}>

                <View style={styles.mobileCardHeaderRow}>

                  <View style={[styles.mobileIconCircle, toneBg[g.tone]]}>

                    <Icon name={g.icon} size={18} color={toneText[g.tone]} />

                  </View>

                  <View style={styles.mobileCardTextCol}>

                    <Text style={styles.mobileCardTitle} numberOfLines={1}>{g.title}</Text>

                    <Text style={styles.mobileCardBody} numberOfLines={2}>{g.body}</Text>

                  </View>

                </View>

              </View>

            ))}

          </View>

        </View>



        <View style={styles.sectionCard}>

          <Text style={styles.sectionTitle}>Digital Mindfulness</Text>

          <Text style={styles.sectionSubtitle}>Mindfulness starts with small choices — one screen-free moment at a time.</Text>



          <View style={styles.stack}>

            {mindfulness.map((m) => (

              <View key={m.title} style={styles.actionCardMobile}>

                <View style={styles.actionTopRow}>

                  <View style={[styles.actionIconWrap, toneBg[m.tone]]}>

                    <Icon name={m.icon} size={20} color={toneText[m.tone]} />

                  </View>

                  <View style={styles.actionTextCol}>

                    <Text style={styles.actionTitle} numberOfLines={1}>{m.title}</Text>

                    <Text style={styles.actionBody} numberOfLines={2}>{m.body}</Text>

                    

                    {m.showProgress && m.progress !== undefined && (

                      <View style={styles.progressContainer}>

                        <View style={styles.progressBar}>

                          <View 

                            style={[

                              styles.progressFill, 

                              { 

                                width: `${m.progress * 100}%`,

                                backgroundColor: toneButton[m.tone]

                              }

                            ]} 

                          />

                        </View>

                        <Text style={styles.progressText}>

                          {Math.round(m.progress * 100)}% Complete

                        </Text>

                      </View>

                    )}

                    

                    {m.energy !== undefined && (

                      <View style={styles.energyContainer}>

                        <Icon name="flash" size={14} color={Colors.orange} />

                        <Text style={styles.energyText}>

                          {m.energy} Energy

                        </Text>

                      </View>

                    )}

                  </View>

                </View>

                <TouchableOpacity 

                  style={[

                    styles.actionBtn, 

                    { 

                      backgroundColor: toneButton[m.tone],

                      flexDirection: 'row',

                      alignItems: 'center',

                      justifyContent: 'center',

                      gap: 6

                    }

                  ]} 

                  activeOpacity={0.9} 

                  onPress={() => {

                    if (m.title === '"Day in the Life" Simulator') {

                      startNewDay()

                    } else if (m.title === 'Breathe and Flow') {

                      startBreatheAndFlow()

                    } else if (m.title === 'Chat Smart') {

                      startChatSmart()

                    } else if (m.title === 'What\'s Your Vibe?') {

                      setShowVibeModal(true)

                    } else {

                      
                    }

                  }}

                >

                  <Text style={styles.actionBtnText}>{m.cta}</Text>

                  {m.cta === 'Start New Day' && (

                    <Icon name="play" size={14} color="#FFF" />

                  )}

                </TouchableOpacity>

              </View>

            ))}

          </View>

        </View>



        <View style={styles.sectionCard}>

          <Text style={styles.sectionTitle}>Healthy Swaps = Happier Days</Text>

          <Text style={styles.sectionSubtitle}>Every scroll you skip gives you time for what really matters.</Text>



          <View style={styles.stack}>

            <View style={styles.swapCardBad}>

              <View style={styles.swapHeaderBad}>

                <Text style={styles.swapHeaderText}>The Scroll Trap</Text>

              </View>

              <View style={styles.bullets}>

                {scrollTrap.map((t) => (

                  <View key={t} style={styles.bulletRow}>

                    <View style={styles.bulletDot} />

                    <Text style={styles.bulletText}>{t}</Text>

                  </View>

                ))}

              </View>

            </View>



            <View style={styles.swapCardGood}>

              <View style={styles.swapHeaderGood}>

                <Text style={styles.swapHeaderText}>Real Joy</Text>

              </View>

              <View style={styles.bullets}>

                {resetJoy.map((t) => (

                  <View key={t} style={styles.bulletRow}>

                    <View style={styles.bulletDot} />

                    <Text style={styles.bulletText}>{t}</Text>

                  </View>

                ))}

              </View>

            </View>

          </View>

        </View>



        <View style={styles.sectionCard}>

          <Text style={styles.sectionTitle}>When to Ask for Help</Text>

          <View style={styles.helpGrid}>

            <View style={styles.helpCard}>

              <Text style={styles.helpTitle}>Childline India</Text>

              <Text style={styles.helpBody}>24/7 helpline for children and teenagers</Text>

              <TouchableOpacity style={[styles.helpBtn, { backgroundColor: Colors.blue }]} activeOpacity={0.9} onPress={() => callNumber('1098')}>

                <Text style={styles.helpBtnText}>Call: 1098</Text>

              </TouchableOpacity>

            </View>

            <View style={styles.helpCard}>

              <Text style={styles.helpTitle}>NIMHANS</Text>

              <Text style={styles.helpBody}>National Institute of Mental Health and Neurosciences</Text>

              <TouchableOpacity style={[styles.helpBtn, { backgroundColor: Colors.green }]} activeOpacity={0.9} onPress={() => callNumber('08046110007')}>

                <Text style={styles.helpBtnText}>Call: 080-46110007</Text>

              </TouchableOpacity>

            </View>

          </View>

        </View>



        


        <View style={{ height: 24 }} />

      </ScrollView>



      {/* What's Your Vibe? Modal */}

      <Modal
        visible={showVibeModal}
        animationType="slide"
        statusBarTranslucent={true}
        onRequestClose={() => setShowVibeModal(false)}
      >

        <SafeAreaView style={styles.modalOverlay}>

          <View style={styles.modalContainer}>

            <View style={styles.modalHeader}>

              <TouchableOpacity 

                style={styles.closeButton}

                onPress={() => setShowVibeModal(false)}

              >

                <Icon name="close" size={24} color="#000" />

              </TouchableOpacity>

              <Text style={styles.modalTitle}>What's Your Vibe?</Text>

              <View style={{ width: 40 }} /> {/* Spacer for centering the title */}

            </View>

            

            <ScrollView style={styles.modalContent}>

              <View style={styles.sliderContainer}>

                <Text style={styles.sliderLabel}>How often do you find yourself mindlessly scrolling?</Text>

                <View style={styles.sliderRow}>

                  <Text style={styles.sliderMinLabel}>Rarely</Text>

                  <View style={styles.sliderTrack}>

                    <View 

                      style={[

                        styles.sliderFill, 

                        { width: `${(screenTimeValue / 10) * 100}%`, backgroundColor: '#4F46E5' }

                      ]} 

                    />

                    <View 

                      style={[

                        styles.sliderThumb, 

                        { left: `${(screenTimeValue / 10) * 100}%`, marginLeft: -12 }

                      ]}

                    />

                  </View>

                  <Text style={styles.sliderMaxLabel}>Constantly</Text>

                </View>

                

                <Text style={[styles.sliderLabel, { marginTop: 24 }]}>How much time do you spend on social media daily?</Text>

                <View style={styles.sliderRow}>

                  <Text style={styles.sliderMinLabel}>Minimal</Text>

                  <View style={styles.sliderTrack}>

                    <View 

                      style={[

                        styles.sliderFill, 

                        { width: `${(socialMedia / 10) * 100}%`, backgroundColor: '#7C3AED' }

                      ]} 

                    />

                    <View 

                      style={[

                        styles.sliderThumb, 

                        { left: `${(socialMedia / 10) * 100}%`, marginLeft: -12 }

                      ]}

                    />

                  </View>

                  <Text style={styles.sliderMaxLabel}>All day</Text>

                </View>

                

                <Text style={[styles.sliderLabel, { marginTop: 24 }]}>How often do you check your notifications?</Text>

                <View style={styles.sliderRow}>

                  <Text style={styles.sliderMinLabel}>Rarely</Text>

                  <View style={styles.sliderTrack}>

                    <View 

                      style={[

                        styles.sliderFill, 

                        { width: `${(notifications / 10) * 100}%`, backgroundColor: '#4F46E5' }

                      ]} 

                    />

                    <View 

                      style={[

                        styles.sliderThumb, 

                        { left: `${(notifications / 10) * 100}%`, marginLeft: -12 }

                      ]}

                    />

                  </View>

                  <Text style={styles.sliderMaxLabel}>Constantly</Text>

                </View>

                

                <Text style={[styles.sliderLabel, { marginTop: 24 }]}>How often do you use your phone before bed?</Text>

                <View style={styles.sliderRow}>

                  <Text style={styles.sliderMinLabel}>Never</Text>

                  <View style={styles.sliderTrack}>

                    <View 

                      style={[

                        styles.sliderFill, 

                        { width: `${(sleep / 10) * 100}%`, backgroundColor: '#7C3AED' }

                      ]} 

                    />

                    <View 

                      style={[

                        styles.sliderThumb, 

                        { left: `${(sleep / 10) * 100}%`, marginLeft: -12 }

                      ]}

                    />

                  </View>

                  <Text style={styles.sliderMaxLabel}>Every night</Text>

                </View>

                

                <Text style={[styles.sliderLabel, { marginTop: 24 }]}>How often do you feel anxious without your phone?</Text>

                <View style={styles.sliderRow}>

                  <Text style={styles.sliderMinLabel}>Never</Text>

                  <View style={styles.sliderTrack}>

                    <View 

                      style={[

                        styles.sliderFill, 

                        { width: `${(anxiety / 10) * 100}%`, backgroundColor: '#4F46E5' }

                      ]} 

                    />

                    <View 

                      style={[

                        styles.sliderThumb, 

                        { left: `${(anxiety / 10) * 100}%`, marginLeft: -12 }

                      ]}

                    />

                  </View>

                  <Text style={styles.sliderMaxLabel}>Always</Text>

                </View>

              </View>

              

              <TouchableOpacity 

                style={styles.revealButton}

                onPress={() => {

                  setShowVibeModal(false)

                  // Show archetype results after a short delay

                  setTimeout(() => {

                    setShowArchetypeModal(true)

                  }, 300)

                }}

              >

                <Text style={styles.revealButtonText}>Reveal My Archetype</Text>

              </TouchableOpacity>

            </ScrollView>

          </View>

        </SafeAreaView>

      </Modal>



      {/* Archetype Results Modal */}

      <Modal

        animationType="slide"

        transparent={false}

        visible={showArchetypeModal}

        onRequestClose={() => setShowArchetypeModal(false)}

      >

        <SafeAreaView style={styles.archetypeContainer}>

          <View style={styles.archetypeHeader}>

            <TouchableOpacity 

              onPress={() => setShowArchetypeModal(false)}

              style={styles.closeButton}

            >

              <Icon name="close" size={24} color="#000" />

            </TouchableOpacity>

          </View>

          

          <ScrollView style={styles.archetypeContent}>

            <View style={styles.archetypeBadge}>

              <View style={[styles.archetypeCircle, { backgroundColor: '#E0F2FE' }]}>

                <Text style={styles.archetypeEmoji}>

                  <Text>📱</Text>

                </Text>

              </View>

              <Text style={styles.archetypeLabel}>YOUR DIGITAL ARCHETYPE</Text>

              <Text style={styles.archetypeTitle}>The Casual Browser</Text>

              

              <View style={styles.archetypeDescriptionBox}>

                <Text style={styles.archetypeDescription}>

                  You're mindful of your screen time but enjoy staying connected. You have a healthy balance between digital and real-world interactions.

                </Text>

              </View>

            </View>

            

            <View style={styles.improvementSection}>

              <Text style={styles.improvementTitle}>HOW TO IMPROVE</Text>

              

              <View style={styles.tipCard}>

                <View style={styles.tipNumber}>

                  <Text style={styles.tipNumberText}>1</Text>

                </View>

                <Text style={styles.tipText}>

                  Try a digital detox day once a month to reset your relationship with technology.

                </Text>

              </View>

              

              <View style={styles.tipCard}>

                <View style={styles.tipNumber}>

                  <Text style={styles.tipNumberText}>2</Text>

                </View>

                <Text style={styles.tipText}>

                  Set app limits for social media to maintain your healthy habits.

                </Text>

              </View>

              

              <View style={styles.tipCard}>

                <View style={styles.tipNumber}>

                  <Text style={styles.tipNumberText}>3</Text>

                </View>

                <Text style={styles.tipText}>

                  Practice the 20-20-20 rule: every 20 minutes, look at something 20 feet away for 20 seconds.

                </Text>

              </View>

            </View>

            

            <TouchableOpacity 

              style={styles.retakeButton}

              onPress={() => {

                setShowArchetypeModal(false)

                setShowVibeModal(true)

              }}

            >

              <Text style={styles.retakeButtonText}>Retake Quiz</Text>

            </TouchableOpacity>

          </ScrollView>

        </SafeAreaView>

      </Modal>

    </SafeAreaView>

  )

}

const styles = StyleSheet.create({

  container: { flex: 1, backgroundColor: Colors.background },

  

  // Archetype Result Styles

  archetypeContainer: {

    flex: 1,

    backgroundColor: '#FFF',

  },

  archetypeHeader: {

    flexDirection: 'row',

    justifyContent: 'flex-end',

    padding: 15,

  },

  closeButton: {

    padding: 8,

  },

  archetypeContent: {

    flex: 1,

    paddingHorizontal: 20,

  },

  archetypeBadge: {

    alignItems: 'center',

    marginTop: 20,

    marginBottom: 30,

  },

  archetypeCircle: {

    width: 120,

    height: 120,

    borderRadius: 60,

    justifyContent: 'center',

    alignItems: 'center',

    marginBottom: 20,

  },

  archetypeEmoji: {

    fontSize: 50,

  },

  archetypeLabel: {

    fontSize: 12,

    fontWeight: '600',

    color: '#6B7280',

    letterSpacing: 1,

    marginBottom: 8,

  },

  archetypeTitle: {

    fontSize: 28,

    fontWeight: 'bold',

    color: '#111827',

    marginBottom: 20,

    textAlign: 'center',

  },

  archetypeDescriptionBox: {

    backgroundColor: '#F9FAFB',

    borderRadius: 12,

    padding: 20,

    marginTop: 10,

  },

  archetypeDescription: {

    fontSize: 16,

    lineHeight: 24,

    color: '#4B5563',

    textAlign: 'center',

  },

  improvementSection: {

    marginTop: 20,

  },

  improvementTitle: {

    fontSize: 14,

    fontWeight: '600',

    color: '#6B7280',

    marginBottom: 16,

    textAlign: 'center',

    letterSpacing: 1,

  },

  tipCard: {

    flexDirection: 'row',

    alignItems: 'flex-start',

    backgroundColor: '#F3F4F6',

    borderRadius: 12,

    padding: 16,

    marginBottom: 12,

  },

  tipNumber: {

    width: 24,

    height: 24,

    borderRadius: 12,

    backgroundColor: '#3B82F6',

    justifyContent: 'center',

    alignItems: 'center',

    marginRight: 12,

    marginTop: 2,

  },

  tipNumberText: {

    color: '#FFF',

    fontWeight: 'bold',

    fontSize: 14,

  },

  tipText: {

    flex: 1,

    fontSize: 15,

    lineHeight: 22,

    color: '#1F2937',

  },

  retakeButton: {

    backgroundColor: '#3B82F6',

    borderRadius: 12,

    paddingVertical: 16,

    alignItems: 'center',

    marginTop: 30,

    marginBottom: 40,

  },

  retakeButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {

    flex: 1,

    backgroundColor: '#FFF',

  },

  modalContainer: {

    flex: 1,

    backgroundColor: '#FFF',

    paddingTop: 20,

  },

  modalHeader: {

    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',

    padding: 20,

    paddingTop: 10,

    borderBottomWidth: 1,

    borderBottomColor: '#F3F4F6',

    marginBottom: 20,

  },

  modalTitle: {

    fontSize: 22,

    fontWeight: '700',

    color: '#111827',

    textAlign: 'center',

    flex: 1,

  },

  modalContent: {

    flex: 1,

    paddingHorizontal: 20,

  },

  sliderContainer: {

    marginBottom: 20,

  },

  sliderLabel: {

    fontSize: 16,

    fontWeight: '600',

    color: '#1F2937',

    marginBottom: 16,

  },

  sliderRow: {

    flexDirection: 'row',

    alignItems: 'center',

    marginBottom: 8,

  },

  sliderMinLabel: {

    fontSize: 12,

    color: '#6B7280',

    width: 60,

    textAlign: 'left',

  },

  sliderMaxLabel: {

    fontSize: 12,

    color: '#6B7280',

    width: 60,

    textAlign: 'right',

  },

  sliderTrack: {

    flex: 1,

    height: 4,

    backgroundColor: '#E5E7EB',

    borderRadius: 2,

    marginHorizontal: 8,

    position: 'relative',

  },

  sliderFill: {

    height: '100%',

    borderRadius: 2,

    position: 'absolute',

    left: 0,

    top: 0,

  },

  sliderThumb: {

    position: 'absolute',

    width: 24,

    height: 24,

    borderRadius: 12,

    backgroundColor: '#FFF',

    borderWidth: 2,

    borderColor: '#4F46E5',

    top: -10,

    shadowColor: '#000',

    shadowOffset: { width: 0, height: 2 },

    shadowOpacity: 0.1,

    shadowRadius: 4,

    elevation: 2,

  },

  revealButton: {

    backgroundColor: '#4F46E5',

    borderRadius: 12,

    padding: 16,

    alignItems: 'center',

    margin: 20,

    marginTop: 'auto',

    marginBottom: 30,

  },

  revealButtonText: {

    color: '#FFF',

    fontSize: 16,

    fontWeight: '600',

  },

  

  // Security Prompt Styles
  securityPrompt: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8F8',

    padding: 12,

    borderBottomWidth: 1,

    borderBottomColor: '#FFD6D6',

  },

  securityIcon: {

    width: 32,

    height: 32,

    borderRadius: 16,

    backgroundColor: '#FFEBEE',

    justifyContent: 'center',

    alignItems: 'center',

    marginRight: 12,

  },

  securityTextContainer: {

    flex: 1,

  },

  securityTitle: {

    fontSize: 16,

    fontWeight: '600',

    color: '#FF3B30',

    marginBottom: 2,

  },

  securitySubtitle: {

    fontSize: 14,

    color: '#FF3B30',

    opacity: 0.8,

  },



  // Chat Interface Styles

  chatInterfaceContainer: {

    flex: 1,

    backgroundColor: '#FFF',

  },

  chatHeader: {

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'space-between',

    padding: 12,

    backgroundColor: '#FFF',

    borderBottomWidth: 1,

    borderBottomColor: '#E5E5E5',

  },

  chatProfile: {

    flexDirection: 'row',

    alignItems: 'center',

    flex: 1,

    marginLeft: 10,

  },

  chatInfo: {

    flex: 1,

  },

  chatStatusContainer: {

    flexDirection: 'row',

    alignItems: 'center',

    marginTop: 2,

  },

  onlineDot: {

    width: 8,

    height: 8,

    borderRadius: 4,

    backgroundColor: '#34C759',

    marginRight: 6,

  },

  chatAvatar: {

    width: 40,

    height: 40,

    borderRadius: 20,

    backgroundColor: '#FFE8CC',

    justifyContent: 'center',

    alignItems: 'center',

    marginRight: 12,

  },

  chatName: {

    fontSize: 16,

    fontWeight: '600',

    color: '#000',

  },

  chatStatus: {

    fontSize: 12,

    color: '#34C759',

    marginTop: 2,

  },

  chatHeaderIcons: {

    flexDirection: 'row',

    alignItems: 'center',

  },

  chatHeaderButton: {

    padding: 8,

    marginLeft: 10,

  },

  chatMessages: {

    flex: 1,

    backgroundColor: '#F2F2F7',

    paddingTop: 10,

  },

  chatMessagesContent: {

    padding: 16,

  },

  receivedMessage: {

    alignSelf: 'flex-start',

    backgroundColor: '#FFF',

    borderTopLeftRadius: 6,

    borderTopRightRadius: 18,

    borderBottomLeftRadius: 18,

    borderBottomRightRadius: 18,

    marginBottom: 8,

  },

  sentMessage: {

    alignSelf: 'flex-end',

    backgroundColor: '#007AFF',

    borderTopLeftRadius: 18,

    borderTopRightRadius: 6,

    borderBottomLeftRadius: 18,

    borderBottomRightRadius: 18,

    marginBottom: 8,

  },

  // Action Buttons

  actionButtonsContainer: {

    padding: 16,

    backgroundColor: '#F2F2F7',

    borderTopWidth: 1,

    borderTopColor: '#E5E5E5',

  },

  actionButton: {

    padding: 14,

    borderRadius: 10,

    marginBottom: 8,

    alignItems: 'center',

  },

  knowButton: {

    backgroundColor: '#007AFF',

  },

  dontKnowButton: {

    backgroundColor: 'transparent',

    borderWidth: 1,

    borderColor: '#E5E5E5',

  },

  actionButtonText: {

    fontSize: 16,

    fontWeight: '600',

    color: '#FFF',

  },

  lockContainer: {

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'center',

    padding: 8,

  },

  encryptedText: {

    fontSize: 12,

    color: '#8E8E93',

    marginLeft: 4,

  },

  inputWrapper: {

    flexDirection: 'row',

    alignItems: 'center',

    paddingHorizontal: 8,

    paddingBottom: 8,

  },

  messageInputContainer: {

    backgroundColor: '#F2F2F7',

  },

  attachmentButton: {

    padding: 8,

  },

  messageInput: {

    flex: 1,

    backgroundColor: '#FFF',

    borderRadius: 20,

    paddingHorizontal: 16,

    paddingVertical: 8,

    marginHorizontal: 8,

    maxHeight: 100,

    fontSize: 16,

    color: '#000',

  },

  sendButton: {

    padding: 4,

  },

  voiceButton: {

    width: 36,

    height: 36,

    borderRadius: 18,

    backgroundColor: '#007AFF',

alignItems: 'center',

},



// Chat Smart styles

chatSmartContainer: {

flex: 1,

backgroundColor: '#F5F5F5',

justifyContent: 'center',

alignItems: 'center',
  },

  chatSmartHeader: {

    flexDirection: 'row',

    alignItems: 'center',

    padding: 16,

    backgroundColor: '#FFF',

    borderBottomWidth: 1,

    borderBottomColor: '#E5E5E5',

  },

  chatSmartTitle: {

    fontSize: 18,

    fontWeight: 'bold',

    color: '#333',

    marginLeft: 16,

  },

  chatSmartContent: {

    flex: 1,

    justifyContent: 'center',

    alignItems: 'center',

    padding: 20,

  },

  messageNotification: {

    width: '100%',

    maxWidth: 350,

    backgroundColor: '#FFF',

    borderRadius: 16,

    overflow: 'hidden',

    shadowColor: '#000',

    shadowOffset: { width: 0, height: 2 },

    shadowOpacity: 0.1,

    shadowRadius: 8,

    elevation: 3,

  },

  notificationHeader: {

    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',

    padding: 10,

    backgroundColor: '#F5F5F5',

    borderBottomWidth: 1,

    borderBottomColor: '#E5E5E5',

  },

  statusIcons: {

    flexDirection: 'row',

    alignItems: 'center',

  },

  statusIcon: {

    marginLeft: 5,

  },

  messagePreview: {

    padding: 16,

  },

  messageHeader: {

    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',

    marginBottom: 12,

  },

  messageSender: {

    flexDirection: 'row',

    alignItems: 'center',

  },

  avatar: {

    width: 40,

    height: 40,

    borderRadius: 20,

    backgroundColor: '#FFE8CC',

    justifyContent: 'center',

    alignItems: 'center',

    marginRight: 10,

  },

  senderName: {

    fontSize: 16,

    fontWeight: '600',

    color: '#333',

  },

  messageBubble: {

    maxWidth: '80%',

    padding: 12,

    marginBottom: 8,

    borderRadius: 18,

  },

  messageText: {

    fontSize: 16,

    color: '#000',

    marginBottom: 4,

  },

  messageTime: {

    fontSize: 12,

    color: 'rgba(0,0,0,0.5)',

  },

  notificationText: {

    marginBottom: 20,

  },

  notificationBody: {

    fontSize: 15,

    color: '#555',

    lineHeight: 22,

    textAlign: 'center',

  },

  openMessageButton: {

    backgroundColor: '#007AFF',

    borderRadius: 10,

    paddingVertical: 14,

    alignItems: 'center',

  },

  openMessageButtonText: {

    color: '#FFF',

    fontSize: 16,

    fontWeight: '600',

  },



  // Breathe and Flow styles

  breatheContainer: {

    flex: 1,

    backgroundColor: '#FFF',

  },

  breatheHeader: {

    flexDirection: 'row',

    alignItems: 'center',

    padding: 16,

    borderBottomWidth: 1,

    borderBottomColor: '#eee',

  },

  breatheTitle: {

    fontSize: 20,

    fontWeight: 'bold',

    color: '#333',

    marginLeft: 16,

  },

  breatheContent: {

    flex: 1,

    alignItems: 'center',

    padding: 24,

  },

  breathPhaseText: {

    fontSize: 24,

    fontWeight: 'bold',

    color: '#4F46E5',

    marginBottom: 40,

  },

  circleContainer: {

    width: 250,

    height: 250,

    justifyContent: 'center',

    alignItems: 'center',

    marginBottom: 40,

  },

  breathingCircle: {

    width: '100%',

    height: '100%',

    borderRadius: 125,

    overflow: 'hidden',

  },

  gradientCircle: {

    width: '100%',

    height: '100%',

    justifyContent: 'center',

    alignItems: 'center',

  },

  breathText: {

    color: 'white',

    fontSize: 20,

    fontWeight: 'bold',

  },

  instructionText: {

    fontSize: 16,

    color: '#666',

    textAlign: 'center',

    lineHeight: 24,

    marginBottom: 30,

    paddingHorizontal: 20,

  },

  cycleCount: {

    fontSize: 16,

    color: '#888',

    marginTop: 20,

  },



  // Simulator full screen styles

  simulatorContainer: {

    flex: 1,

    backgroundColor: '#FFF',

  },

  simulatorHeader: {

    flexDirection: 'row',

    alignItems: 'center',

    padding: 16,

    borderBottomWidth: 1,

    borderBottomColor: '#eee',

    paddingTop: 10,

  },

  simulatorHeaderTitle: {

    fontSize: 18,

    fontWeight: 'bold',

    color: '#333',

    marginLeft: 16,

  },

  backButton: {

    padding: 8,

  },

  simulatorScrollView: {

    flex: 1,

  },

  simulatorContent: {

    flex: 1,

    padding: 16,

  },

  

  scenarioHeader: {

    flexDirection: 'row',

    justifyContent: 'space-between',

    marginBottom: 16,

  },

  timeText: {

    fontSize: 16,

    fontWeight: '600',

    color: '#666',

  },

  scenarioCard: {

    backgroundColor: '#f8f9fa',

    borderRadius: 12,

    padding: 20,

    marginBottom: 20,

  },

  scenarioTitle: {

    fontSize: 20,

    fontWeight: 'bold',

    color: '#333',

    marginBottom: 8,

  },

  scenarioDescription: {

    fontSize: 16,

    color: '#555',

    marginBottom: 24,

    lineHeight: 22,

  },

  optionsContainer: {

    gap: 12,

  },

  optionButton: {

    borderWidth: 1,

    borderColor: '#ddd',

    borderRadius: 10,

    padding: 16,

    backgroundColor: 'white',

  },

  optionButtonSelected: {

    borderColor: Colors.orange,

    backgroundColor: 'rgba(236, 168, 97, 0.1)',

  },

  optionText: {

    fontSize: 16,

    fontWeight: '600',

    color: '#333',

    marginBottom: 4,

  },

  optionTextSelected: {

    color: Colors.orange,

  },

  optionSubtext: {

    fontSize: 14,

    color: '#777',

  },

  optionSubtextSelected: {

    color: Colors.orange,

  },



  header: { paddingHorizontal: 16, paddingBottom: 16, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },

  headerTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },

  backBtn: {

    width: 36,

    height: 36,

    borderRadius: 18,

    backgroundColor: 'rgba(255,255,255,0.18)',

    alignItems: 'center',

    justifyContent: 'center',

    borderWidth: 1,

    borderColor: 'rgba(255,255,255,0.22)',

  },

  headerRightSpacer: { width: 36, height: 36 },

  headerTitle: { color: '#FFF', fontSize: 20, fontWeight: '800' },

  headerSubtitle: { marginTop: 6, color: 'rgba(255,255,255,0.92)', fontSize: 13, lineHeight: 18 },



  scrollContent: { padding: 16, paddingBottom: 24, paddingTop: 10 },



  sectionCard: {

    backgroundColor: Colors.card,

    borderRadius: 18,

    padding: 14,

    borderWidth: 1,

    borderColor: Colors.border,

    marginBottom: 14,

  },

  sectionTitle: { color: Colors.textPrimary, fontSize: 16, fontWeight: '800' },

  sectionSubtitle: { marginTop: 6, color: Colors.textSecondary, fontSize: 13, lineHeight: 18 },



  sectionHeaderRow: { flexDirection: 'row', alignItems: 'flex-start' },

  sectionHeaderLeft: { flex: 1, paddingRight: 10 },

  sectionMascot: { width: 84, height: 84, marginTop: 2 },



  stack: { marginTop: 12, gap: 12 },

  mobileCard: {

    backgroundColor: Colors.neutral100,

    borderRadius: 16,

    borderWidth: 1,

    borderColor: Colors.border,

    padding: 12,

  },

  mobileCardHeaderRow: { flexDirection: 'row', alignItems: 'flex-start' },

  mobileIconCircle: {

    width: 38,

    height: 38,

    borderRadius: 19,

    alignItems: 'center',

    justifyContent: 'center',

    marginRight: 12,

    borderWidth: 1,

  },

  mobileCardTextCol: { flex: 1 },

  mobileCardTitle: { color: Colors.textPrimary, fontSize: 14, fontWeight: '800', lineHeight: 18 },

  mobileCardBody: { marginTop: 6, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },



  subTitle: { marginTop: 12, color: Colors.primaryLavenderDeep, fontSize: 13, fontWeight: '800' },

  smallNote: { marginTop: 12, color: Colors.textSecondary, fontSize: 12, lineHeight: 16 },



  actionCardMobile: {

    backgroundColor: Colors.neutral100,

    borderRadius: 16,

    borderWidth: 1,

    borderColor: Colors.border,

    padding: 16,

    marginBottom: 12,

  },

  actionTopRow: { flexDirection: 'row', alignItems: 'flex-start' },

  actionIconWrap: { 

    width: 42, 

    height: 42, 

    borderRadius: 21, 

    alignItems: 'center', 

    justifyContent: 'center', 

    marginRight: 12, 

    borderWidth: 1 

  },

  actionTextCol: { flex: 1 },

  actionTitle: { 

    color: Colors.textPrimary, 

    fontSize: 15, 

    fontWeight: '800', 

    lineHeight: 20,

    marginBottom: 4

  },

  actionBody: { 

    color: Colors.textSecondary, 

    fontSize: 13, 

    lineHeight: 18,

    marginBottom: 12

  },

  progressContainer: {

    marginBottom: 12,

  },

  progressBar: {

    height: 8,

    backgroundColor: '#E5E7EB',

    borderRadius: 4,

    overflow: 'hidden',

    marginBottom: 4,

  },

  progressFill: {

    height: '100%',

    borderRadius: 4,

  },

  progressText: {

    fontSize: 11,

    color: Colors.textSecondary,

    fontWeight: '600',

  },

  energyContainer: {

    flexDirection: 'row',

    alignItems: 'center',

    marginBottom: 12,

  },

  energyText: {

    fontSize: 13,

    color: Colors.orange,

    fontWeight: '700',

    marginLeft: 4,

  },

  actionBtn: { 

    marginTop: 4, 

    paddingVertical: 10, 

    paddingHorizontal: 16, 

    borderRadius: 8, 

    alignItems: 'center', 

    alignSelf: 'flex-start',

    minWidth: 140,

  },

  actionBtnText: { 

    color: '#FFF', 

    fontSize: 13, 

    fontWeight: '700',

    textAlign: 'center',

  },



  swapCardBad: { 
    backgroundColor: Colors.neutral100, 
    borderRadius: 16, 
    borderWidth: 1, 
    borderColor: Colors.border, 
    overflow: 'hidden' 
  },

  swapCardGood: { 
    backgroundColor: Colors.neutral100, 
    borderRadius: 16, 
    borderWidth: 1, 
    borderColor: Colors.border, 
    overflow: 'hidden' 
  },

  swapHeaderBad: { 
    backgroundColor: 'rgba(239, 68, 68, 0.10)', 
    paddingVertical: 10, 
    paddingHorizontal: 12 
  },

  swapHeaderGood: { 
    backgroundColor: 'rgba(16, 185, 129, 0.12)', 
    paddingVertical: 10, 
    paddingHorizontal: 12 
  },

  swapHeaderText: { 
    color: Colors.textPrimary, 
    fontSize: 13, 
    fontWeight: '800' 
  },

  bullets: { 
    padding: 12 
  },

  bulletRow: { 
    flexDirection: 'row', 
    alignItems: 'flex-start', 
    marginBottom: 10 
  },

  bulletDot: { 
    width: 6, 
    height: 6, 
    borderRadius: 3, 
    backgroundColor: Colors.textSecondary, 
    marginTop: 6, 
    marginRight: 10 
  },

  bulletText: { 
    flex: 1, 
    color: Colors.textSecondary, 
    fontSize: 12, 
    lineHeight: 16 
  },

  helpGrid: { 
    marginTop: 12 
  },

  helpCard: { 
    backgroundColor: Colors.neutral100, 
    borderRadius: 16, 
    borderWidth: 1, 
    borderColor: Colors.border, 
    padding: 14, 
    marginBottom: 12 
  },

  helpTitle: { 
    color: Colors.textPrimary, 
    fontSize: 14, 
    fontWeight: '800' 
  },

  helpBody: { 
    marginTop: 6, 
    color: Colors.textSecondary, 
    fontSize: 12, 
    lineHeight: 16 
  },

  helpBtn: { 
    marginTop: 10, 
    paddingVertical: 10, 
    paddingHorizontal: 14, 
    borderRadius: 999, 
    alignSelf: 'flex-start' 
  },

  helpBtnText: { 
    color: '#FFF', 
    fontSize: 12, 
    fontWeight: '800' 
  },

  openFullBtn: { 
    marginTop: 6, 
    alignSelf: 'center', 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: Colors.blue, 
    paddingHorizontal: 12, 
    paddingVertical: 10, 
    borderRadius: 999 
  },

  openFullBtnText: { 
    color: '#FFF', 
    fontSize: 12, 
    fontWeight: '800', 
    marginRight: 8 
  }
});

