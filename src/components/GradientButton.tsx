import React, { useState } from "react"
import { Pressable, Text, StyleSheet, View, type ViewStyle } from "react-native"
import LinearGradient from "react-native-linear-gradient"
import { palette } from "../theme/colors"

type Props = {
  title: string
  onPress?: () => void
  style?: ViewStyle
  loading?: boolean
  disabled?: boolean
}

const GradientButton: React.FC<Props> = ({ title, onPress, style, loading, disabled }) => {
  const [active, setActive] = useState(false)
  const isDisabled = disabled || loading
  const holdMs = 350

  const handlePressIn = () => setActive(true)
  const handlePressOut = () => setTimeout(() => setActive(false), holdMs)
  const handlePress = () => setTimeout(() => onPress?.(), holdMs)

  return (
    <Pressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      disabled={isDisabled}
      // Ripple removed to make color inversion clearly visible
      style={[style, isDisabled && styles.disabled]}
      accessibilityRole="button"
      accessibilityLabel={title}
    >
      {active ? (
        <View style={[styles.container, styles.containerPressed]}>
          <Text style={[styles.text, styles.textPressed]}>
            {loading ? "Please wait…" : title}
          </Text>
        </View>
      ) : (
        <LinearGradient
          colors={[palette.primaryStart, palette.primaryEnd]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={[styles.container]}
        >
          <Text style={[styles.text, styles.textDefault]}>
            {loading ? "Please wait…" : title}
          </Text>
        </LinearGradient>
      )}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    
  },
  containerPressed: { backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: palette.primaryEnd },
  fill: { width: '100%', height: '100%' },
  
  disabled: { opacity: 0.6 },
  text: {
    fontWeight: "700",
    fontSize: 16,
    letterSpacing: 0.3,
  },
  textDefault: { color: "#FFFFFF" },
  textPressed: { color: palette.primaryEnd },
  // textPressed: { color: palette.primaryEnd },
})
export default GradientButton
