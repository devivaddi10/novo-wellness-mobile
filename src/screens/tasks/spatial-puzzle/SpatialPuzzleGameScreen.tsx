import React, { useEffect, useMemo } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, ScrollView } from 'react-native'
import { Colors } from '../../../theme/colors'
import { useNavigation, useRoute } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { TasksStackParamList } from '../../../navigation/TasksStack'
import { useAppDispatch, useAppSelector } from '../../../store/Store'
import { getSpatialLevel, placeSelectedPiece, rotatePiece, selectPiece, selectSpatialPuzzle, startSpatialLevel, switchPattern, tickTime } from '../../../store/slices/spatialPuzzleSlice'

export default function SpatialPuzzleGameScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const route = useRoute<any>()
  const dispatch = useAppDispatch()
  const st = useAppSelector(selectSpatialPuzzle)

  const levelId: number = route.params?.levelId ?? st.currentLevelId ?? 1
  const level = useMemo(() => getSpatialLevel(levelId), [levelId])
  const target = useMemo(() => level.targets[Math.min(st.currentPatternIndex, level.targets.length - 1)], [level.targets, st.currentPatternIndex])

  useEffect(() => {
    if (st.status === 'idle' || st.currentLevelId !== levelId) {
      dispatch(startSpatialLevel({ levelId }))
    }
  }, [dispatch, levelId, st.currentLevelId, st.status])

  useEffect(() => {
    if (st.status !== 'in_progress') return
    const id = setInterval(() => dispatch(tickTime()), 1000)
    return () => clearInterval(id)
  }, [dispatch, st.status])

  useEffect(() => {
    if (st.status === 'completed' && st.lastSummary) {
      navigation.replace('SpatialPuzzleResult', { summary: st.lastSummary })
    }
  }, [navigation, st.lastSummary, st.status])

  const cellSize = level.gridSize <= 6 ? 44 : level.gridSize <= 8 ? 36 : 30

  const pieceById = useMemo(() => {
    const m = new Map<number, { color: string }>()
    level.pieces.forEach((p) => m.set(p.id, { color: p.color }))
    st.pieces.forEach((p) => m.set(p.id, { color: p.color }))
    return m
  }, [level.pieces, st.pieces])

  const selectedPiece = useMemo(() => {
    if (st.selectedPieceId == null) return null
    return st.pieces.find((p) => p.id === st.selectedPieceId) ?? null
  }, [st.pieces, st.selectedPieceId])

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <StatusBar backgroundColor={Colors.statusBar} barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <View style={styles.headerLeft}>
              <Text style={styles.title}>{level.name}</Text>
              <Text style={styles.subtitle}>Pattern {st.currentPatternIndex + 1}/{level.targets.length}</Text>
            </View>
            <TouchableOpacity
              style={styles.exitBtn}
              activeOpacity={0.85}
              onPress={() => {
                navigation.navigate('CognitiveTasksHome')
              }}
            >
              <Text style={styles.exitText}>Exit</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoPill}><Text style={styles.infoText}>Time: {st.timeElapsedSec}s</Text></View>
            <View style={styles.infoPill}><Text style={styles.infoText}>Limit: {level.timeLimitSec}s</Text></View>
            <View style={styles.infoPill}><Text style={styles.infoText}>Mistakes: {st.mistakes}</Text></View>
          </View>

          <View style={styles.patternRow}>
            <TouchableOpacity style={styles.patternBtn} activeOpacity={0.85} onPress={() => dispatch(switchPattern(-1))}>
              <Text style={styles.patternBtnText}>‹</Text>
            </TouchableOpacity>
            <Text style={styles.patternHint}>Match the highlighted cells</Text>
            <TouchableOpacity style={styles.patternBtn} activeOpacity={0.85} onPress={() => dispatch(switchPattern(1))}>
              <Text style={styles.patternBtnText}>›</Text>
            </TouchableOpacity>
          </View>

          <View style={[styles.gridWrap, { width: level.gridSize * cellSize, height: level.gridSize * cellSize }]}>
            {Array.from({ length: level.gridSize }).map((_, y) => (
              <View key={y} style={{ flexDirection: 'row' }}>
                {Array.from({ length: level.gridSize }).map((__, x) => {
                  const need = target[y][x] === 1
                  const placedId = st.grid[y]?.[x] ?? 0
                  const placedColor = placedId ? pieceById.get(placedId)?.color : undefined

                  return (
                    <TouchableOpacity
                      key={`${x}-${y}`}
                      activeOpacity={0.9}
                      onPress={() => dispatch(placeSelectedPiece({ x, y }))}
                      style={[
                        styles.cell,
                        {
                          width: cellSize,
                          height: cellSize,
                          backgroundColor: placedColor ? placedColor : need ? '#E0F2FE' : '#fff',
                        },
                      ]}
                    />
                  )
                })}
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Pieces</Text>

          <View style={styles.piecesRow}>
            {st.pieces.map((p) => {
              const active = st.selectedPieceId === p.id
              return (
                <TouchableOpacity
                  key={p.id}
                  activeOpacity={0.85}
                  style={[styles.pieceCard, active && styles.pieceCardActive]}
                  onPress={() => dispatch(selectPiece(active ? null : p.id))}
                >
                  <View style={styles.pieceMini}>
                    {p.shape.map((row, ry) => (
                      <View key={ry} style={{ flexDirection: 'row' }}>
                        {row.map((v, rx) => (
                          <View
                            key={rx}
                            style={{
                              width: 10,
                              height: 10,
                              margin: 1,
                              borderRadius: 2,
                              backgroundColor: v === 1 ? p.color : 'transparent',
                              borderWidth: v === 1 ? 0 : 0,
                            }}
                          />
                        ))}
                      </View>
                    ))}
                  </View>
                  <Text style={styles.pieceLabel}>#{p.id}</Text>
                </TouchableOpacity>
              )
            })}
          </View>

          {selectedPiece ? (
            <TouchableOpacity style={styles.rotateBtn} activeOpacity={0.9} onPress={() => dispatch(rotatePiece(selectedPiece.id))}>
              <Text style={styles.rotateBtnText}>Rotate Selected</Text>
            </TouchableOpacity>
          ) : (
            <Text style={styles.helpText}>Select a piece, then tap the grid to place it.</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  container: { padding: 16 },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  headerLeft: { flex: 1, marginRight: 10 },
  title: { fontSize: 18, fontWeight: '900', color: Colors.textPrimary },
  subtitle: { color: Colors.textSecondary, fontWeight: '700', marginTop: 2 },
  exitBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10, backgroundColor: Colors.neutral200 },
  exitText: { color: Colors.textPrimary, fontWeight: '700' },
  infoRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
  infoPill: { backgroundColor: 'rgba(86, 204, 242, 0.10)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
  infoText: { color: Colors.navEnd, fontWeight: '800' },
  patternRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  patternBtn: { width: 36, height: 36, borderRadius: 12, backgroundColor: Colors.neutral200, alignItems: 'center', justifyContent: 'center' },
  patternBtnText: { fontSize: 18, fontWeight: '900', color: Colors.textPrimary },
  patternHint: { color: Colors.textSecondary, fontWeight: '700' },
  gridWrap: { alignSelf: 'center', borderWidth: 1, borderColor: Colors.border, borderRadius: 12, overflow: 'hidden', marginBottom: 14 },
  cell: { borderWidth: 0.5, borderColor: '#E5E7EB' },
  sectionTitle: { marginTop: 6, marginBottom: 8, fontWeight: '900', color: Colors.textPrimary },
  piecesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  pieceCard: { width: 88, padding: 10, borderRadius: 14, borderWidth: 1, borderColor: Colors.border, backgroundColor: '#fff', alignItems: 'center' },
  pieceCardActive: { borderColor: Colors.navEnd, backgroundColor: 'rgba(86, 204, 242, 0.10)' },
  pieceMini: { marginBottom: 6 },
  pieceLabel: { color: Colors.textSecondary, fontWeight: '800' },
  rotateBtn: { marginTop: 12, paddingVertical: 12, borderRadius: 999, backgroundColor: Colors.navEnd, alignItems: 'center' },
  rotateBtnText: { color: '#fff', fontWeight: '800' },
  helpText: { marginTop: 12, textAlign: 'center', color: Colors.textSecondary, fontWeight: '700' },
})
