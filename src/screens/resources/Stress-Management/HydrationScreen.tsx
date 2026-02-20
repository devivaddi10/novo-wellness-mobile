import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Animated, Easing, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
// LinearGradient removed - using solid color instead
import { Colors } from '../../../theme/colors';

const { width } = Dimensions.get('window');

const HydrationScreen = ({ navigation }: any) => {
  const [glasses, setGlasses] = useState(0);
  const [goal] = useState(8);
  const [progress] = useState(0.25);
  const [isCelebrating, setIsCelebrating] = useState(false);
  const scaleAnim = new Animated.Value(1);
  const opacityAnim = new Animated.Value(0);

  const addGlass = () => {
    if (glasses < goal) {
      setGlasses(glasses + 1);
      if (glasses + 1 === goal) {
        celebrate();
      }
    }
  };

  const removeGlass = () => {
    if (glasses > 0) {
      setGlasses(glasses - 1);
    }
  };

  const celebrate = () => {
    setIsCelebrating(true);
    Animated.sequence([
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1.2,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        })
      ]),
      Animated.delay(1500),
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        })
      ])
    ]).start(() => {
      setIsCelebrating(false);
      scaleAnim.setValue(1);
      opacityAnim.setValue(0);
    });
  };

  const renderGlass = (index: number) => {
    const isFilled = index < glasses;
    const isNext = index === glasses;
    
    return (
      <TouchableOpacity 
        key={index}
        style={[
          styles.glass,
          isFilled && styles.glassFilled,
          isNext && styles.glassNext,
        ]}
        onPress={isNext ? addGlass : removeGlass}
        activeOpacity={0.7}
      >
        <Icon 
          name={isFilled ? 'water' : 'water-outline'} 
          size={32} 
          color={isFilled ? '#4A90E2' : '#B0BEC5'} 
        />
      </TouchableOpacity>
    );
  };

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
        <Text style={styles.headerTitle}>Hydration Tracker</Text>
        <View style={styles.headerRight} />
      </View>
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
        <View style={styles.progressContainer}>
          <View style={styles.waterBottle}>
            <View style={styles.waterBottleTop} />
            <View style={styles.waterBottleBody}>
              <View style={styles.waterBottleLid}>
                <View style={styles.waterBottleLidTop} />
              </View>
              <View style={styles.waterBottleNeck} />
              <View style={styles.waterBottleMain}>
                <View
                  style={[
                    styles.waterFill,
                    { 
                      height: `${(glasses / goal) * 100}%`,
                      backgroundColor: '#4A90E2'
                    }
                  ]}
                />
              </View>
              <View style={styles.waterBottleBottom} />
            </View>
            <View style={styles.waterBottleBottomCap} />
          </View>
          
          <View style={styles.progressTextContainer}>
            <Text style={styles.progressNumber}>{glasses}</Text>
            <Text style={styles.progressLabel}>glasses</Text>
            <Text style={styles.progressGoal}>of {goal} daily goal</Text>
          </View>
        </View>

        <View style={styles.tipBox}>
          <Icon name="information-circle" size={20} color="#4A90E2" />
          <Text style={styles.tipText}>
            Stay hydrated! Aim for at least 8 glasses (2 liters) of water daily for optimal health.
          </Text>
        </View>

        <View style={styles.glassesContainer}>
          {Array.from({ length: goal }).map((_, index) => renderGlass(index))}
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{(glasses * 250).toLocaleString()}</Text>
            <Text style={styles.statLabel}>ml today</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{Math.round((glasses / goal) * 100)}%</Text>
            <Text style={styles.statLabel}>of daily goal</Text>
          </View>
        </View>

        {isCelebrating && (
          <Animated.View 
            style={[
              styles.celebration,
              {
                transform: [{ scale: scaleAnim }],
                opacity: opacityAnim,
              }
            ]}
          >
            <Icon name="trophy" size={60} color="#FFD700" />
            <Text style={styles.celebrationText}>Great job! You've reached your daily goal!</Text>
          </Animated.View>
        )}
      </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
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
    padding: 20,
    alignItems: 'center',
  },
  progressContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  waterBottle: {
    width: 120,
    height: 200,
    marginBottom: 20,
    position: 'relative',
  },
  waterBottleTop: {
    width: 50,
    height: 15,
    backgroundColor: '#E0E0E0',
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    position: 'absolute',
    top: 0,
    left: '50%',
    transform: [{ translateX: -25 }],
    zIndex: 2,
  },
  waterBottleBody: {
    position: 'absolute',
    top: 0,
    left: '50%',
    transform: [{ translateX: -40 }],
    width: 80,
    height: '100%',
    borderWidth: 3,
    borderColor: '#E0E0E0',
    borderTopWidth: 20,
    borderBottomWidth: 20,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  waterBottleLid: {
    position: 'absolute',
    top: -17,
    left: '50%',
    transform: [{ translateX: -15 }],
    width: 30,
    height: 10,
    backgroundColor: '#B0BEC5',
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
    zIndex: 3,
  },
  waterBottleLidTop: {
    position: 'absolute',
    top: -5,
    left: '50%',
    transform: [{ translateX: -7.5 }],
    width: 15,
    height: 5,
    backgroundColor: '#90A4AE',
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
  },
  waterBottleNeck: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 20,
    backgroundColor: 'transparent',
    borderLeftWidth: 3,
    borderRightWidth: 3,
    borderColor: '#E0E0E0',
    zIndex: 2,
  },
  waterBottleMain: {
    position: 'absolute',
    top: 20,
    left: 0,
    right: 0,
    bottom: 20,
    overflow: 'hidden',
  },
  waterFill: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#4A90E2',
  },
  waterBottleBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 20,
    backgroundColor: 'transparent',
    borderLeftWidth: 3,
    borderRightWidth: 3,
    borderBottomWidth: 3,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    borderColor: '#E0E0E0',
    zIndex: 2,
  },
  waterBottleBottomCap: {
    position: 'absolute',
    bottom: -5,
    left: '50%',
    transform: [{ translateX: -25 }],
    width: 50,
    height: 5,
    backgroundColor: '#E0E0E0',
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
  },
  progressTextContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  progressNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  progressLabel: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginTop: -8,
  },
  progressGoal: {
    fontSize: 14,
    color: Colors.textSecondary,
    opacity: 0.8,
  },
  tipBox: {
    flexDirection: 'row',
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    width: '100%',
    alignItems: 'flex-start',
  },
  tipText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 14,
    color: '#0D47A1',
    lineHeight: 20,
  },
  glassesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 30,
  },
  glass: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 8,
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  glassFilled: {
    backgroundColor: '#E3F2FD',
    borderColor: '#90CAF9',
  },
  glassNext: {
    borderColor: '#4A90E2',
    borderWidth: 3,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    borderRadius: 16,
    padding: 20,
    width: '100%',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  statDivider: {
    width: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 8,
  },
  celebration: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -100 }, { translateY: -50 }],
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    width: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  celebrationText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 8,
    textAlign: 'center',
  },
  celebrationSubtext: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});

export default HydrationScreen;
