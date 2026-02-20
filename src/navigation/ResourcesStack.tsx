import React from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Icon from 'react-native-vector-icons/Ionicons'
import ResourcesScreen from '../screens/resources/ResourcesScreen'
import ResourceDetailScreen from '../screens/resources/ResourceDetailScreen'
import StressManagementScreen from '../screens/resources/Stress-Management/StressManagementScreen'
import SleepRelaxationScreen from '../screens/resources/sleep-relaxation/SleepRelaxationScreen'
import HealthyMindHabitsScreen from '../screens/resources/healthy-mind-habits/HealthyMindHabitsScreen'
import FocusStudySkillsScreen from '../screens/resources/focus-study-skill/FocusStudySkillsScreen'
import ValuesCitizenshipEducationScreen from '../screens/resources/values-citizenship-education/ValuesCitizenshipEducationScreen'
import GrowthMindsetMotivationScreen from '../screens/resources/growth-mindset/GrowthMindsetMotivationScreen'
import DigitalWellnessScreen from '../screens/resources/digital-wellness/DigitalWellnessScreen'
import PeerSupportSharingScreen from '../screens/resources/peer-support-sharing/PeerSupportSharingScreen'
import PhysicalWellnessNutritionScreen from '../screens/resources/physical-wellness-nutrition/PhysicalWellnessNutritionScreen'
import WhenToAskForHelpScreen from '../screens/resources/when-to-ask-for-help/WhenToAskForHelpScreen'
import ExternalResourceScreen from '../screens/resources/ExternalResourceScreen'
import BreathingExerciseScreen from '../screens/resources/BreathingExerciseScreen';
import StudyChunksScreen from '../screens/resources/Stress-Management/StudyChunksScreen';
import PositiveSelfTalkScreen from '../screens/resources/PositiveSelfTalkScreen';
import QuickExerciseScreen from '../screens/resources/Stress-Management/QuickExerciseScreen';
import MusicTherapyScreen from '../screens/resources/Stress-Management/MusicTherapyScreen';
import HydrationScreen from '../screens/resources/Stress-Management/HydrationScreen';
import FiveFourThreeTwoOneScreen from '../screens/resources/Stress-Management/FiveFourThreeTwoOneScreen';
import PowerNapScreen from '../screens/resources/Stress-Management/PowerNapScreen';
import WorryBoxScreen from '../screens/resources/sleep-relaxation/WorryBoxScreen';
import GratitudeJournalScreen from '../screens/resources/healthy-mind-habits/GratitudeJournalScreen';
import ThoughtReframingScreen from '../screens/resources/healthy-mind-habits/ThoughtReframingScreen';
import FocusResetScreen from '../screens/resources/healthy-mind-habits/FocusResetScreen';
import StudyPlanner from '../screens/resources/focus-study-skill/StudyPlanner';
import SetupSprintModal from '../screens/resources/focus-study-skill/SetupSprintModal';
import ActiveListeningLabScreen from '../screens/resources/peer-support-sharing/ActiveListeningLabScreen';
import TurnYouIntoScreen from '../screens/resources/peer-support-sharing/TurnYouIntoScreen';
import ConflictChoicesLabScreen from '../screens/resources/peer-support-sharing/ConflictChoicesLabScreen';
import DesignSupportCircleScreen from '../screens/resources/peer-support-sharing/DesignSupportCircleScreen';
import SafeGroupRoleCheckScreen from '../screens/resources/peer-support-sharing/SafeGroupRoleCheckScreen';
import { Colors } from '../theme/colors'
import CallScreen from '../screens/resources/digital-wellness/CallScreen';

export type ResourcesStackParamList = {
  ResourcesHome: undefined
  ResourceDetail: { id: string }
  StressManagement: undefined
  WhenToAskForHelp: undefined
  HealthyMindHabits: undefined
  FocusStudySkills: undefined
  ValuesCitizenshipEducation: undefined
  GrowthMindsetMotivation: undefined
  DigitalWellness: undefined
  PeerSupportSharing: undefined
  SleepRelaxation: undefined
  PhysicalWellnessNutrition: undefined
  ExternalResource: { title: string; url: string };
  Call: { phoneNumber: string; contactName?: string }
  BreathingExercise: undefined
  StudyChunks: undefined
  PositiveSelfTalk: undefined
  QuickExercise: undefined,
  MusicTherapy: undefined,
  Hydration: undefined,
  FiveFourThreeTwoOne: undefined,
  PowerNap: undefined,
  WorryBox: undefined,
  GratitudeJournal: undefined,
  ThoughtReframing: undefined,
  FocusReset: undefined,
  ActiveListeningLab: undefined,
  TurnYouInto: undefined,
  ConflictChoicesLab: undefined;
  DesignSupportCircle: undefined;
  SafeGroupRoleCheck: undefined;
}

const Stack = createNativeStackNavigator<ResourcesStackParamList>()

export default function ResourcesStack() {
  return (
    <Stack.Navigator
      initialRouteName="ResourcesHome"
      screenOptions={{
        headerShown: true,
        headerTintColor: '#000',
        headerTitleStyle: {
          color: '#000',
          fontSize: 18,
          fontWeight: '600',
        },
        headerStyle: { 
          backgroundColor: '#fff',
        },
        headerShadowVisible: false,
        headerBackTitle: '',
        headerLeft: (props) => {
          const navigation = useNavigation();
          return (
            <View style={{ marginLeft: 8 }}>
              <Icon 
                name="chevron-back" 
                size={24} 
                color="#000"
                onPress={navigation.goBack}
              />
            </View>
          );
        },
        contentStyle: { backgroundColor: Colors.background },
      }}
    >
      <Stack.Screen
        name="ResourcesHome"
        component={ResourcesScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ResourceDetail"
        component={ResourceDetailScreen}
        options={{ title: 'Resource' }}
      />
      <Stack.Screen
        name="StressManagement"
        component={StressManagementScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="SleepRelaxation"
        component={SleepRelaxationScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="HealthyMindHabits"
        component={HealthyMindHabitsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="FocusStudySkills"
        component={FocusStudySkillsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ValuesCitizenshipEducation"
        component={ValuesCitizenshipEducationScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="GrowthMindsetMotivation"
        component={GrowthMindsetMotivationScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="DigitalWellness"
        component={DigitalWellnessScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="PeerSupportSharing"
        component={PeerSupportSharingScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="PhysicalWellnessNutrition"
        component={PhysicalWellnessNutritionScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="WhenToAskForHelp"
        component={WhenToAskForHelpScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="ExternalResource" component={ExternalResourceScreen} options={{ title: 'Resource' }} />
      <Stack.Screen 
        name="Call" 
        component={CallScreen} 
        options={{ 
          title: 'Call',
          headerShown: false,
          animation: 'slide_from_bottom'
        }} 
      />
      <Stack.Screen 
        name="BreathingExercise" 
        component={BreathingExerciseScreen} 
        options={{ 
          headerShown: false,
          presentation: 'modal'
        }} 
      />
      <Stack.Screen 
        name="StudyChunks" 
        component={StudyChunksScreen} 
        options={{ 
          headerShown: false,
          presentation: 'modal'
        }} 
      />
      <Stack.Screen 
        name="PositiveSelfTalk" 
        component={PositiveSelfTalkScreen} 
        options={{ 
          headerShown: false,
          presentation: 'modal'
        }} 
      />
      <Stack.Screen 
        name="QuickExercise" 
        component={QuickExerciseScreen} 
        options={{ 
          headerShown: false,
          presentation: 'modal'
        }} 
      />
      <Stack.Screen 
        name="MusicTherapy" 
        component={MusicTherapyScreen} 
        options={{ 
          headerShown: false,
          presentation: 'modal'
        }} 
      />
      <Stack.Screen 
        name="Hydration" 
        component={HydrationScreen} 
        options={{ 
          headerShown: false,
          presentation: 'modal'
        }} 
      />
      <Stack.Screen 
        name="FiveFourThreeTwoOne" 
        component={FiveFourThreeTwoOneScreen} 
        options={{ 
          headerShown: false,
          presentation: 'modal'
        }} 
      />
      <Stack.Screen
        name="PowerNap"
        component={PowerNapScreen}
        options={{
          title: 'Power Nap',
          headerShown: true,
          headerStyle: {
            backgroundColor: Colors.primary,
          },
          headerTintColor: '#FFF',
          headerTitleStyle: {
            color: '#FFF',
            fontSize: 18,
          },
        }}
      />
      <Stack.Screen
        name="WorryBox"
        component={WorryBoxScreen}
        options={{
          headerShown: false,
          presentation: 'modal'
        }}
      />
      <Stack.Screen
        name="GratitudeJournal"
        component={GratitudeJournalScreen}
        options={{
          headerShown: false,
          presentation: 'modal'
        }}
      />
      <Stack.Screen
        name="ThoughtReframing"
        component={ThoughtReframingScreen}
        options={{
          headerShown: false,
          presentation: 'modal'
        }}
      />
      <Stack.Screen
        name="FocusReset"
        component={FocusResetScreen}
        options={{ title: 'Focus Reset' }}
      />
      <Stack.Screen
        name="ActiveListeningLab"
        component={ActiveListeningLabScreen}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name="TurnYouInto"
        component={TurnYouIntoScreen}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name="ConflictChoicesLab"
        component={ConflictChoicesLabScreen}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name="DesignSupportCircle"
        component={DesignSupportCircleScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="SafeGroupRoleCheck"
        component={SafeGroupRoleCheckScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  )
}
