import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Linking,
  ScrollView,
  StatusBar,
  Animated,
  Vibration,
  Platform,
  Easing,
  Image,
  type ImageSourcePropType,
} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import Icon from 'react-native-vector-icons/Ionicons'

export function hexToRgba(hex: string, alpha: number) {
  const cleaned = String(hex).replace('#', '').trim()
  const expanded = cleaned.length === 3 ? cleaned.split('').map((c) => c + c).join('') : cleaned
  if (expanded.length !== 6) return `rgba(15, 23, 42, ${alpha})`
  const r = parseInt(expanded.slice(0, 2), 16)
  const g = parseInt(expanded.slice(2, 4), 16)
  const b = parseInt(expanded.slice(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export type BuddySafeTopicId = 'cyberbullying' | 'substance' | 'pressure' | 'harassment'

export const BUDDY_SAFE_TOPICS = [
  {
    id: 'cyberbullying',
    icon: '📱',
    //art: require('../assets/images/buddysafe/cyberbullying.png'),
    title: 'Cyberbullying & Online Harassment',
    subtitle: 'Online threats & harassment',
    description:
      "Digital harassment, social media bullying, and online threats affecting students' mental health and academic performance.",
    articleUrl: 'https://www.novowellness.ai/safety/cyberbullying',
    learnMore: {
      intro:
        "Learn how to recognize, prevent, and respond to cyberbullying and online harassment. You deserve to feel safe online. Let's learn how to protect yourself and others.",
      sections: [
        {
          title: 'Why This Matters',
          body: [
            'The internet is a wonderful place to learn, play, and connect with friends. But sometimes, people use technology to hurt others.',
            'When you know how to stay safe online, you can enjoy all the good things about the internet while protecting yourself and your friends.',
            'You have the power to make the online world a kinder place!',
          ],
        },
        {
          title: 'What Is It?',
          body: [
            'Cyberbullying is when someone uses phones, computers, or social media to hurt, embarrass, or scare another person.',
            'This can include:',
          ],
          bullets: [
            'Sending mean messages or comments',
            'Sharing embarrassing photos or videos without permission',
            'Spreading rumors or lies online',
            'Excluding someone from online groups on purpose',
          ],
        },
        {
          title: 'How It Can Affect You',
          body: [
            "Being bullied online can make you feel sad, angry, scared, or alone. You might not want to go to school or use your phone.",
            'You might have trouble sleeping or feel sick to your stomach. These feelings are completely normal, and it is not your fault if someone is being mean to you online.',
            'Remember, what happens online can feel very real and hurtful.',
          ],
        },
        {
          title: 'Why You Deserve Better',
          body: [
            'Every student deserves to feel safe and respected, both in person and online.',
            'You have the right to learn, grow, and have fun without being hurt by others. No one should make you feel bad about yourself.',
            'You are important, you matter, and there are people who care about you and want to help.',
          ],
        },
        {
          title: 'What You Can Do',
          bullets: [
            "Don't respond to mean messages - block and report the person instead",
            'Save evidence by taking screenshots of bullying messages',
            'Tell a trusted adult like a parent, teacher, or counselor',
            'Keep your personal information private on social media',
            'Use privacy settings to control who can contact you',
            'Take breaks from social media if it makes you feel bad',
          ],
        },
        {
          title: 'If You See It Happening',
          bullets: [
            "Don't share or like mean posts about someone",
            'Send a kind message to the person being bullied',
            'Report the bullying to the app or website',
            'Tell a trusted adult what you have seen',
          ],
        },
        {
          title: 'Your Rights as a Student',
          bullets: [
            'You have the right to feel safe online and offline',
            'You have the right to privacy and respect',
            'You have the right to get help when you need it',
            'You have the right to report bullying without fear',
            'You have the right to use technology for positive purposes',
          ],
        },
        {
          title: 'Good Habits to Stay Safe',
          bullets: [
            'Think before you post - would you say it face-to-face?',
            'Keep passwords private and change them regularly',
            'Only accept friend requests from people you actually know',
            'Talk to parents or teachers about your online experiences',
            'Use kind words online - treat others how you want to be treated',
          ],
        },
      ],
    },
    grad: ['#DDD6FE', '#C7D2FE'],
    pillAccent: ['#8B5CF6', '#6366F1'],
    bg: '#EEF2FF',
    text: '#3730A3',
    iconBg: 'rgba(99, 102, 241, 0.18)',
    helpNow: [
      { title: 'Cyber Crime Helpline', subtitle: '24x7 cybercrime reporting', number: '1930' },
      { title: 'Childline India', subtitle: 'Child protection services', number: '1098' },
      { title: 'National Cyber Security Helpline', subtitle: 'Cyber safety & security support', number: '1930' },
    ],
    preventionTips: [
      'Keep personal information private on social media',
      'Report and block users who send threatening messages',
      'Save evidence of cyberbullying (screenshots)',
      'Talk to trusted adults about online experiences',
    ],
  },
  {
    id: 'substance',
    icon: '🚫',
    //art: require('../assets/images/buddysafe/substanceabuse.png'),
    title: 'Substance Abuse & Violence',
    subtitle: 'Peer pressure & safety',
    description:
      'Understanding substance abuse, peer pressure, and protecting yourself from physical harm.',
    articleUrl: 'https://www.novowellness.ai/safety/substance-abuse-violence',
    learnMore: {
      intro:
        'Stay informed and safe. Learn about the dangers of substance abuse and how to recognize and prevent violence.',
      
      remember:
        'You are stronger than any pressure or threat you might face, and you have the power to make choices that protect your health, safety, and future. True friends will respect your decisions and support you in staying healthy and safe. Every day you choose to stay substance-free and violence-free is a victory for your body, mind, and dreams. You are valuable, you are capable, and you deserve a bright, healthy, and safe future.',
      sections: [
        {
          title: 'Why This Matters',
          body: [
            'Substance abuse and violence can have serious consequences on your health, safety, and future. Understanding the risks and knowing how to protect yourself is crucial for your well-being.',
            'Learning about these challenges and how to handle them helps you make smart, safe choices that protect your body and mind. When you know how to stay safe and say “no” confidently, you can focus on your dreams and goals while keeping yourself protected.',
          ],
        },
        {
          title: 'What Is It?',
          body: [
            'Substance abuse means using drugs, alcohol, or other harmful substances in a way that can hurt your body and mind.',
            'Violence can include physical bullying, hitting, pushing, threats, intimidation, or any behavior that makes you feel unsafe.',
            'This can include:',
          ],
          bullets: [
            'Substance-Related Issues: Being offered cigarettes, alcohol, or drugs',
            'Substance-Related Issues: Peer pressure to try substances',
            'Substance-Related Issues: Being told “everyone is doing it”',
            'Violence & Bullying: Physical hitting, pushing, or hurting',
            'Violence & Bullying: Threatening or intimidating behavior',
            'Violence & Bullying: Damaging your belongings',
          ],
        },
        {
          title: 'How It Can Affect You',
          body: [
            'Both substance abuse and violence can seriously harm your growing body and mind. Substances can affect your memory, concentration, and ability to learn. Violence can cause physical injuries, emotional trauma, and make you feel scared, angry, or sad.',
            'Both can lead to problems at school, fights with family, trouble sleeping, and losing interest in activities you used to love. Most importantly, they can affect your confidence and ability to trust others.',
          ],
        },
        {
          title: 'Why You Deserve Better',
          body: [
            'You deserve to grow up healthy, strong, safe, and free from harm. Your body and mind are developing, and you have the right to protect them from substances and violence.',
            'Real friends will respect your choices and never try to hurt you or pressure you into unsafe situations. You don’t need substances to be fun or cool, and you should never have to fear being hurt by others.',
            'You are already amazing just as you are, and you deserve to feel safe and supported.',
          ],
        },
        {
          title: 'What It Can Look Like',
          bullets: [
            'Friends pushing you to try alcohol, cigarettes, vaping, or drugs',
            'Threats, bullying, or fights linked to substances or gangs',
            'Someone trying to isolate you or take you to an unsafe place',
            'Feeling unsafe at parties, on the way home, or near school',
          ],
        },
        {
          title: 'What You Can Do',
          bullets: [
            "Say a clear 'No' and leave the situation if you can",
            'Stay with trusted friends and avoid isolated areas',
            'Call a trusted adult immediately if you feel unsafe',
            'If there is violence or immediate danger—call emergency services',
            'Choose friends who respect your values and boundaries',
            'Find healthy ways to have fun (sports, music, hobbies)',
            'Talk to trusted adults about pressure or bullying',
            'Document incidents if needed and seek support early',
          ],
        },
        {
          title: 'If Someone Offers You Substances',
          bullets: [
            'Do not accept drinks/food from people you do not trust',
            'Keep your drink with you—do not leave it unattended',
            'Have an exit plan (parent/guardian pickup, safe route home)',
            'If you feel unwell, dizzy, or confused—seek help urgently',
          ],
        },
        {
          title: 'If You See It Happening',
          body: ['If you see friends struggling with substance use or experiencing violence:'],
          bullets: [
            "Don't judge them—show that you care",
            'Encourage them to talk to a trusted adult',
            'Never ignore violence—always report it',
            'Support your friends in getting professional help',
          ],
        },
        {
          title: 'Your Rights as a Student',
          bullets: [
            'You have the right to say no to substances without explanation',
            'You have the right to a safe, violence-free school environment',
            'You have the right to get help if you are struggling or being hurt',
            'You have the right to choose friends who support healthy choices',
          ],
        },
        {
          title: 'Good Habits to Stay Safe',
          bullets: [
            'Build confidence through achievements in school, sports, or hobbies',
            'Surround yourself with positive role models and supportive friends',
            'Practice stress management through exercise, music, or art',
            'Stay aware of your surroundings and trust your instincts',
            'Communicate openly with trusted adults about your concerns',
          ],
        },
      ],
    },
    grad: ['#FED7AA', '#FECACA'],
    pillAccent: ['#FB923C', '#F97316'],
    bg: '#FFF1E7',
    text: '#9A3412',
    iconBg: 'rgba(251, 146, 60, 0.18)',
    helpNow: [
      
      { title: 'Drug De-addiction Helpline', subtitle: 'Free support for substance abuse problems', number: '1800-11-0031' },
      { title: 'NIMHANS Helpline', subtitle: 'Mental health and addiction treatment', number: '080-26995000' },
      { title: 'Youth Helpline', subtitle: 'Support and counseling for young people', number: '1800-233-3330' },
    ],
    preventionTips: [
      'Report incidents to trusted adults or school authorities immediately',
      'Stay in groups, avoid isolated areas, and learn basic self-defense',
      "Confidently say 'NO' to negative peer pressure and choose healthy activities",
      'Document problems and seek help from counselors for safety or addiction issues',
    ],
  },
  {
    id: 'pressure',
    icon: '📚',
    //art: require('../assets/images/buddysafe/academicpressure.png'),
    title: 'Academic Pressure & Mental Health',
    subtitle: 'Stress, anxiety & support',
    description:
      'Extreme academic stress, exam anxiety, and mental health challenges leading to depression and self-harm.',
    articleUrl: 'https://www.novowellness.ai/safety/academic-pressure',
    learnMore: {
      intro:
        'Your mental health is just as important as your grades. Let\'s learn how to balance both.',
    
      remember:
        'Your mental health journey is unique to you, and it\'s okay to have ups and downs. Learning to manage stress and take care of your mind is a life skill that will help you forever. You are capable, you are resilient, and you are enough just as you are. Your wellbeing matters more than any grade, and you have the strength to create balance in your life.',
      sections: [
        {
          title: 'Why This Matters',
          body: [
            'School is important, but so is your happiness and mental health. When you learn how to manage stress and take care of your mind, you can actually do better in your studies AND feel good about yourself. It\'s okay to feel worried sometimes, but you don\'t have to carry that weight alone. Taking care of your mental health helps you become stronger and more successful in everything you do.',
          ],
        },
        {
          title: 'What Is It?',
          body: [
            'Academic pressure happens when the stress of school becomes too much to handle. It can include feelings about:',
          ],
          bullets: [
            'Worrying constantly about grades and test scores',
            'Feeling overwhelmed by homework and assignments',
            'Fear of disappointing parents or teachers',
            'Comparing yourself to other students all the time',
            'Losing sleep or appetite because of school worries',
          ],
        },
        {
          title: 'How It Can Affect You',
          body: [
            'Too much academic pressure can make you feel tired, sad, or worried all the time. You might have headaches, trouble sleeping, or lose interest in things you used to enjoy. Sometimes you might feel like giving up or that you\'re not good enough. You might also feel angry or irritated easily. These feelings can make it even harder to focus on your studies, creating a cycle that feels difficult to break.',
          ],
        },
        {
          title: 'Why You Deserve Better',
          body: [
            'You are so much more than your grades or test scores. You deserve to learn and grow in a way that feels good and healthy. Your worth as a person doesn\'t depend on being perfect in school. You have unique talents and qualities that make you special. Education should help you discover your strengths, not make you feel stressed or sad. You deserve support, understanding, and the chance to learn at your own pace.',
          ],
        },
        {
          title: 'What You Can Do',
          bullets: [
            'Break big tasks into smaller, manageable pieces',
            'Set aside time for activities you enjoy every day',
            'Talk to someone you trust about how you\'re feeling',
            'Practice deep breathing or relaxation when stressed',
            'Get enough sleep and eat healthy foods regularly',
            'Ask for help from teachers when you don\'t understand something',
          ],
        },
        {
          title: 'If You See It Happening',
          body: ['If you notice a friend struggling with academic pressure:'],
          bullets: [
            'Listen without judging and let them know you care',
            'Encourage them to talk to a trusted adult',
            'Invite them to do fun, relaxing activities together',
            'Remind them that their worth isn\'t determined by grades',
            'Tell an adult if you\'re worried about their safety',
          ],
        },
        {
          title: 'Your Rights as a Student',
          bullets: [
            'You have the right to learn in a supportive environment',
            'You have the right to ask for help when you need it',
            'You have the right to make mistakes and learn from them',
            'You have the right to mental health support and counseling',
            'You have the right to a balanced life with time for rest and play',
          ],
        },
        {
          title: 'Good Habits for Mental Wellness',
          bullets: [
            'Create a daily routine that includes study time and fun time',
            'Practice mindfulness or meditation for a few minutes each day',
            'Stay connected with friends and family who support you',
            'Exercise regularly - even a short walk can help reduce stress',
            'Keep a journal to express your thoughts and feelings',
          ],
        },
      ],
    },
    grad: ['#C7D2FE', '#BFDBFE'],
    pillAccent: ['#EC4899', '#A855F7'],
    bg: '#E0F2FE',
    text: '#075985',
    iconBg: 'rgba(2, 132, 199, 0.16)',
    helpNow: [
      { title: 'Mental Health Helpline', subtitle: 'Talk to counselors about stress and anxiety', number: '9152987821' },
      { title: 'iCall Psychosocial Helpline', subtitle: 'Professional mental health support', number: '9152987821' },
      { title: 'Sneha Suicide Prevention', subtitle: 'Crisis support and counseling', number: '044-24640050' },
    ],
    preventionTips: [
      'Practice stress management techniques daily',
      'Maintain work-life balance with hobbies',
      'Seek counseling when feeling overwhelmed',
      'Talk openly about mental health with family',
    ],
  },
  {
    id: 'harassment',
    icon: '🫶',
    //art: require('../assets/images/buddysafe/sexualharashment.png'),
    title: 'Sexual Harassment',
    subtitle: 'Body safety & trusted help',
    description:
      'Recognizing and responding to unsafe situations, body safety, building trust and communication.',
    articleUrl: 'https://www.novowellness.ai/safety/sexual-harassment',
    learnMore: {
      intro:
        'Recognizing and responding to unsafe situations, body safety, building trust and communication.',
      
      remember:
        'You are precious, valuable, and deserving of respect and safety. If someone has hurt you or made you uncomfortable, it is never your fault. You are brave for learning about body safety, and even braver if you speak up about inappropriate behavior. There are many caring adults who want to help and protect you. Your voice matters, your safety matters, and you matter. You deserve to feel safe, respected, and loved just as you are.',
      sections: [
        {
          title: 'Why This Matters',
          body: [
            'Trusting adults and older children should not be dangerous. But in this day and age, learning about how to protect yourself physically is very important.',
            'To safeguard yourself, it is vital to increase sexual safety awareness where you learn about your body, setting boundaries and how to respond to unsafe situations. You deserve to feel safe, respected, and protected at all times.',
          ],
        },
        {
          title: 'What Is It?',
          body: [
            'Child Sexual Abuse is when an adult or older child engages in activities of a sexual nature with a minor (a child aged less than 18 years). This is a criminal offense and is punishable by law.',
            'This can include:',
          ],
          bullets: [
            'Molestation: Touching private parts inappropriately',
            'Indecent exposure: Revealing private parts to a child',
            'Pressuring and forcing: Making you engage in uncomfortable activities',
            'Inappropriate recording: Capturing you in photos or videos',
            'Uncomfortable comments: Saying inappropriate things about your body',
          ],
        },
        {
          title: 'How It Can Affect You',
          body: [
            'Facing these kinds of harassment and abuse can lead to depression, anxiety, fear, and physical injury as well. These people have broken your trust and have taken advantage of your young age.',
            "You might feel confused, scared, angry, or blame yourself. It's important to know that it's never your fault. You might have trouble sleeping, concentrating in school, or feel uncomfortable around certain people. These feelings are normal responses to something that should never happen to you.",
          ],
        },
        {
          title: 'Why You Deserve Better',
          body: [
            'Your body belongs to you, and you have the right to say no to any touch that makes you uncomfortable. You deserve to feel safe, respected, and protected by all the adults in your life.',
            'No one has the right to hurt you, touch you inappropriately, or make you do things that make you uncomfortable. You are precious and valuable, and you deserve relationships that are safe, caring, and respectful. Adults should protect you, not harm you.',
          ],
        },
        {
          title: 'What You Can Do',
          bullets: [
            "Trust your feelings - if something doesn't feel right, it probably isn't",
            'Learn about your body and understand what touches are appropriate',
            'Practice saying “No!” loudly and clearly if someone makes you uncomfortable',
            'Tell a trusted adult immediately if someone touches you inappropriately',
            'Keep telling different adults until someone believes you and helps you',
            'Stay away from people who make you feel uncomfortable or unsafe',
            'Never keep “secrets” about touching - always tell a trusted adult',
          ],
        },
        {
          title: 'If You See It Happening',
          body: ['If you know someone who is being hurt or made uncomfortable:'],
          bullets: [
            'Believe them when they tell you - children rarely lie about this',
            "Tell them it's not their fault and that you care about them",
            'Help them tell a trusted adult who can protect them',
            "If they're too scared to tell, you can tell a trusted adult for them",
            'Be a good friend by supporting them and helping them stay safe',
          ],
        },
        {
          title: 'Your Rights as a Student',
          bullets: [
            'You have the right to say no to any touch that makes you uncomfortable',
            'You have the right to privacy and respect for your body',
            'You have the right to be believed when you report inappropriate behavior',
            'You have the right to get help and protection from trusted adults',
            'You have the right to feel safe at school, home, and everywhere you go',
          ],
        },
        {
          title: 'Prevention Tips',
          bullets: [
            'Build strong relationships with trusted adults who make you feel safe',
            'Learn about body safety and appropriate vs inappropriate touches',
            "Practice speaking up confidently when something doesn't feel right",
            'Stay in groups when possible and avoid being alone with people who make you uncomfortable',
            'Remember that your body belongs to you and you make the rules about who can touch you',
          ],
        },
      ],
    },
    grad: ['#BBF7D0', '#BAE6FD'],
    pillAccent: ['#10B981', '#06B6D4'],
    bg: '#ECFDF5',
    text: '#047857',
    iconBg: 'rgba(52, 211, 153, 0.18)',
    helpNow: [
      { title: 'Childline India/POCSO', subtitle: 'Child protection & rights', number: '1098' },
      { title: 'National Commission for Women (NCW) Helpline', subtitle: 'Report sexual harassment and seek guidance', number: '7827-170-170' },
      { title: 'Women Helpline', subtitle: '24x7 support for women and girls', number: '181' },
    ],
    preventionTips: [
      'Recognize inappropriate behavior and set clear personal boundaries',
      'Report incidents immediately to trusted adults, teachers, or authorities',
      'Stay in safe, well-lit areas and avoid being alone with people you do not trust',
      'Seek help from counselors or helplines for guidance and emotional support',
    ],
  },
] as const

export type BuddySafeTopic = (typeof BUDDY_SAFE_TOPICS)[number]

export type AnimatedPressableProps = {
  onPress: () => void
  rippleColor?: string
  outerStyle?: any
  outerStylePressed?: any
  radius: number
  children:
    | React.ReactNode
    | ((s: { pressed: boolean; highlightOpacity: Animated.Value; sweep: Animated.Value }) => React.ReactNode)
}

export function AnimatedPressable({
  onPress,
  rippleColor,
  outerStyle,
  outerStylePressed,
  radius,
  children,
}: AnimatedPressableProps) {
  const scale = React.useRef(new Animated.Value(1)).current
  const lift = React.useRef(new Animated.Value(0)).current
  const highlightOpacity = React.useRef(new Animated.Value(0)).current
  const sweep = React.useRef(new Animated.Value(0)).current
  const [isPressed, setIsPressed] = React.useState(false)

  const onPressIn = () => {
    setIsPressed(true)
    if (Platform.OS === 'android') Vibration.vibrate(8)
    sweep.setValue(0)
    Animated.parallel([
      Animated.spring(scale, { toValue: 0.97, useNativeDriver: true, speed: 28, bounciness: 0 }),
      Animated.spring(lift, { toValue: -2, useNativeDriver: true, speed: 22, bounciness: 0 }),
      Animated.timing(highlightOpacity, { toValue: 1, duration: 140, useNativeDriver: true }),
      Animated.timing(sweep, { toValue: 1, duration: 260, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
    ]).start()
  }

  const onPressOut = () => {
    setIsPressed(false)
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 18, bounciness: 10 }),
      Animated.spring(lift, { toValue: 0, useNativeDriver: true, speed: 18, bounciness: 10 }),
      Animated.timing(highlightOpacity, { toValue: 0, duration: 180, useNativeDriver: true }),
      Animated.timing(sweep, { toValue: 0, duration: 140, easing: Easing.out(Easing.quad), useNativeDriver: true }),
    ]).start()
  }

  return (
    <View style={[outerStyle, isPressed && outerStylePressed]}>
      <Animated.View style={{ transform: [{ translateY: lift }, { scale }], borderRadius: radius, overflow: 'hidden' }}>
        <Pressable
          onPress={onPress}
          onPressIn={onPressIn}
          onPressOut={onPressOut}
          android_ripple={{ color: rippleColor ?? 'rgba(15, 23, 42, 0.08)' }}
          style={styles.pressableFill}
        >
          {typeof children === 'function' ? children({ pressed: isPressed, highlightOpacity, sweep }) : children}
        </Pressable>
      </Animated.View>
    </View>
  )
}

export default function BuddySafeScreen() {
  const navigation = useNavigation<any>()
  const insets = useSafeAreaInsets()

  const callNumber = (num: string) => {
    const sanitized = String(num).replace(/[^\d+]/g, '')
    return Linking.openURL(`tel:${sanitized}`).catch(() => {})
  }

  const topics = BUDDY_SAFE_TOPICS

  const emergencyCardTheme = {
    bg: '#E8FBF7',
    text: '#0F766E',
  }

  const emergencyCards = [
    {
      id: 'emergency_112',
      icon: 'alert-circle',
      title: 'Emergency',
      number: '112',
      ...emergencyCardTheme,
    },
    {
      id: 'emergency_childline',
      icon: 'people',
      title: 'Childline',
      number: '1098',
      ...emergencyCardTheme,
    },
    {
      id: 'emergency_cyber',
      icon: 'shield-checkmark',
      title: 'Cyber Crime',
      number: '1930',
      ...emergencyCardTheme,
    },
    {
      id: 'emergency_women',
      icon: 'woman',
      title: 'Women Help',
      number: '181',
      ...emergencyCardTheme,
    },
    {
      id: 'emergency_mental',
      icon: 'heart',
      title: 'Mental',
      number: '9152987821',
      ...emergencyCardTheme,
    },
    {
      id: 'emergency_edu',
      icon: 'school',
      title: 'Education',
      number: '1800-11-4477',
      ...emergencyCardTheme,
    },
  ]

  const nationalNumbers = [
    {
      id: 'nat_emergency',
      icon: '🚨',
      title: 'Emergency Services',
      description: 'Police, Fire, Medical Emergency',
      number: '112',
      emergency: true,
      iconBg: 'rgba(239, 68, 68, 0.18)',
    },
    {
      id: 'nat_childline',
      icon: '🧒',
      title: 'Childline India',
      description: 'Child protection & rights',
      number: '1098',
      emergency: false,
      iconBg: 'rgba(99, 102, 241, 0.18)',
    },
    {
      id: 'nat_women',
      icon: '🧕',
      title: 'Women Helpline',
      description: '24x7 support for women and girls',
      number: '181',
      emergency: false,
      iconBg: 'rgba(52, 211, 153, 0.18)',
    },
    {
      id: 'nat_cyber',
      icon: '🛡️',
      title: 'Cyber Crime Helpline',
      description: 'Report cybercrime incidents',
      number: '1930',
      emergency: false,
      iconBg: 'rgba(124, 58, 237, 0.18)',
    },
  ]

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor={styles.safeArea.backgroundColor} />
      <LinearGradient
        colors={['#F7F4FF', '#F1F7FF', '#F4FFFB']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}

      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.headerWrap, { paddingTop: insets.top + 10 }]}>
          <LinearGradient colors={['#F3E8FF', '#EEF2FF']} style={styles.header}>
            <Text style={styles.headerTitle}>BuddySafe</Text>
            <Text style={styles.headerSubtitle}>Student Safety Awareness</Text>
          </LinearGradient>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitleSolo}>Emergency Numbers</Text>
          <View style={styles.emergencyQuickRow}>
            {emergencyCards.map((c) => (
              <AnimatedPressable
                key={c.id}
                onPress={() => callNumber(c.number)}
                rippleColor="rgba(15, 23, 42, 0.08)"
                outerStyle={styles.emergencyQuickShadow}
                outerStylePressed={[
                  styles.emergencyQuickShadowPressed,
                ]}
                radius={20}
              >
                <View
                  style={[
                    styles.emergencyQuickCard,
                    {
                      backgroundColor: (c as any).bg,
                      borderColor: hexToRgba((c as any).text, 0.18),
                    },
                  ]}
                >
                  <View style={styles.emergencyQuickEmoji}>
                    <Icon name={(c as any).icon} size={22} color={(c as any).text} />
                  </View>
                  <Text style={[styles.emergencyQuickLabelCenter, { color: (c as any).text }]} numberOfLines={1}>
                    {c.title}
                  </Text>
                  <Text style={[styles.emergencyQuickNumberCenter, { color: (c as any).text }]} numberOfLines={1}>
                    {c.number}
                  </Text>
                </View>
              </AnimatedPressable>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionCard}>
            
            {topics.map((t) => (
              <AnimatedPressable
                key={t.id}
                onPress={() => navigation.navigate('BuddySafeTopicDetail', { topicId: t.id })}
                rippleColor="rgba(15, 23, 42, 0.06)"
                outerStyle={[styles.topicPremiumShadow, { shadowColor: hexToRgba((t as any).text, 0.22) }]}
                outerStylePressed={[styles.topicPremiumShadowPressed, { shadowColor: hexToRgba((t as any).text, 0.34) }]}
                radius={20}
              >
                {({ highlightOpacity, sweep }) => {
                  const sweepX = sweep.interpolate({ inputRange: [0, 1], outputRange: [-220, 220] })
                  const art = (t as any).art as ImageSourcePropType | undefined
                  const artUri = (t as any).artUri as string | undefined
                  return (
                  <View
                    style={[
                      styles.topicPremiumCard,
                      {
                        backgroundColor: (t as any).bg,
                        borderColor: hexToRgba((t as any).text, 0.22),
                        shadowColor: hexToRgba((t as any).text, 0.18),
                      },
                    ]}
                  >
                    <Animated.View style={[styles.pressHighlight, { opacity: highlightOpacity }]} pointerEvents="none">
                      <LinearGradient
                        colors={['rgba(255,255,255,0.26)', 'rgba(255,255,255,0.00)', 'rgba(255,255,255,0.12)']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.pressHighlightGrad}
                      />
                      <Animated.View
                        style={[styles.pressSweepBand, { transform: [{ translateX: sweepX }, { rotate: '-20deg' }] }]}
                      >
                        <LinearGradient
                          colors={['rgba(255,255,255,0.00)', 'rgba(255,255,255,0.28)', 'rgba(255,255,255,0.00)']}
                          start={{ x: 0, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          style={styles.pressSweepGrad}
                        />
                      </Animated.View>
                    </Animated.View>
                    <View style={styles.topicPremiumRow}>
                      <View style={styles.topicPremiumEmojiCircle}>
                        {art || artUri ? (
                          <Image
                            source={art ? art : { uri: artUri as string }}
                            style={styles.topicPremiumArt}
                            resizeMode="cover"
                          />
                        ) : (
                          <Text style={styles.topicPremiumEmoji}>{t.icon}</Text>
                        )}
                      </View>
                      <Text style={[styles.topicPremiumTitle, { color: (t as any).text }]} numberOfLines={2}>
                        {t.title}
                      </Text>
                      <Text style={[styles.topicPremiumChevron, { color: (t as any).text }]}>›</Text>
                    </View>
                  </View>
                  )
                }}
              </AnimatedPressable>
            ))}
          </View>
        </View>

       
        <View style={styles.section}>
          <View style={styles.noteCard}>
            <Text style={styles.noteTitle}>Note:</Text>
            <Text style={styles.noteText}>
              If you're not able to get the help you need from parents, teachers, or other trusted adults, please
              remember you're not alone. You can call the helplines listed here.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F4FF' },
  scroll: { flex: 1 },
  pressableFill: { flex: 1 },
  headerWrap: { paddingHorizontal: 16, paddingBottom: 10 },
  header: {
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: 'rgba(15, 23, 42, 0.06)',
    shadowColor: 'rgba(15, 23, 42, 0.12)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 22,
    elevation: 6,
  },
  headerTitle: { fontSize: 24, fontWeight: '900', color: '#0F172A' },
  headerSubtitle: { marginTop: 3, fontSize: 13, fontWeight: '700', color: 'rgba(15, 23, 42, 0.62)' },
  pressed: { opacity: 0.94 },

  section: { paddingHorizontal: 16,  },
  sectionTitleSolo: { fontSize: 15, fontWeight: '900', color: '#0F766E', marginBottom: 8 },
  sectionCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderRadius: 22,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(15, 23, 42, 0.06)',
    shadowColor: 'rgba(15, 23, 42, 0.10)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 22,
    elevation: 5,
  },
  sectionTitle: { fontSize: 15, fontWeight: '900', color: '#0F172A', marginBottom: 12 },

  centerTitle: { textAlign: 'center' },
  centerWrap: { alignSelf: 'center', width: '100%', maxWidth: 520 },

  emergencyQuickRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  emergencyQuickCardSpacing: { marginRight: 10 },
  emergencyQuickShadow: {
    width: '32%',
    marginBottom: 10,
    borderRadius: 20,
    shadowColor: 'rgba(15, 23, 42, 0.18)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 5,
  },
  emergencyQuickShadowPressed: {
    shadowColor: 'rgba(15, 23, 42, 0.24)',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 8,
  },
  emergencyQuickCardPress: { flex: 1 },
  emergencyQuickCard: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(15, 23, 42, 0.12)',
    minHeight: 82,
  },
  emergencyQuickEmoji: { marginBottom: 8 },
  emergencyQuickLabelCenter: { fontSize: 13, fontWeight: '800', textAlign: 'center' },
  emergencyQuickNumberCenter: { marginTop: 4, fontSize: 12, fontWeight: '900', textAlign: 'center' },
  emergencyQuickIcon: {
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.34)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.75)',
  },
  emergencyQuickIconText: { fontSize: 16 },
  emergencyQuickLabel: { fontSize: 11, fontWeight: '700', color: 'rgba(15, 23, 42, 0.78)' },
  emergencyQuickNumber: { marginTop: 2, fontSize: 15, fontWeight: '900', color: '#0F172A' },

  emergencyStack: { gap: 12, paddingBottom: 4 },
  emergencyCardPress: { borderRadius: 20, overflow: 'hidden' },
  emergencyCardGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'rgba(15, 23, 42, 0.08)',
    shadowColor: 'rgba(15, 23, 42, 0.14)',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 1,
    shadowRadius: 22,
    elevation: 6,
  },
  emergencyIconGrad: {
    width: 44,
    height: 44,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.75)',
  },
  emergencyIcon: { fontSize: 18 },
  emergencyTitle: { fontSize: 13, fontWeight: '900', color: '#0F172A' },
  emergencyHint: { marginTop: 4, fontSize: 11, fontWeight: '800', color: 'rgba(15, 23, 42, 0.55)' },
  emergencyNumber: { fontSize: 18, fontWeight: '900', color: 'rgba(15, 23, 42, 0.88)' },

  emergencyGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  emergencyGridItem: { width: '48%', marginBottom: 12 },
  emergencyCardTilePress: { borderRadius: 20, overflow: 'hidden' },
  emergencyCardTile: {
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(15, 23, 42, 0.08)',
    shadowColor: 'rgba(15, 23, 42, 0.14)',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 1,
    shadowRadius: 22,
    elevation: 6,
    minHeight: 124,
  },
  emergencyIconGradTile: {
    width: 44,
    height: 44,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.75)',
  },
  emergencyTileTitle: { marginTop: 10, fontSize: 12, fontWeight: '900', color: '#0F172A' },
  emergencyTileNumber: { marginTop: 4, fontSize: 16, fontWeight: '900', color: 'rgba(15, 23, 42, 0.88)' },

  topicPress: { borderRadius: 20, overflow: 'hidden', marginBottom: 12 },
  topicGradCard: {
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: 'rgba(15, 23, 42, 0.06)',
    shadowColor: 'rgba(15, 23, 42, 0.12)',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 1,
    shadowRadius: 22,
    elevation: 5,
  },
  topicNavRow: { flexDirection: 'row', alignItems: 'center' },
  topicIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.70)',
  },
  topicIcon: { fontSize: 18 },
  topicIconWrapBig: {
    width: 46,
    height: 46,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.75)',
  },
  topicIconBig: { fontSize: 20 },
  topicTitle: { flex: 1, fontSize: 14, fontWeight: '900', color: '#0F172A', paddingRight: 10 },
  topicSubtitle: { marginTop: 4, fontSize: 12, fontWeight: '700', color: 'rgba(15, 23, 42, 0.58)' },
  topicChevronNav: { fontSize: 22, fontWeight: '900', color: 'rgba(15, 23, 42, 0.55)' },

  topicRowPress: { borderRadius: 18, overflow: 'hidden', marginBottom: 10 },
  topicRowCard: {
    borderRadius: 18,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: 'rgba(15, 23, 42, 0.06)',
    flexDirection: 'row',
    alignItems: 'center',
  },
  topicIconDot: {
    width: 40,
    height: 40,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.75)',
  },
  topicIconDotText: { fontSize: 18 },
  topicRowTitle: { fontSize: 13, fontWeight: '900', color: '#0F172A' },
  topicRowSubtitle: { marginTop: 3, fontSize: 11, fontWeight: '700', color: 'rgba(15, 23, 42, 0.60)' },

  topicPremiumShadow: {
    borderRadius: 20,
    marginBottom: 12,
    shadowColor: 'rgba(15, 23, 42, 0.18)',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 1,
    shadowRadius: 22,
    elevation: 8,
  },
  topicPremiumShadowPressed: {
    shadowColor: 'rgba(15, 23, 42, 0.24)',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 1,
    shadowRadius: 26,
    elevation: 11,
  },
  topicPremiumCard: {
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'rgba(127, 148, 199, 0.06)',
    minHeight: 74,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  topicPremiumRow: { flexDirection: 'row', alignItems: 'center' },
  topicPremiumEmojiCircle: {
    width: 44,
    height: 44,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.58)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.75)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    overflow: 'hidden',
  },
  topicPremiumArt: { width: '100%', height: '100%' },
  topicPremiumEmoji: { fontSize: 26 },
  topicPremiumTitle: { flex: 1, fontSize: 14, fontWeight: '900', paddingRight: 10 },
  topicPremiumChevron: { fontSize: 24, fontWeight: '900' },

  pressHighlight: {
    ...StyleSheet.absoluteFillObject,
  },
  pressHighlightGrad: {
    flex: 1,
  },
  pressSweepBand: {
    position: 'absolute',
    top: -70,
    bottom: -70,
    width: 120,
  },
  pressSweepGrad: {
    flex: 1,
    borderRadius: 24,
  },

  topicPillShadow: {
    borderRadius: 18,
    marginBottom: 12,
    shadowColor: 'rgba(15, 23, 42, 0.16)',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 7,
  },
  topicPillBase: {
    flexDirection: 'row',
    alignItems: 'stretch',
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(15, 23, 42, 0.06)',
    minHeight: 66,
  },
  topicPillLeft: { flex: 1, paddingVertical: 14, paddingLeft: 14, paddingRight: 10, justifyContent: 'center' },
  topicPillTitle: { fontSize: 13, fontWeight: '900', color: '#0F172A' },
  topicPillSubtitle: { marginTop: 4, fontSize: 11, fontWeight: '700', color: 'rgba(15, 23, 42, 0.62)' },
  topicPillRight: { width: 88, alignItems: 'center', justifyContent: 'center', paddingVertical: 10 },
  topicPillIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.28)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.55)',
  },
  topicPillIconText: { fontSize: 18 },
  topicPillChevron: { marginTop: 6, fontSize: 22, fontWeight: '900', color: 'rgba(255, 255, 255, 0.92)' },

  supportGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  supportCardOuter: { width: '48%', marginBottom: 12 },
  supportCardInner: {
    backgroundColor: 'rgba(255, 255, 255, 0.86)',
    borderRadius: 18,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(15, 23, 42, 0.08)',
    shadowColor: 'rgba(15, 23, 42, 0.10)',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 4,
    minHeight: 128,
  },
  supportMiniCardNew: {
    width: '48%',
    backgroundColor: 'rgba(255, 255, 255, 0.78)',
    borderRadius: 18,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(15, 23, 42, 0.08)',
    shadowColor: 'rgba(15, 23, 42, 0.08)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 18,
    elevation: 3,
    marginBottom: 12,
  },
  supportMiniTopRowNew: { flexDirection: 'row', alignItems: 'flex-start' },
  supportMiniIconWrapNew: {
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.75)',
  },
  supportMiniTitleNew: { fontSize: 12, fontWeight: '900', color: '#0F172A' },
  supportMiniDescNew: { marginTop: 3, fontSize: 10, fontWeight: '700', color: 'rgba(15, 23, 42, 0.62)' },
  supportMiniBottomRowNew: { marginTop: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  supportMiniNumberNew: { fontSize: 12, fontWeight: '900', color: 'rgba(15, 23, 42, 0.86)' },
  callIconPill: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: 'rgba(22, 163, 74, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(22, 163, 74, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  callIconText: { fontSize: 16 },

  callFab: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    width: 38,
    height: 38,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  callFabGrad: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  callFabText: { fontSize: 16 },

  supportIcon: { fontSize: 18 },

  noteCard: {
    backgroundColor: 'rgba(37, 99, 235, 0.08)',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(37, 99, 235, 0.14)',
    borderLeftWidth: 4,
    borderLeftColor: '#2563EB',
  },
  noteTitle: { fontSize: 12, fontWeight: '900', color: '#1D4ED8', marginBottom: 6 },
  noteText: { fontSize: 12, fontWeight: '700', color: 'rgba(15, 23, 42, 0.72)', lineHeight: 18 },
})
