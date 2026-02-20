import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors } from '../../../theme/colors';

const { width } = Dimensions.get('window');

const MUSIC_OPTIONS = [
  {
    id: 'nature',
    title: 'Nature Sounds',
    description: 'Soothing sounds of nature to relax your mind',
    duration: '30 min',
    icon: 'leaf-outline',
    color: '#4CAF50',
    tracks: [
      'Rainfall in the Forest',
      'Ocean Waves',
      'Mountain Stream',
      'Thunderstorm',
      'Birds Chirping'
    ]
  },
  {
    id: 'instrumental',
    title: 'Instrumental',
    description: 'Calming instrumental music for focus and relaxation',
    duration: '45 min',
    icon: 'musical-notes-outline',
    color: '#2196F3',
    tracks: [
      'Piano Meditation',
      'Classical Guitar',
      'Ambient Strings',
      'Flute Melodies',
      'Harp Harmonies'
    ]
  },
  {
    id: 'binaural',
    title: 'Binaural Beats',
    description: 'Brainwave entrainment for deep relaxation',
    duration: '1 hour',
    icon: 'pulse-outline',
    color: '#9C27B0',
    tracks: [
      'Deep Theta Waves',
      'Alpha Relaxation',
      'Delta Sleep',
      'Focus & Concentration',
      'Stress Relief'
    ]
  },
  {
    id: 'guided',
    title: 'Guided Meditation',
    description: 'Voice-guided sessions for mindfulness',
    duration: '20 min',
    icon: 'mic-outline',
    color: '#FF9800',
    tracks: [
      'Body Scan Relaxation',
      'Loving-Kindness',
      'Breath Awareness',
      'Progressive Relaxation',
      'Mountain Meditation'
    ]
  }
];

const MusicTherapyScreen = ({ navigation }: any) => {
  const [selectedOption, setSelectedOption] = useState<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [progress, setProgress] = useState(0);
  
  const selectOption = (option: any) => {
    setSelectedOption(option);
    setCurrentTrack(0);
    setProgress(0);
    setIsPlaying(false);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    if (selectedOption && currentTrack < selectedOption.tracks.length - 1) {
      setCurrentTrack(currentTrack + 1);
      setProgress(0);
      setIsPlaying(true);
    }
  };

  const prevTrack = () => {
    if (currentTrack > 0) {
      setCurrentTrack(currentTrack - 1);
      setProgress(0);
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    let interval: any = null;
    
    if (isPlaying && progress < 100) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 0.5;
        });
      }, 1000);
    } else if (progress >= 100) {
      setIsPlaying(false);
    }

    return () => clearInterval(interval);
  }, [isPlaying, progress]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Icon name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Music Therapy</Text>
        <View style={styles.headerRight} />
      </View>

      {!selectedOption ? (
        <ScrollView style={styles.content}>
          <Text style={styles.subtitle}>Choose a music category to help you relax and focus</Text>
          
          {MUSIC_OPTIONS.map((option) => (
            <TouchableOpacity 
              key={option.id}
              style={[styles.optionCard, { borderLeftColor: option.color }]}
              onPress={() => selectOption(option)}
              activeOpacity={0.8}
            >
              <View style={[styles.optionIcon, { backgroundColor: option.color + '20' }]}>
                <Icon name={option.icon} size={24} color={option.color} />
              </View>
              <View style={styles.optionInfo}>
                <Text style={styles.optionTitle}>{option.title}</Text>
                <Text style={styles.optionDescription}>{option.description}</Text>
                <View style={styles.optionMeta}>
                  <View style={styles.metaItem}>
                    <Icon name="time-outline" size={14} color={Colors.textSecondary} />
                    <Text style={styles.metaText}>{option.duration}</Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Icon name="musical-notes-outline" size={14} color={Colors.textSecondary} />
                    <Text style={styles.metaText}>{option.tracks.length} tracks</Text>
                  </View>
                </View>
              </View>
              <Icon name="chevron-forward" size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
          ))}
        </ScrollView>
      ) : (
        <View style={styles.playerContainer}>
          <View style={styles.albumArtContainer}>
            <View style={[styles.albumArt, { backgroundColor: selectedOption.color + '20' }]}>
              <Icon name={selectedOption.icon} size={80} color={selectedOption.color} />
            </View>
          </View>
          
          <View style={styles.trackInfo}>
            <Text style={styles.trackTitle}>
              {selectedOption.tracks[currentTrack]}
            </Text>
            <Text style={styles.albumTitle}>{selectedOption.title}</Text>
          </View>
          
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { 
                    width: `${progress}%`,
                    backgroundColor: selectedOption.color,
                  }
                ]} 
              />
            </View>
            <View style={styles.timeInfo}>
              <Text style={styles.timeText}>
                {Math.floor(progress * 0.3)}:{(progress * 0.3 % 1 * 60).toFixed(0).padStart(2, '0')}
              </Text>
              <Text style={styles.timeText}>
                {Math.floor(30 * 0.3)}:00
              </Text>
            </View>
          </View>
          
          <View style={styles.controls}>
            <TouchableOpacity 
              style={styles.controlButton}
              onPress={prevTrack}
              disabled={currentTrack === 0}
            >
              <Icon 
                name="play-skip-back" 
                size={28} 
                color={currentTrack === 0 ? Colors.textSecondary : selectedOption.color} 
              />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.playButton, { backgroundColor: selectedOption.color }]}
              onPress={togglePlayPause}
            >
              <Icon 
                name={isPlaying ? 'pause' : 'play'} 
                size={32} 
                color="#FFF" 
              />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.controlButton}
              onPress={nextTrack}
              disabled={!selectedOption || currentTrack === selectedOption.tracks.length - 1}
            >
              <Icon 
                name="play-skip-forward" 
                size={28} 
                color={!selectedOption || currentTrack === selectedOption.tracks.length - 1 ? Colors.textSecondary : selectedOption.color} 
              />
            </TouchableOpacity>
          </View>
          
          <View style={styles.playlistContainer}>
            <Text style={styles.playlistTitle}>Playlist</Text>
            <ScrollView style={styles.playlist}>
              {selectedOption.tracks.map((track: string, index: number) => (
                <TouchableOpacity 
                  key={index}
                  style={[
                    styles.playlistItem,
                    index === currentTrack && { backgroundColor: selectedOption.color + '20' }
                  ]}
                  onPress={() => {
                    setCurrentTrack(index);
                    setProgress(0);
                    setIsPlaying(true);
                  }}
                >
                  <View style={styles.trackNumber}>
                    {index === currentTrack ? (
                      <Icon name="volume-high" size={16} color={selectedOption.color} />
                    ) : (
                      <Text style={styles.trackNumberText}>{index + 1}</Text>
                    )}
                  </View>
                  <Text 
                    style={[
                      styles.trackName,
                      index === currentTrack && { color: selectedOption.color, fontWeight: '600' }
                    ]}
                    numberOfLines={1}
                  >
                    {track}
                  </Text>
                  <Text style={styles.trackDuration}>3:00</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
          
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => setSelectedOption(null)}
          >
            <Icon name="arrow-back" size={20} color={selectedOption.color} />
            <Text style={[styles.backText, { color: selectedOption.color }]}>
              Back to Categories
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: Colors.primary,
    paddingTop: 12,
  },
  backButton: {
    padding: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backText: {
    marginLeft: 4,
    fontSize: 16,
    fontWeight: '500',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    flex: 1,
    textAlign: 'center',
    marginRight: 40,
  },
  headerRight: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 20,
    textAlign: 'center',
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  optionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  optionInfo: {
    flex: 1,
    marginRight: 12,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  optionMeta: {
    flexDirection: 'row',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  metaText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginLeft: 4,
  },
  playerContainer: {
    flex: 1,
    padding: 20,
  },
  albumArtContainer: {
    alignItems: 'center',
    marginVertical: 30,
  },
  albumArt: {
    width: 250,
    height: 250,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  trackInfo: {
    alignItems: 'center',
    marginBottom: 30,
  },
  trackTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  albumTitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  progressContainer: {
    marginBottom: 30,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#F0F0F0',
    borderRadius: 2,
    marginBottom: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  timeInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  controlButton: {
    padding: 12,
  },
  playButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  playlistContainer: {
    flex: 1,
    marginBottom: 20,
  },
  playlistTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 12,
    paddingHorizontal: 8,
  },
  playlist: {
    flex: 1,
  },
  playlistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  trackNumber: {
    width: 24,
    alignItems: 'center',
    marginRight: 16,
  },
  trackNumberText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  trackName: {
    flex: 1,
    fontSize: 15,
    color: Colors.textPrimary,
    marginRight: 12,
  },
  trackDuration: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
});

export default MusicTherapyScreen;
