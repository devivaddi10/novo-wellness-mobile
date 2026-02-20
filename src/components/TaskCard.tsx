// src/components/TaskCard.tsx
import React from 'react'
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground, Image } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { Colors } from '../theme/colors'

const TaskCard = ({
  title,
  difficulty,
  minutes,
  duration,
  points,
  gradientColors,
  mascot,
  imageUrl,
  imageSource,
  onPress,
}: {
  title: string
  difficulty: string
  minutes?: number
  duration?: string
  points: number
  gradientColors: string[]
  mascot?: string
  imageUrl?: string
  imageSource?: any
  onPress?: () => void
}) => {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.8} onPress={onPress}>
      <ImageBackground
        source={imageSource || (imageUrl ? { uri: imageUrl } : undefined)}
        style={styles.imageBackground}
        imageStyle={styles.imageBg}
        resizeMode="cover"
      >
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.6)']}
          style={styles.gradientOverlay}
        >
          <Text style={styles.title}>{title}</Text>
        </LinearGradient>
      </ImageBackground>
    </TouchableOpacity>
  )
}



const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    overflow: 'hidden',
    flex: 1,
    aspectRatio: 0.85,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  imageBackground: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  imageBg: {
    borderRadius: 20,
  },
  gradientOverlay: {
    width: '100%',
    paddingHorizontal: 12,
    paddingBottom: 12,
    paddingTop: 40,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    justifyContent: 'flex-end',
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
})
export default TaskCard