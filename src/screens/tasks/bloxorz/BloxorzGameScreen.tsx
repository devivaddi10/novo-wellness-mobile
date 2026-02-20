import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, PanResponder } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { Colors } from '../../../theme/colors'
import { useNavigation, useRoute } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { RouteProp } from '@react-navigation/native'
import type { TasksStackParamList } from '../../../navigation/TasksStack'
import { useAppDispatch } from '../../../store/Store'
import { addMinutes, incrementGames } from '../../../store/slices/statsSlice'

type Direction = 'up' | 'down' | 'left' | 'right'
type Pose = 'standing' | 'lyingX' | 'lyingZ'
type CellType = 'empty' | 'tile' | 'goal' | 'fragile' | 'switch' | 'bridge'

type Level2D = {
  id: number
  name: string
  grid: CellType[][]
  spawn: { x: number; y: number }
  switches?: Array<{ x: number; y: number; toggles: Array<{ x: number; y: number }> }>
}

type BlockState = {
  x: number
  y: number
  pose: Pose
}

const STARS = [
  { left: '12%', top: '18%', size: 2, o: 0.45 },
  { left: '24%', top: '10%', size: 2, o: 0.35 },
  { left: '33%', top: '22%', size: 1, o: 0.35 },
  { left: '44%', top: '14%', size: 2, o: 0.4 },
  { left: '58%', top: '20%', size: 2, o: 0.38 },
  { left: '70%', top: '12%', size: 1, o: 0.35 },
  { left: '78%', top: '26%', size: 2, o: 0.42 },
  { left: '88%', top: '16%', size: 1, o: 0.32 },
  { left: '18%', top: '34%', size: 1, o: 0.25 },
  { left: '52%', top: '32%', size: 1, o: 0.25 },
  { left: '86%', top: '38%', size: 1, o: 0.25 },
] as const

const LEVELS: Level2D[] = [
  {
    id: 1,
    name: 'Stage 1',
    grid: [
      ['empty', 'empty', 'tile', 'tile', 'tile', 'empty', 'empty'],
      ['empty', 'tile', 'tile', 'tile', 'tile', 'tile', 'empty'],
      ['tile', 'tile', 'tile', 'tile', 'tile', 'tile', 'tile'],
      ['tile', 'tile', 'tile', 'tile', 'tile', 'tile', 'tile'],
      ['empty', 'tile', 'tile', 'tile', 'tile', 'tile', 'empty'],
      ['empty', 'empty', 'tile', 'goal', 'tile', 'empty', 'empty'],
      ['empty', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
    ],
    spawn: { x: 3, y: 1 },
  },
  {
    id: 2,
    name: 'Stage 2',
    grid: [
      ['empty', 'empty', 'empty', 'tile', 'empty', 'empty', 'empty'],
      ['empty', 'empty', 'bridge', 'bridge', 'bridge', 'empty', 'empty'],
      ['empty', 'tile', 'tile', 'tile', 'tile', 'tile', 'empty'],
      ['tile', 'tile', 'tile', 'switch', 'tile', 'tile', 'tile'],
      ['empty', 'tile', 'tile', 'tile', 'tile', 'tile', 'empty'],
      ['empty', 'empty', 'tile', 'goal', 'tile', 'empty', 'empty'],
      ['empty', 'empty', 'empty', 'tile', 'empty', 'empty', 'empty'],
    ],
    spawn: { x: 3, y: 3 },
    switches: [
      {
        x: 3,
        y: 3,
        toggles: [
          { x: 2, y: 1 },
          { x: 3, y: 1 },
          { x: 4, y: 1 },
        ],
      },
    ],
  },
  {
    id: 3,
    name: 'Stage 3',
    grid: [
      ['empty', 'empty', 'tile', 'tile', 'tile', 'empty', 'empty'],
      ['empty', 'tile', 'tile', 'empty', 'tile', 'tile', 'empty'],
      ['tile', 'tile', 'fragile', 'tile', 'tile', 'tile', 'tile'],
      ['tile', 'empty', 'tile', 'tile', 'tile', 'empty', 'tile'],
      ['tile', 'switch', 'tile', 'tile', 'tile', 'tile', 'tile'],
      ['empty', 'tile', 'bridge', 'goal', 'bridge', 'tile', 'empty'],
      ['empty', 'empty', 'tile', 'tile', 'tile', 'empty', 'empty'],
    ],
    spawn: { x: 2, y: 0 },
    switches: [
      {
        x: 1,
        y: 4,
        toggles: [
          { x: 2, y: 5 },
          { x: 4, y: 5 },
        ],
      },
    ],
  },
]

function inBounds(level: Level2D, x: number, y: number) {
  return y >= 0 && y < level.grid.length && x >= 0 && x < level.grid[0].length
}

function cellAt(level: Level2D, x: number, y: number): CellType {
  if (!inBounds(level, x, y)) return 'empty'
  return level.grid[y][x]
}

function isBridgeOn(bridgeOnSet: Set<string>, x: number, y: number): boolean {
  return bridgeOnSet.has(`${x},${y}`)
}

function isSolid(level: Level2D, bridgeOnSet: Set<string>, x: number, y: number): boolean {
  const t = cellAt(level, x, y)
  if (t === 'empty') return false
  if (t === 'bridge') return isBridgeOn(bridgeOnSet, x, y)
  return true
}

function occupiedCells(block: BlockState): Array<{ x: number; y: number }> {
  if (block.pose === 'standing') return [{ x: block.x, y: block.y }]
  if (block.pose === 'lyingX') return [{ x: block.x, y: block.y }, { x: block.x + 1, y: block.y }]
  return [{ x: block.x, y: block.y }, { x: block.x, y: block.y + 1 }]
}

function nextPoseAndAnchor(b: BlockState, dir: Direction): BlockState {
  const { x, y, pose } = b
  if (pose === 'standing') {
    if (dir === 'right') return { x: x + 1, y, pose: 'lyingX' }
    if (dir === 'left') return { x: x - 2, y, pose: 'lyingX' }
    if (dir === 'up') return { x, y: y - 2, pose: 'lyingZ' }
    return { x, y: y + 1, pose: 'lyingZ' }
  }
  if (pose === 'lyingX') {
    if (dir === 'right') return { x: x + 2, y, pose: 'standing' }
    if (dir === 'left') return { x: x - 1, y, pose: 'standing' }
    if (dir === 'up') return { x, y: y - 1, pose: 'lyingX' }
    return { x, y: y + 1, pose: 'lyingX' }
  }
  if (dir === 'right') return { x: x + 1, y, pose: 'lyingZ' }
  if (dir === 'left') return { x: x - 1, y, pose: 'lyingZ' }
  if (dir === 'up') return { x, y: y - 1, pose: 'standing' }
  return { x, y: y + 2, pose: 'standing' }
}

function isDead(level: Level2D, bridgeOnSet: Set<string>, block: BlockState): boolean {
  const occ = occupiedCells(block)
  for (const c of occ) {
    if (!isSolid(level, bridgeOnSet, c.x, c.y)) return true
  }

  if (block.pose === 'standing') {
    const t = cellAt(level, block.x, block.y)
    if (t === 'fragile') return true
  }

  return false
}

function isWin(level: Level2D, block: BlockState): boolean {
  if (block.pose !== 'standing') return false
  return cellAt(level, block.x, block.y) === 'goal'
}

export default function BloxorzGameScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<TasksStackParamList>>()
  const route = useRoute<RouteProp<TasksStackParamList, 'BloxorzGame'>>()
  const dispatch = useAppDispatch()

  const levelId: number = route.params?.levelId ?? 1
  const level = useMemo(() => LEVELS.find((l) => l.id === levelId) ?? LEVELS[0], [levelId])

  const [block, setBlock] = useState<BlockState>({ x: level.spawn.x, y: level.spawn.y, pose: 'standing' })
  const [moves, setMoves] = useState(0)
  const [status, setStatus] = useState<'playing' | 'dead' | 'won'>('playing')
  const [timeSec, setTimeSec] = useState(0)
  const [bridgeOnSet, setBridgeOnSet] = useState<Set<string>>(() => new Set())
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    setBlock({ x: level.spawn.x, y: level.spawn.y, pose: 'standing' })
    setMoves(0)
    setStatus('playing')
    setTimeSec(0)
    const next = new Set<string>()
    for (let y = 0; y < level.grid.length; y++) {
      for (let x = 0; x < level.grid[0].length; x++) {
        if (level.grid[y][x] === 'bridge') next.add(`${x},${y}`)
      }
    }
    setBridgeOnSet(next)
  }, [level.spawn.x, level.spawn.y, levelId])

  useEffect(() => {
    if (status !== 'playing') return
    tickRef.current = setInterval(() => setTimeSec((t) => t + 1), 1000)
    return () => {
      if (tickRef.current) clearInterval(tickRef.current)
      tickRef.current = null
    }
  }, [status])

  useEffect(() => {
    if (status !== 'won') return

    const score = Math.max(0, 1000 - moves * 15 - timeSec * 2)
    dispatch(incrementGames(1))
    dispatch(addMinutes(Math.max(1, Math.ceil(timeSec / 60))))

    navigation.replace('BloxorzResult', {
      summary: {
        levelId: level.id,
        levelName: level.name,
        moves,
        timeSec,
        score,
      },
    })
  }, [dispatch, level.id, level.name, moves, navigation, status, timeSec])

  const tryMove = useCallback(
    (dir: Direction) => {
      if (status !== 'playing') return
      const next = nextPoseAndAnchor(block, dir)
      let nextBridgeOnSet = bridgeOnSet

      const switches = level.switches ?? []
      if (switches.length) {
        const occ = occupiedCells(next)
        const occSet = new Set(occ.map((c) => `${c.x},${c.y}`))
        for (const sw of switches) {
          if (!occSet.has(`${sw.x},${sw.y}`)) continue
          const toggled = new Set(nextBridgeOnSet)
          for (const t of sw.toggles) {
            const key = `${t.x},${t.y}`
            if (toggled.has(key)) toggled.delete(key)
            else toggled.add(key)
          }
          nextBridgeOnSet = toggled
        }
      }

      setBlock(next)
      setMoves((m) => m + 1)
      if (nextBridgeOnSet !== bridgeOnSet) setBridgeOnSet(nextBridgeOnSet)

      if (isDead(level, nextBridgeOnSet, next)) {
        setStatus('dead')
        return
      }

      if (isWin(level, next)) {
        setStatus('won')
      }
    },
    [block, bridgeOnSet, level, status],
  )

  const reset = () => {
    setBlock({ x: level.spawn.x, y: level.spawn.y, pose: 'standing' })
    setMoves(0)
    setStatus('playing')
    setTimeSec(0)
    const next = new Set<string>()
    for (let y = 0; y < level.grid.length; y++) {
      for (let x = 0; x < level.grid[0].length; x++) {
        if (level.grid[y][x] === 'bridge') next.add(`${x},${y}`)
      }
    }
    setBridgeOnSet(next)
  }

  const cols = level.grid[0].length
  const cellSize = cols <= 7 ? 38 : cols <= 9 ? 30 : 26

  const occ = useMemo(() => occupiedCells(block), [block])
  const occSet = useMemo(() => new Set(occ.map((c) => `${c.x},${c.y}`)), [occ])

  const lastSwipeAtRef = useRef(0)
  const panResponder = useMemo(() => {
    const SWIPE_MIN = 24
    const SWIPE_COOLDOWN_MS = 140

    return PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 6 || Math.abs(g.dy) > 6,
      onPanResponderRelease: (_, g) => {
        const now = Date.now()
        if (now - lastSwipeAtRef.current < SWIPE_COOLDOWN_MS) return

        const { dx, dy } = g
        const adx = Math.abs(dx)
        const ady = Math.abs(dy)

        if (Math.max(adx, ady) < SWIPE_MIN) return

        lastSwipeAtRef.current = now

        if (adx > ady) {
          tryMove(dx > 0 ? 'right' : 'left')
        } else {
          tryMove(dy > 0 ? 'down' : 'up')
        }
      },
    })
  }, [tryMove])

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'top', 'bottom']}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      <LinearGradient colors={['#2E1A59', '#0B1B4F', '#09153E']} style={StyleSheet.absoluteFill} />
      <View pointerEvents="none" style={styles.starsLayer}>
        {STARS.map((s, idx) => (
          <View
            key={idx}
            style={[
              styles.star,
              {
                left: s.left,
                top: s.top,
                width: s.size,
                height: s.size,
                opacity: s.o,
                borderRadius: s.size,
              },
            ]}
          />
        ))}
      </View>

      <View style={styles.container}>
        <View style={styles.hud}>
          <TouchableOpacity
            style={styles.hudMenuBtn}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('CognitiveTasksHome')}
          >
            <Text style={styles.hudMenuIcon}>≡</Text>
          </TouchableOpacity>

          <Text style={styles.hudTitle}>{`Apollo - ${level.id}`}</Text>

          <View style={styles.hudCounter}>
            <View style={styles.hudCounterSquare} />
            <Text style={styles.hudCounterText}>{level.id}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.hintBtn} activeOpacity={0.85} onPress={() => {}}>
          <Text style={styles.hintIcon}>💡</Text>
          <View style={styles.hintBadge}>
            <Text style={styles.hintBadgeText}>2</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.card}>
          <View
            style={[styles.gridWrap, { width: cols * cellSize, height: level.grid.length * cellSize }]}
            {...panResponder.panHandlers}
          >
            {level.grid.map((row, y) => (
              <View key={y} style={{ flexDirection: 'row' }}>
                {row.map((cell, x) => {
                  const key = `${x},${y}`
                  const onBlock = occSet.has(key)
                  const isTile = cell !== 'empty'
                  const isGoal = cell === 'goal'
                  const isFragile = cell === 'fragile'
                  const isSwitch = cell === 'switch'
                  const isBridge = cell === 'bridge'
                  const bridgeOn = isBridge ? isBridgeOn(bridgeOnSet, x, y) : false
                  const tileVisible = isTile && (!isBridge || bridgeOn)
                  const topColor = !tileVisible
                    ? 'transparent'
                    : isGoal
                      ? '#FF4D7A'
                      : isFragile
                        ? '#FFE2B8'
                        : isSwitch
                          ? '#BBD7FF'
                          : '#FFFFFF'
                  const sideColor = !tileVisible
                    ? 'transparent'
                    : isGoal
                      ? '#D93A66'
                      : isFragile
                        ? '#F2C99C'
                        : isSwitch
                          ? '#9CC3FF'
                          : '#D9DDE3'
                  return (
                    <View
                      key={key}
                      style={[
                        styles.cell,
                        {
                          width: cellSize,
                          height: cellSize,
                          borderColor: 'transparent',
                        },
                      ]}
                    >
                      {tileVisible ? (
                        <>
                          <View style={[styles.tileLeft, { backgroundColor: sideColor }]} />
                          <View style={[styles.tileRight, { backgroundColor: sideColor }]} />
                          <View style={[styles.tileTop, { backgroundColor: topColor }]} />
                        </>
                      ) : null}

                      {onBlock ? (
                        block.pose === 'standing' ? (
                          <View style={styles.blockStandingWrap}>
                            <View style={styles.blockStandingShadow} />
                            <View style={[styles.blockStanding, { backgroundColor: '#FF2D77' }]} />
                          </View>
                        ) : (
                          <View style={styles.blockFlatWrap}>
                            <View style={styles.blockFlatShadow} />
                            <View style={[styles.blockFlat, { backgroundColor: '#FF4D7A' }]} />
                          </View>
                        )
                      ) : null}
                    </View>
                  )
                })}
              </View>
            ))}
          </View>

          {status === 'dead' ? (
            <View style={styles.overlay}>
              <View style={styles.overlayCard}>
                <Text style={styles.overlayTitle}>You fell!</Text>
                <Text style={styles.overlaySub}>Swipe to try again.</Text>
                <TouchableOpacity style={styles.primaryBtn} activeOpacity={0.9} onPress={reset}>
                  <Text style={styles.primaryBtnText}>Restart</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : null}
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0B1B4F' },
  starsLayer: { ...StyleSheet.absoluteFillObject },
  star: { position: 'absolute', backgroundColor: '#fff' },
  container: { flex: 1, paddingHorizontal: 16, paddingBottom: 16, paddingTop: 0 },
  card: {
    flex: 1,
    backgroundColor: 'transparent',
    borderRadius: 16,
    paddingTop: 64,
  },
  hud: {
    position: 'absolute',
    left: 16,
    right: 16,
    top: 10,
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 50,
  },
  hudMenuBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.9)',
    backgroundColor: 'rgba(0,0,0,0.10)',
  },
  hudMenuIcon: { color: '#fff', fontWeight: '900', fontSize: 24, marginTop: -3 },
  hudTitle: {
    flex: 1,
    textAlign: 'center',
    color: '#fff',
    fontWeight: '900',
    fontSize: 26,
    letterSpacing: 0.3,
  },
  hudCounter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', width: 70 },
  hudCounterSquare: { width: 20, height: 20, borderRadius: 1, backgroundColor: '#E11D48', marginRight: 10 },
  hudCounterText: { color: '#fff', fontWeight: '900', fontSize: 22 },
  hintBtn: {
    position: 'absolute',
    left: 16,
    bottom: 18,
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.70)',
    backgroundColor: 'rgba(0,0,0,0.10)',
    zIndex: 50,
  },
  hintIcon: { fontSize: 22, marginTop: 1 },
  hintBadge: {
    position: 'absolute',
    left: 30,
    top: 30,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: 'rgba(0,0,0,0.55)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hintBadgeText: { color: '#fff', fontWeight: '900', fontSize: 11 },
  gridWrap: {
    alignSelf: 'center',
    borderRadius: 12,
    overflow: 'visible',
    backgroundColor: 'transparent',
    transform: [{ perspective: 900 }, { rotateX: '58deg' }, { rotateZ: '45deg' }, { translateY: 24 }, { scale: 1.06 }],
  },
  cell: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileLeft: {
    position: 'absolute',
    left: 4,
    top: 10,
    width: 10,
    height: '72%',
    borderTopLeftRadius: 4,
    borderBottomLeftRadius: 6,
    opacity: 0.9,
    transform: [{ skewY: '25deg' }],
  },
  tileRight: {
    position: 'absolute',
    right: 4,
    top: 10,
    width: 10,
    height: '72%',
    borderTopRightRadius: 4,
    borderBottomRightRadius: 6,
    opacity: 0.72,
    transform: [{ skewY: '-25deg' }],
  },
  tileTop: {
    position: 'absolute',
    left: 8,
    right: 8,
    top: 6,
    bottom: 12,
    borderRadius: 7,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  blockStandingWrap: {
    position: 'absolute',
    width: '74%',
    height: '170%',
    bottom: 10,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  blockStanding: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  blockStandingShadow: {
    position: 'absolute',
    bottom: -4,
    width: '100%',
    height: 12,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.25)',
    transform: [{ scaleX: 0.9 }],
  },
  blockFlatWrap: {
    position: 'absolute',
    width: '104%',
    height: '82%',
    bottom: 10,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  blockFlat: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  blockFlatShadow: {
    position: 'absolute',
    bottom: -4,
    width: '100%',
    height: 12,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.22)',
    transform: [{ scaleX: 0.9 }],
  },
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlayCard: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  overlayTitle: { fontSize: 18, fontWeight: '900', color: '#B91C1C', textAlign: 'center' },
  overlaySub: { marginTop: 6, color: Colors.textSecondary, fontWeight: '700', textAlign: 'center' },
  primaryBtn: { marginTop: 12, paddingVertical: 12, borderRadius: 999, backgroundColor: Colors.navEnd, alignItems: 'center' },
  primaryBtnText: { color: '#fff', fontWeight: '900' },
})
