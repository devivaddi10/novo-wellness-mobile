import React, { useEffect, useState} from "react"
import { View, Text, StyleSheet, Animated, Easing, Image, Platform } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import  GradientButton  from "../components/GradientButton"
import { Colors } from "../theme/colors"

type RootStackParamList = {
  Splash: undefined
  Login: undefined
  Home: undefined
}

type SplashScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Splash'>

const SplashScreen = () => {
  const navigation = useNavigation<SplashScreenNavigationProp>()
  const [fadeAnim] = useState(new Animated.Value(0))
  const [scaleAnim] = useState(new Animated.Value(0.85))
  const [rotateAnim] = useState(new Animated.Value(0))

  const handleGetStarted = () => {
    navigation.navigate('Login')
  }

  // Subtle rotate animation for a gentle shine effect
  const spin = rotateAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] })

  useEffect(() => {
    // Fade + bounce scale for logo; subtle continuous spin for accent ring
    const animation = Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500, // Reduced from 700ms
        useNativeDriver: true,
        easing: Easing.out(Easing.ease)
      }),
      Animated.sequence([
        Animated.spring(scaleAnim, {
          toValue: 1.05, // Reduced from 1.08
          friction: 8, // Increased from 5 for faster animation
          tension: 40, // Added tension for snappier animation
          useNativeDriver: true
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 10, // Increased from 7
          tension: 40,
          useNativeDriver: true
        }),
      ]),
      Animated.loop(
        Animated.sequence([
          Animated.timing(rotateAnim, {
            toValue: 1,
            duration: 3000, // Reduced from 4000ms
            easing: Easing.linear,
            useNativeDriver: true
          }),
          Animated.timing(rotateAnim, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true
          }),
        ])
      ),
    ])

    animation.start()

    // Auto navigate after 3 seconds
    const timer = setTimeout(() => {
      navigation.navigate('Login')
    }, 5000) // Reduced from 5000ms

    return () => {
      clearTimeout(timer)
      animation.stop()
    }
  }, [navigation, fadeAnim, scaleAnim, rotateAnim])

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoContainer, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
        <Animated.View style={[styles.logoCircle, { transform: [{ rotate: spin }] }]}>
          <View style={styles.innerCircle} />
        </Animated.View>
        <View style={styles.logoImageContainer}>
        <Image source={require('../assets/images/logo.png')} style={styles.logoImage} 
        resizeMode="contain" 
        />
       
        <Text style={styles.tagline}>Your journey to better mental health</Text>
         </View>
      </Animated.View>

      <View style={styles.footer}>
        <GradientButton
      
          title="Get Started"
          
          onPress={handleGetStarted}
          style={styles.getStartedButton}
        />
        <Text style={styles.versionText}>Version 1.0.0</Text>
      </View>
    </View>
  )
}



const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', padding: 26 },
  logoContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    marginTop: -60,
  },
  logoCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  innerCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  logoImage: { width: 220, height: 90 },
  logoImageContainer: { alignItems: 'center', justifyContent: 'center', marginBottom: 120},
  tagline: { 
    color: Colors.textMuted, 
    fontSize: 13, 
    textAlign: 'center', 
    letterSpacing: 0.2,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif-medium', default: 'System' }) as string,
  },
  footer: { position: 'absolute', bottom: 20, width: '100%', alignItems: 'center', borderRadius: 26 },
  getStartedButton: { width: '80%', height: 70, borderRadius: 26 },
  versionText: {
    color: Colors.textLight,
    fontSize: 12,
    marginBottom: 30,
  },
})
export default SplashScreen;
