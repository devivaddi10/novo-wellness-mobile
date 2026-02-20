import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import CognitiveTasksScreen from '../screens/tasks/CognitiveTasksScreen'
import NumberMemoryIntroScreen from '../screens/tasks/number-memory/NumberMemoryIntroScreen'
import NumberMemoryLevelScreen from '../screens/tasks/number-memory/NumberMemoryLevelScreen'
import NumberMemoryGameScreen from '../screens/tasks/number-memory/NumberMemoryGameScreen'
import NumberMemoryResultScreen from '../screens/tasks/number-memory/NumberMemoryResultScreen'
import WordMemoryIntroScreen from '../screens/tasks/word-memory/WordMemoryIntroScreen'
import WordMemoryLevelScreen from '../screens/tasks/word-memory/WordMemoryLevelScreen'
import WordMemoryGameScreen from '../screens/tasks/word-memory/WordMemoryGameScreen'
import WordMemoryResultScreen from '../screens/tasks/word-memory/WordMemoryResultScreen'
import PatternIntroScreen from '../screens/tasks/pattern/PatternIntroScreen'
import PatternLevelScreen from '../screens/tasks/pattern/PatternLevelScreen'
import PatternGameScreen from '../screens/tasks/pattern/PatternGameScreen'
import PatternResultScreen from '../screens/tasks/pattern/PatternResultScreen'
import SequenceIntroScreen from '../screens/tasks/sequence/SequenceIntroScreen'
import SequenceLevelScreen from '../screens/tasks/sequence/SequenceLevelScreen'
import SequenceGameScreen from '../screens/tasks/sequence/SequenceGameScreen'
import SequenceResultScreen from '../screens/tasks/sequence/SequenceResultScreen'
import SymbolMemoryIntroScreen from '../screens/tasks/symbol-memory/SymbolMemoryIntroScreen'
import SymbolMemoryLevelScreen from '../screens/tasks/symbol-memory/SymbolMemoryLevelScreen'
import SymbolMemoryGameScreen from '../screens/tasks/symbol-memory/SymbolMemoryGameScreen'
import SymbolMemoryResultScreen from '../screens/tasks/symbol-memory/SymbolMemoryResultScreen'
import StroopIntroScreen from '../screens/tasks/stroop/StroopIntroScreen'
import StroopLevelScreen from '../screens/tasks/stroop/StroopLevelScreen'
import StroopGameScreen from '../screens/tasks/stroop/StroopGameScreen'
import StroopResultScreen from '../screens/tasks/stroop/StroopResultScreen'
import LightningIntroScreen from '../screens/tasks/lightning-reflexes/LightningIntroScreen'
import LightningLevelScreen from '../screens/tasks/lightning-reflexes/LightningLevelScreen'
import LightningGameScreen from '../screens/tasks/lightning-reflexes/LightningGameScreen'
import LightningResultScreen from '../screens/tasks/lightning-reflexes/LightningResultScreen'
import FocusMarathonIntroScreen from '../screens/tasks/focus-marathon/FocusMarathonIntroScreen'
import FocusMarathonLevelScreen from '../screens/tasks/focus-marathon/FocusMarathonLevelScreen'
import FocusMarathonGameScreen from '../screens/tasks/focus-marathon/FocusMarathonGameScreen'
import FocusMarathonResultScreen from '../screens/tasks/focus-marathon/FocusMarathonResultScreen'
import EmotionDetectiveIntroScreen from '../screens/tasks/emotion-detective/EmotionDetectiveIntroScreen'
import EmotionDetectiveLevelScreen from '../screens/tasks/emotion-detective/EmotionDetectiveLevelScreen'
import EmotionDetectiveGameScreen from '../screens/tasks/emotion-detective/EmotionDetectiveGameScreen'
import EmotionDetectiveResultScreen from '../screens/tasks/emotion-detective/EmotionDetectiveResultScreen'
import CalmBubbleIntroScreen from '../screens/tasks/calm-bubble/CalmBubbleIntroScreen'
import CalmBubbleLevelScreen from '../screens/tasks/calm-bubble/CalmBubbleLevelScreen'
import CalmBubbleGameScreen from '../screens/tasks/calm-bubble/CalmBubbleGameScreen'
import CalmBubbleResultScreen from '../screens/tasks/calm-bubble/CalmBubbleResultScreen'
import MoodDiaryIntroScreen from '../screens/tasks/mood-diary/MoodDiaryIntroScreen'
import MoodDiaryLevelScreen from '../screens/tasks/mood-diary/MoodDiaryLevelScreen'
import MoodDiaryGameScreen from '../screens/tasks/mood-diary/MoodDiaryGameScreen'
import MoodDiaryResultScreen from '../screens/tasks/mood-diary/MoodDiaryResultScreen'
import EmpathyRolePlayIntroScreen from '../screens/tasks/empathy-role-play/EmpathyRolePlayIntroScreen'
import EmpathyRolePlayLevelScreen from '../screens/tasks/empathy-role-play/EmpathyRolePlayLevelScreen'
import EmpathyRolePlayGameScreen from '../screens/tasks/empathy-role-play/EmpathyRolePlayGameScreen'
import EmpathyRolePlayResultScreen from '../screens/tasks/empathy-role-play/EmpathyRolePlayResultScreen'
import MultiTaskMasterIntroScreen from '../screens/tasks/multi-task-master/MultiTaskMasterIntroScreen'
import MultiTaskMasterLevelScreen from '../screens/tasks/multi-task-master/MultiTaskMasterLevelScreen'
import MultiTaskMasterGameScreen from '../screens/tasks/multi-task-master/MultiTaskMasterGameScreen'
import MultiTaskMasterResultScreen from '../screens/tasks/multi-task-master/MultiTaskMasterResultScreen'
import LogicPuzzleIntroScreen from '../screens/tasks/logic-puzzle/LogicPuzzleIntroScreen'
import LogicPuzzleLevelScreen from '../screens/tasks/logic-puzzle/LogicPuzzleLevelScreen'
import LogicPuzzleGameScreen from '../screens/tasks/logic-puzzle/LogicPuzzleGameScreen'
import LogicPuzzleResultScreen from '../screens/tasks/logic-puzzle/LogicPuzzleResultScreen'
import SpatialPuzzleIntroScreen from '../screens/tasks/spatial-puzzle/SpatialPuzzleIntroScreen'
import SpatialPuzzleLevelScreen from '../screens/tasks/spatial-puzzle/SpatialPuzzleLevelScreen'
import SpatialPuzzleGameScreen from '../screens/tasks/spatial-puzzle/SpatialPuzzleGameScreen'
import SpatialPuzzleResultScreen from '../screens/tasks/spatial-puzzle/SpatialPuzzleResultScreen'
import StrategyPlannerIntroScreen from '../screens/tasks/strategy-planner/StrategyPlannerIntroScreen'
import StrategyPlannerLevelScreen from '../screens/tasks/strategy-planner/StrategyPlannerLevelScreen'
import StrategyPlannerGameScreen from '../screens/tasks/strategy-planner/StrategyPlannerGameScreen'
import StrategyPlannerResultScreen from '../screens/tasks/strategy-planner/StrategyPlannerResultScreen'
import PathBuilderIntroScreen from '../screens/tasks/path-builder/PathBuilderIntroScreen'
import PathBuilderLevelScreen from '../screens/tasks/path-builder/PathBuilderLevelScreen'
import PathBuilderGameScreen from '../screens/tasks/path-builder/PathBuilderGameScreen'
import PathBuilderResultScreen from '../screens/tasks/path-builder/PathBuilderResultScreen'
import BloxorzIntroScreen from '../screens/tasks/bloxorz/BloxorzIntroScreen'
import BloxorzLevelScreen from '../screens/tasks/bloxorz/BloxorzLevelScreen'
import BloxorzGameScreen from '../screens/tasks/bloxorz/BloxorzGameScreen'
import BloxorzResultScreen from '../screens/tasks/bloxorz/BloxorzResultScreen'
import { Colors } from '../theme/colors'

export type TasksStackParamList = {
  CognitiveTasksHome: undefined
  NumberMemoryIntro: undefined
  NumberMemoryLevel: undefined
  NumberMemoryGame: { levelId: number }
  NumberMemoryResult: {
    summary: {
      levelId: number
      levelName: string
      correct: number
      accuracyPct: number
      timeMs: number
      score: number
    }
  }
  WordMemoryIntro: undefined
  WordMemoryLevel: undefined
  WordMemoryGame: { levelId: number } | undefined
  WordMemoryResult: {
    summary: {
      levelId: number
      levelName: string
      totalWords: number
      correct: number
      accuracyPct: number
      timeMs: number
      points: number
    }
  }
  PatternIntro: undefined
  PatternLevel: undefined
  PatternGame: { levelId: number }
  PatternResult: {
    summary: {
      levelId: number
      levelName: string
      moves: number
      timeSec: number
      score: number
    }
  }
  SequenceIntro: undefined
  SequenceLevel: undefined
  SequenceGame: { levelId: number }
  SequenceResult: {
    summary: {
      levelId: number
      levelName: string
      moves: number
      timeSec: number
      score: number
    }
  }
  SymbolMemoryIntro: undefined
  SymbolMemoryLevel: undefined
  SymbolMemoryGame: undefined
  SymbolMemoryResult: {
    summary: {
      levelId: number
      levelName: string
      moves: number
      timeSec: number
      score: number
    }
  }
  StroopIntro: undefined
  StroopLevel: undefined
  StroopGame: { levelId: number }
  StroopResult: {
    summary: {
      levelId: number
      levelName: string
      totalTrials: number
      correct: number
      incorrect: number
      accuracyPct: number
      avgReactionMs: number
      totalTimeSec: number
      points: number
    }
  }
  LightningIntro: undefined
  LightningLevel: undefined
  LightningGame: undefined
  LightningResult: undefined
  FocusMarathonIntro: undefined
  FocusMarathonLevel: undefined
  FocusMarathonGame: { difficulty: 'easy' | 'medium' | 'expert' }
  FocusMarathonResult: {
    summary: {
      difficulty: 'easy' | 'medium' | 'expert'
      totalTimeSec: number
      hits: number
      misses: number
      score: number
      accuracyPct: number
      distractionsCount: number
      points: number
    }
  }
  EmotionDetectiveIntro: undefined
  EmotionDetectiveLevel: undefined
  EmotionDetectiveGame: { difficulty: 'easy' | 'medium' | 'hard' }
  EmotionDetectiveResult: {
    summary: {
      difficulty: 'easy' | 'medium' | 'hard'
      totalQuestions: number
      correct: number
      accuracyPct: number
      avgReactionMs: number
      points: number
    }
  }
  CalmBubbleIntro: undefined
  CalmBubbleLevel: undefined
  CalmBubbleGame: { levelId: number }
  CalmBubbleResult: {
    summary: {
      levelId: number
      levelName: string
      cyclesCompleted: number
      totalCycles: number
      totalTimeSec: number
      calmMeter: number
      patternLabel: string
    }
  }
  MoodDiaryIntro: undefined
  MoodDiaryLevel: undefined
  MoodDiaryGame: undefined
  MoodDiaryResult: undefined
  EmpathyRolePlayIntro: undefined
  EmpathyRolePlayLevel: undefined
  EmpathyRolePlayGame: undefined
  EmpathyRolePlayResult: undefined
  MultiTaskMasterIntro: undefined
  MultiTaskMasterLevel: undefined
  MultiTaskMasterGame: undefined
  MultiTaskMasterResult: undefined
  LogicPuzzleIntro: undefined
  LogicPuzzleLevel: undefined
  LogicPuzzleGame: { difficulty: 'easy' | 'medium' | 'expert' }
  LogicPuzzleResult: {
    summary: {
      difficulty: 'easy' | 'medium' | 'expert'
      totalQuestions: number
      correct: number
      accuracyPct: number
      avgReactionMs: number
      points: number
    }
  }
  SpatialPuzzleIntro: undefined
  SpatialPuzzleLevel: undefined
  SpatialPuzzleGame: { levelId: number }
  SpatialPuzzleResult: {
    summary: {
      levelId: number
      levelName: string
      patternIndex: number
      timeElapsedSec: number
      mistakes: number
      stars: number
      xpEarned: number
    }
  }
  StrategyPlannerIntro: undefined
  StrategyPlannerLevel: undefined
  StrategyPlannerGame: { difficulty: 'easy' | 'medium' | 'expert' }
  StrategyPlannerResult: {
    summary: {
      difficulty: 'easy' | 'medium' | 'expert'
      totalPuzzles: number
      puzzlesSolved: number
      totalScore: number
      totalMoves: number
      totalTimeSec: number
    }
  }
  PathBuilderIntro: undefined
  PathBuilderLevel: undefined
  PathBuilderGame: undefined
  PathBuilderResult: undefined

  BloxorzIntro: undefined
  BloxorzLevel: undefined
  BloxorzGame: { levelId: number }
  BloxorzResult: {
    summary: {
      levelId: number
      levelName: string
      moves: number
      timeSec: number
      score: number
    }
  }
}

const Stack = createNativeStackNavigator<TasksStackParamList>()

const commonHeaderColor = Colors.headerBackground

const headerFor = (headerTitle: string, _backgroundColor: string) => ({
  headerTitle,
  headerStyle: { backgroundColor: commonHeaderColor },
})

export default function TasksStack() {
  return (
    <Stack.Navigator
      initialRouteName="CognitiveTasksHome"
      screenOptions={{
        headerShown: true,
        headerTitle: 'Cognitive Tasks',
        headerTintColor: '#fff',
        headerStyle: { backgroundColor: commonHeaderColor },
        contentStyle: { backgroundColor: Colors.background },
        statusBarStyle: 'light',
      }}
    >
      <Stack.Screen
        name="CognitiveTasksHome"
        component={CognitiveTasksScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen name="NumberMemoryIntro" component={NumberMemoryIntroScreen} options={headerFor('Number Memory', '#145A64')} />
      <Stack.Screen name="NumberMemoryLevel" component={NumberMemoryLevelScreen} options={headerFor('Number Memory', '#145A64')} />
      <Stack.Screen name="NumberMemoryGame" component={NumberMemoryGameScreen} options={headerFor('Number Memory', '#145A64')} />
      <Stack.Screen name="NumberMemoryResult" component={NumberMemoryResultScreen} options={headerFor('Number Memory Result', '#145A64')} />

      <Stack.Screen name="WordMemoryIntro" component={WordMemoryIntroScreen} options={headerFor('Word Memory', '#145A64')} />
      <Stack.Screen name="WordMemoryLevel" component={WordMemoryLevelScreen} options={headerFor('Word Memory', '#145A64')} />
      <Stack.Screen name="WordMemoryGame" component={WordMemoryGameScreen} options={headerFor('Word Memory', '#145A64')} />
      <Stack.Screen name="WordMemoryResult" component={WordMemoryResultScreen} options={headerFor('Word Memory Result', '#145A64')} />

      <Stack.Screen name="PatternIntro" component={PatternIntroScreen} options={headerFor('Pattern Detective', '#145A64')} />
      <Stack.Screen name="PatternLevel" component={PatternLevelScreen} options={headerFor('Pattern Detective', '#145A64')} />
      <Stack.Screen name="PatternGame" component={PatternGameScreen} options={headerFor('Pattern Detective', '#145A64')} />
      <Stack.Screen name="PatternResult" component={PatternResultScreen} options={headerFor('Pattern Result', '#145A64')} />

      <Stack.Screen name="SequenceIntro" component={SequenceIntroScreen} options={headerFor('Sequence Builder', '#145A64')}/>
      <Stack.Screen name="SequenceLevel" component={SequenceLevelScreen} options={headerFor('Sequence Builder', '#145A64')}/>
      <Stack.Screen name="SequenceGame" component={SequenceGameScreen} options={headerFor('Sequence Builder', '#145A64')}/>
      <Stack.Screen name="SequenceResult" component={SequenceResultScreen} options={headerFor('Sequence Result', '#145A64')}/>

      <Stack.Screen name="SymbolMemoryIntro" component={SymbolMemoryIntroScreen} options={headerFor('Symbol Memory', '#145A64')}/>
      <Stack.Screen name="SymbolMemoryLevel" component={SymbolMemoryLevelScreen} options={headerFor('Symbol Memory', '#145A64')}/>
      <Stack.Screen name="SymbolMemoryGame" component={SymbolMemoryGameScreen} options={headerFor('Symbol Memory', '#145A64')}/>
      <Stack.Screen name="SymbolMemoryResult" component={SymbolMemoryResultScreen} options={headerFor('Symbol Memory Result', '#145A64')}/>

      <Stack.Screen name="StroopIntro" component={StroopIntroScreen} options={headerFor('Stroop Test', '#004E64')} />
      <Stack.Screen name="StroopLevel" component={StroopLevelScreen} options={headerFor('Stroop Levels', '#004E64')} />
      <Stack.Screen name="StroopGame" component={StroopGameScreen} options={headerFor('Stroop Test', '#004E64')} />
      <Stack.Screen name="StroopResult" component={StroopResultScreen} options={headerFor('Stroop Result', '#004E64')} />

      <Stack.Screen name="LightningIntro" component={LightningIntroScreen} options={headerFor('Lightning Reflexes', '#145A64')} />    
      <Stack.Screen name="LightningLevel" component={LightningLevelScreen} options={headerFor('Lightning Reflexes', '#145A64')}/>
      <Stack.Screen name="LightningGame" component={LightningGameScreen} options={headerFor('Lightning Reflexes', '#145A64')}/>
      <Stack.Screen name="LightningResult" component={LightningResultScreen} options={headerFor('Lightning Result', '#145A64')} />

      <Stack.Screen name="FocusMarathonIntro" component={FocusMarathonIntroScreen} options={headerFor('Focus Marathon', '#145A64')}/>
      <Stack.Screen name="FocusMarathonLevel" component={FocusMarathonLevelScreen} options={headerFor('Focus Marathon', '#145A64')} />
      <Stack.Screen name="FocusMarathonGame" component={FocusMarathonGameScreen} options={headerFor('Focus Marathon', '#145A64')} />
      <Stack.Screen name="FocusMarathonResult" component={FocusMarathonResultScreen} options={headerFor('Focus Result', '#145A64')} />

      <Stack.Screen name="EmotionDetectiveIntro" component={EmotionDetectiveIntroScreen} options={headerFor('Emotion Detective', '#145A64')} />
      <Stack.Screen name="EmotionDetectiveLevel" component={EmotionDetectiveLevelScreen} options={headerFor('Emotion Detective', '#145A64')} />
      <Stack.Screen name="EmotionDetectiveGame" component={EmotionDetectiveGameScreen} options={headerFor('Emotion Detective', '#145A64')} />
      <Stack.Screen name="EmotionDetectiveResult" component={EmotionDetectiveResultScreen} options={headerFor('Emotion Result', '#145A64')} />

      <Stack.Screen name="CalmBubbleIntro" component={CalmBubbleIntroScreen} options={headerFor('Calm Bubble', '#145A64')} />
      <Stack.Screen name="CalmBubbleLevel" component={CalmBubbleLevelScreen} options={headerFor('Calm Bubble', '#145A64')} />
      <Stack.Screen name="CalmBubbleGame" component={CalmBubbleGameScreen} options={headerFor('Calm Bubble', '#145A64')} />
      <Stack.Screen name="CalmBubbleResult" component={CalmBubbleResultScreen} options={headerFor('Calm Result', '#145A64')} />

      <Stack.Screen name="MoodDiaryIntro" component={MoodDiaryIntroScreen} options={headerFor('Mood Diary', '#145A64')} />
      <Stack.Screen name="MoodDiaryLevel" component={MoodDiaryLevelScreen} options={headerFor('Mood Diary', '#145A64')} />
      <Stack.Screen name="MoodDiaryGame" component={MoodDiaryGameScreen} options={headerFor('Mood Diary', '#145A64')} />
      <Stack.Screen name="MoodDiaryResult" component={MoodDiaryResultScreen} options={headerFor('Mood Result', '#145A64')} />

      <Stack.Screen name="EmpathyRolePlayIntro" component={EmpathyRolePlayIntroScreen} options={headerFor('Empathy Role-play', '#145A64')} />
      <Stack.Screen name="EmpathyRolePlayLevel" component={EmpathyRolePlayLevelScreen} options={headerFor('Empathy Role-play', '#145A64')} />
      <Stack.Screen name="EmpathyRolePlayGame" component={EmpathyRolePlayGameScreen} options={headerFor('Empathy Role-play', '#145A64')} />
      <Stack.Screen name="EmpathyRolePlayResult" component={EmpathyRolePlayResultScreen} options={headerFor('Empathy Result', '#145A64')} />

      <Stack.Screen name="MultiTaskMasterIntro" component={MultiTaskMasterIntroScreen} options={headerFor('Multi-task Master', '#145A64')} />
      <Stack.Screen name="MultiTaskMasterLevel" component={MultiTaskMasterLevelScreen} options={headerFor('Multi-task Master', '#145A64')} />
      <Stack.Screen name="MultiTaskMasterGame" component={MultiTaskMasterGameScreen} options={headerFor('Multi-task Master', '#145A64')} />
      <Stack.Screen name="MultiTaskMasterResult" component={MultiTaskMasterResultScreen} options={headerFor('Multi-task Result', '#145A64')} />

      <Stack.Screen name="LogicPuzzleIntro" component={LogicPuzzleIntroScreen} options={headerFor('Logic Puzzle', '#145A64')} />
      <Stack.Screen name="LogicPuzzleLevel" component={LogicPuzzleLevelScreen} options={headerFor('Logic Puzzle', '#145A64')} />
      <Stack.Screen name="LogicPuzzleGame" component={LogicPuzzleGameScreen} options={headerFor('Logic Puzzle', '#145A64')} />
      <Stack.Screen name="LogicPuzzleResult" component={LogicPuzzleResultScreen} options={headerFor('Logic Result', '#145A64')} />

      <Stack.Screen name="SpatialPuzzleIntro" component={SpatialPuzzleIntroScreen} options={headerFor('Spatial Puzzle', '#145A64')} />
      <Stack.Screen name="SpatialPuzzleLevel" component={SpatialPuzzleLevelScreen} options={headerFor('Spatial Puzzle', '#145A64')} />
      <Stack.Screen name="SpatialPuzzleGame" component={SpatialPuzzleGameScreen} options={headerFor('Spatial Puzzle', '#145A64')} />
      <Stack.Screen name="SpatialPuzzleResult" component={SpatialPuzzleResultScreen} options={headerFor('Spatial Result', '#145A64')} />

      <Stack.Screen name="StrategyPlannerIntro" component={StrategyPlannerIntroScreen} options={headerFor('Strategy Planner', '#145A64')} />
      <Stack.Screen name="StrategyPlannerLevel" component={StrategyPlannerLevelScreen} options={headerFor('Strategy Planner', '#145A64')} />
      <Stack.Screen name="StrategyPlannerGame" component={StrategyPlannerGameScreen} options={headerFor('Strategy Planner', '#145A64')} />
      <Stack.Screen name="StrategyPlannerResult" component={StrategyPlannerResultScreen} options={headerFor('Strategy Result', '#145A64')} />

      <Stack.Screen name="PathBuilderIntro" component={PathBuilderIntroScreen} options={headerFor('Path Builder', '#145A64')} />
      <Stack.Screen name="PathBuilderLevel" component={PathBuilderLevelScreen} options={headerFor('Path Builder', '#145A64')} />
      <Stack.Screen name="PathBuilderGame" component={PathBuilderGameScreen} options={headerFor('Path Builder', '#145A64')} />
      <Stack.Screen name="PathBuilderResult" component={PathBuilderResultScreen} options={headerFor('Path Builder Result', '#145A64')} />

      <Stack.Screen name="BloxorzIntro" component={BloxorzIntroScreen} options={headerFor('Bloxorz', '#145A64')} />
      <Stack.Screen name="BloxorzLevel" component={BloxorzLevelScreen} options={headerFor('Bloxorz', '#145A64')} />
      <Stack.Screen name="BloxorzGame" component={BloxorzGameScreen} options={headerFor('Bloxorz', '#145A64')} />
      <Stack.Screen name="BloxorzResult" component={BloxorzResultScreen} options={headerFor('Bloxorz Result', '#145A64')} />
    </Stack.Navigator>
  )
}
