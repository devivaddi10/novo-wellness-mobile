import React, { useMemo, useRef, useState } from 'react';
import {
  Animated,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useDispatch } from 'react-redux';
import { addGoal, type GoalFrequency } from '../../store/slices/goalSlice';

const GOAL_COLORS = {
  bg: '#F7F8FC',
  card: '#FFFFFF',
  ink: '#0F172A',
  inkSoft: 'rgba(15,23,42,0.62)',
  stroke: 'rgba(15,23,42,0.08)',
  primary: '#2563EB',
};

const CreateGoalScreen = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();

  const [name, setName] = useState('');
  const [frequency, setFrequency] = useState<GoalFrequency>('Daily');
  const [noteOpen, setNoteOpen] = useState(false);
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);

  const noteAnim = useRef(new Animated.Value(0)).current;

  const toggleNote = () => {
    const next = !noteOpen;
    setNoteOpen(next);
    Animated.timing(noteAnim, {
      toValue: next ? 1 : 0,
      duration: next ? 220 : 180,
      useNativeDriver: false,
    }).start();
  };

  const saveDisabled = useMemo(() => !String(name).trim().length, [name]);

  const onSave = () => {
    const clean = String(name).trim();
    if (!clean.length) {
      setError('Goal name is required.');
      return;
    }

    setError(null);
    dispatch(
      addGoal({
        id: Date.now().toString(),
        title: clean,
        description: frequency === 'Daily' ? 'Daily goal' : 'Weekly goal',
        category: 'Goals',
        progress: 0,
        target: 1,
        icon: '🎯',
        color: ['#DBEAFE', '#EEF2FF'],
        frequency,
        note: noteOpen ? note : '',
      })
    );
    navigation.goBack();
  };

  const noteH = noteAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 104] });
  const noteOpacity = noteAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 1] });

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}> 
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: Math.max(24, insets.bottom + 120) }}
        >
          <View style={styles.topBar}>
            <TouchableOpacity activeOpacity={0.9} onPress={() => navigation.goBack()} style={styles.backBtn}>
              <Ionicons name="chevron-back" size={18} color={GOAL_COLORS.primary} />
              <Text style={styles.backText}>Back to Goals</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.headerBlock}>
            <Text style={styles.title}>Create Goal</Text>
            <Text style={styles.subtitle}>Set a simple target for yourself.</Text>
          </View>

          <View style={styles.formCard}>
            <Text style={styles.label}>Goal Name</Text>
            <TextInput
              value={name}
              onChangeText={(t) => {
                setName(t);
                if (error) setError(null);
              }}
              placeholder="e.g., Read for 15 mins"
              placeholderTextColor={'rgba(15,23,42,0.35)'}
              style={[styles.input, error && styles.inputError]}
            />
            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <Text style={[styles.label, { marginTop: 16 }]}>Frequency</Text>
            <View style={styles.pillRow}>
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => setFrequency('Daily')}
                style={[styles.pill, frequency === 'Daily' ? styles.pillActive : styles.pillInactive]}
              >
                <Text style={[styles.pillText, frequency === 'Daily' ? styles.pillTextActive : styles.pillTextInactive]}>Daily</Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => setFrequency('Weekly')}
                style={[styles.pill, frequency === 'Weekly' ? styles.pillActive : styles.pillInactive]}
              >
                <Text style={[styles.pillText, frequency === 'Weekly' ? styles.pillTextActive : styles.pillTextInactive]}>Weekly</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity activeOpacity={0.9} onPress={toggleNote} style={styles.addNoteRow}>
              <Text style={styles.addNoteText}>{noteOpen ? '− Hide Note' : '+ Add Note'}</Text>
            </TouchableOpacity>

            <Animated.View style={[styles.noteWrap, { height: noteH, opacity: noteOpacity }]}> 
              <TextInput
                value={note}
                onChangeText={setNote}
                placeholder="Optional note"
                placeholderTextColor={'rgba(15,23,42,0.35)'}
                style={[styles.input, { height: 96, textAlignVertical: 'top' }]}
                multiline
              />
            </Animated.View>
          </View>
        </ScrollView>

        <View style={[styles.bottomBar, { paddingBottom: Math.max(16, insets.bottom + 16) }]}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={onSave}
            disabled={saveDisabled}
            style={[styles.saveBtn, saveDisabled && styles.saveBtnDisabled]}
          >
            <Text style={[styles.saveText, saveDisabled && styles.saveTextDisabled]}>Save Goal</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GOAL_COLORS.bg,
  },
  topBar: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 6,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderRadius: 999,
  },
  backText: {
    fontSize: 13,
    fontWeight: '900',
    color: GOAL_COLORS.primary,
    marginLeft: 2,
  },
  headerBlock: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: GOAL_COLORS.ink,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '700',
    color: GOAL_COLORS.inkSoft,
  },
  formCard: {
    marginHorizontal: 16,
    marginTop: 10,
    borderRadius: 16,
    padding: 16,
    backgroundColor: GOAL_COLORS.card,
    borderWidth: 1,
    borderColor: GOAL_COLORS.stroke,
    shadowColor: 'rgba(16, 24, 40, 0.10)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 18,
    elevation: 2,
  },
  label: {
    fontSize: 13,
    fontWeight: '900',
    color: 'rgba(15,23,42,0.72)',
    marginBottom: 8,
  },
  input: {
    borderWidth: 2,
    borderColor: 'rgba(37,99,235,0.22)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    fontWeight: '800',
    color: GOAL_COLORS.ink,
    backgroundColor: 'rgba(255,255,255,0.98)',
  },
  inputError: {
    borderColor: 'rgba(239,68,68,0.45)',
  },
  errorText: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '800',
    color: 'rgba(239,68,68,0.92)',
  },
  pillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  pill: {
    flex: 1,
    height: 48,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
  pillActive: {
    backgroundColor: '#DBEAFE',
    borderColor: '#2563EB',
  },
  pillInactive: {
    backgroundColor: 'transparent',
    borderColor: 'rgba(15,23,42,0.20)',
  },
  pillText: {
    fontSize: 14,
    fontWeight: '600',
  },
  pillTextActive: {
    color: '#2563EB',
  },
  pillTextInactive: {
    color: 'rgba(15,23,42,0.68)',
  },
  addNoteRow: {
    marginTop: 12,
    paddingVertical: 8,
    alignSelf: 'flex-start',
  },
  addNoteText: {
    fontSize: 13,
    fontWeight: '900',
    color: GOAL_COLORS.primary,
  },
  noteWrap: {
    overflow: 'hidden',
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: 'rgba(247,248,252,0.92)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(15,23,42,0.06)',
  },
  saveBtn: {
    height: 52,
    borderRadius: 14,
    backgroundColor: GOAL_COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: 'rgba(37, 99, 235, 0.25)',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 1,
    shadowRadius: 18,
    elevation: 2,
  },
  saveBtnDisabled: {
    backgroundColor: 'rgba(148,163,184,0.65)',
    shadowOpacity: 0,
    elevation: 0,
  },
  saveText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  saveTextDisabled: {
    color: 'rgba(255,255,255,0.92)',
  },
});

export default CreateGoalScreen;
