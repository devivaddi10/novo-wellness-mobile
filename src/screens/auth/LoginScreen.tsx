"use client"

import { useState } from "react"
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, StatusBar } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useDispatch } from "react-redux"
import { useNavigation } from "@react-navigation/native"
import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { signIn } from "../../store/slices/authSlice"
import { Colors } from "../../theme/colors"
import auth from "@react-native-firebase/auth"

type RootStackParamList = {
  Login: undefined
  Main: undefined
}

type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>

export default function LoginScreen() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const dispatch = useDispatch()
  const navigation = useNavigation<LoginScreenNavigationProp>()

  const onLogin = async () => {
    const trimmedEmail = email.trim()
    if (!trimmedEmail || !password) return

    const cred = await auth().signInWithEmailAndPassword(trimmedEmail, password)
    dispatch(signIn({ email: cred.user.email ?? trimmedEmail }))
    navigation.navigate('Main')
  }

  return (
    <SafeAreaView style={s.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <View style={s.logoWrap}>
        <Image source={require("../../assets/images/logo.png")} style={s.logo} resizeMode="contain" />
      </View>
      <View style={s.card}>
        <Text style={s.title}>Welcome to Novo Wellness</Text>
        <Text style={s.subtitle}>please sign in to access the wellness platform</Text>

        <Text style={s.label}>Email</Text>
        <TextInput
          placeholder="you@example.com"
          placeholderTextColor="#9CA3AF"
          style={s.input}
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={s.label}>Password</Text>
        <TextInput
          placeholder="••••••••"
          placeholderTextColor="#9CA3AF"
          style={s.input}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity onPress={onLogin} style={s.signInBtn}>
          <Text style={s.signInText}>Sign in</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white, paddingHorizontal: 24, justifyContent: 'center', alignItems: 'center' },
  logoWrap: { alignItems: "center", marginBottom: 30 },
  logo: { width: 180, height: 100 },
  card: {
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    shadowColor: Colors.shadow,
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
    elevation: 6,
    width: '90%',
    height: '50%',
    paddingVertical: 20,
    marginBottom: 160,
    alignSelf: 'center',
  },
  title: { fontSize: 18, fontWeight: "600", color: Colors.text, marginBottom: 4, textAlign: 'center' },
  subtitle: { fontSize: 16, color: Colors.textMuted, marginBottom: 16, textAlign: 'center' },
  label: { fontSize: 14, color: Colors.text, fontWeight: "600", marginBottom: 12, lineHeight: 16,marginTop: 22 },
  input: {
    backgroundColor: "#fafbfdff",
    borderRadius: 10, 
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: Colors.text,
    borderWidth: 1.25,
    borderColor: '#c6c9d3ff',
    
  },
  signInBtn: {
    backgroundColor: Colors.primaryLavenderDeep,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 40,
  },
  signInText: {color: Colors.white, 
    fontWeight: "600", 
    fontSize: 16,
    lineHeight: 22,
    },
})
