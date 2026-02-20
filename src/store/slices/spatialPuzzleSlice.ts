import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../Store'

export type Difficulty = 'easy' | 'medium' | 'hard'

export type Piece = {
  id: number
  shape: number[][]
  color: string
  rotation: number
}

export type SpatialLevel = {
  id: number
  name: string
  gridSize: number
  targets: number[][][]
  pieces: Array<Omit<Piece, 'rotation'>>
  timeLimitSec: number
  skillTag: string
  description: string
}

export type LevelProgress = {
  completed: boolean
  stars: number
  bestTimeSec: number
  mistakes: number
}

export const SPATIAL_LEVELS: SpatialLevel[] = [
  {
    id: 1,
    name: 'Double Squares',
    gridSize: 6,
    targets: [
      [
        [1, 1, 0, 0, 1, 1],
        [1, 1, 0, 0, 1, 1],
        [0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0],
      ],
      [
        [1, 1, 0, 0, 0, 0],
        [1, 1, 0, 0, 0, 0],
        [0, 0, 0, 0, 1, 1],
        [0, 0, 0, 0, 1, 1],
        [0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0],
      ],
    ],
    pieces: [
      { id: 1, shape: [[1, 1], [1, 1]], color: '#3B82F6' },
      { id: 2, shape: [[1, 1], [1, 1]], color: '#10B981' },
      { id: 3, shape: [[1, 1]], color: '#F59E0B' },
      { id: 4, shape: [[1], [1]], color: '#06B6D4' },
    ],
    timeLimitSec: 90,
    skillTag: 'Multi-Piece Basics',
    description: 'Place two squares to match the pattern',
  },
  {
    id: 2,
    name: 'L-Shape Duo',
    gridSize: 6,
    targets: [
      [
        [1, 0, 0, 0, 0, 0],
        [1, 0, 0, 0, 0, 0],
        [1, 1, 0, 0, 0, 0],
        [0, 0, 0, 0, 1, 1],
        [0, 0, 0, 0, 1, 1],
        [0, 0, 0, 0, 0, 0],
      ],
      [
        [0, 0, 0, 0, 1, 0],
        [0, 0, 0, 0, 1, 0],
        [0, 0, 0, 0, 1, 1],
        [1, 1, 0, 0, 0, 0],
        [1, 1, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0],
      ],
    ],
    pieces: [
      { id: 1, shape: [[1, 0], [1, 0], [1, 1]], color: '#10B981' },
      { id: 2, shape: [[1, 1], [1, 1]], color: '#EC4899' },
      { id: 3, shape: [[1], [1], [1]], color: '#06B6D4' },
    ],
    timeLimitSec: 120,
    skillTag: 'Rotation Practice',
    description: 'Choose and rotate the right pieces',
  },
  {
    id: 3,
    name: 'Mixed Shapes',
    gridSize: 8,
    targets: [
      [
        [1, 1, 1, 0, 0, 0, 0, 0],
        [0, 1, 0, 0, 0, 0, 0, 0],
        [0, 1, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 1, 1, 0, 0, 0],
        [0, 0, 0, 1, 1, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
      ],
      [
        [0, 0, 1, 0, 0, 0, 0, 0],
        [1, 1, 1, 0, 0, 0, 0, 0],
        [0, 0, 1, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 1, 1, 0, 0],
        [0, 0, 0, 0, 1, 1, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
      ],
    ],
    pieces: [
      { id: 1, shape: [[1, 1, 1], [0, 1, 0], [0, 1, 0]], color: '#8B5CF6' },
      { id: 2, shape: [[1, 1], [1, 1]], color: '#06B6D4' },
      { id: 3, shape: [[1, 0], [1, 0], [1, 1]], color: '#10B981' },
      { id: 4, shape: [[1], [1]], color: '#F59E0B' },
    ],
    timeLimitSec: 150,
    skillTag: 'Shape Coordination',
    description: 'Select the right pieces to match',
  },
]

export function getSpatialLevel(levelId: number): SpatialLevel {
  return SPATIAL_LEVELS.find((l) => l.id === levelId) ?? SPATIAL_LEVELS[0]
}

function emptyGrid(size: number): number[][] {
  return Array.from({ length: size }, () => Array.from({ length: size }, () => 0))
}

function rotate90(shape: number[][]): number[][] {
  const rows = shape.length
  const cols = shape[0]?.length ?? 0
  const rotated: number[][] = []
  for (let x = 0; x < cols; x++) {
    const newRow: number[] = []
    for (let y = rows - 1; y >= 0; y--) {
      newRow.push(shape[y][x])
    }
    rotated.push(newRow)
  }
  return rotated
}

function canPlacePiece(piece: Piece, level: SpatialLevel, grid: number[][], target: number[][], x: number, y: number): boolean {
  for (let py = 0; py < piece.shape.length; py++) {
    for (let px = 0; px < piece.shape[py].length; px++) {
      if (piece.shape[py][px] !== 1) continue
      const gx = x + px
      const gy = y + py
      if (gx < 0 || gy < 0 || gx >= level.gridSize || gy >= level.gridSize) return false
      if (target[gy][gx] !== 1) return false
      if (grid[gy][gx] !== 0) return false
    }
  }
  return true
}

function applyPieceToGrid(piece: Piece, grid: number[][], x: number, y: number): number[][] {
  const next = grid.map((row) => [...row])
  for (let py = 0; py < piece.shape.length; py++) {
    for (let px = 0; px < piece.shape[py].length; px++) {
      if (piece.shape[py][px] !== 1) continue
      next[y + py][x + px] = piece.id
    }
  }
  return next
}

function findPlacementOrigin(
  piece: Piece,
  level: SpatialLevel,
  grid: number[][],
  target: number[][],
  tapX: number,
  tapY: number
): { x: number; y: number } | null {
  for (let py = 0; py < piece.shape.length; py++) {
    for (let px = 0; px < piece.shape[py].length; px++) {
      if (piece.shape[py][px] !== 1) continue
      const ox = tapX - px
      const oy = tapY - py
      if (canPlacePiece(piece, level, grid, target, ox, oy)) return { x: ox, y: oy }
    }
  }
  return null
}

function isComplete(level: SpatialLevel, target: number[][], grid: number[][]): boolean {
  for (let y = 0; y < level.gridSize; y++) {
    for (let x = 0; x < level.gridSize; x++) {
      if (target[y][x] === 1 && grid[y][x] === 0) return false
    }
  }
  return true
}

function starsFor(level: SpatialLevel, mistakes: number, timeElapsedSec: number): number {
  if (mistakes === 0 && timeElapsedSec < level.timeLimitSec * 0.5) return 3
  if (mistakes <= 2 && timeElapsedSec < level.timeLimitSec * 0.75) return 2
  return 1
}

export type SpatialPuzzleSummary = {
  levelId: number
  levelName: string
  patternIndex: number
  timeElapsedSec: number
  mistakes: number
  stars: number
  xpEarned: number
}

export interface SpatialPuzzleState {
  status: 'idle' | 'in_progress' | 'completed'
  xp: number
  levelProgress: Record<number, LevelProgress>

  currentLevelId: number
  currentPatternIndex: number
  grid: number[][]
  pieces: Piece[]
  selectedPieceId: number | null
  timeElapsedSec: number
  mistakes: number

  lastSummary: SpatialPuzzleSummary | null
}

const initialState: SpatialPuzzleState = {
  status: 'idle',
  xp: 0,
  levelProgress: {},

  currentLevelId: 1,
  currentPatternIndex: 0,
  grid: emptyGrid(getSpatialLevel(1).gridSize),
  pieces: getSpatialLevel(1).pieces.map((p) => ({ ...p, rotation: 0 })),
  selectedPieceId: null,
  timeElapsedSec: 0,
  mistakes: 0,

  lastSummary: null,
}

const spatialPuzzleSlice = createSlice({
  name: 'spatialPuzzle',
  initialState,
  reducers: {
    startSpatialLevel(state, action: PayloadAction<{ levelId: number; patternIndex?: number }>) {
      const level = getSpatialLevel(action.payload.levelId)
      const patternIndex = action.payload.patternIndex ?? 0
      state.status = 'in_progress'
      state.currentLevelId = level.id
      state.currentPatternIndex = Math.max(0, Math.min(patternIndex, Math.max(0, level.targets.length - 1)))
      state.grid = emptyGrid(level.gridSize)
      state.pieces = level.pieces.map((p) => ({ ...p, rotation: 0 }))
      state.selectedPieceId = null
      state.timeElapsedSec = 0
      state.mistakes = 0
      state.lastSummary = null
    },
    tickTime(state) {
      if (state.status !== 'in_progress') return
      const level = getSpatialLevel(state.currentLevelId)
      const nextTime = state.timeElapsedSec + 1
      state.timeElapsedSec = nextTime

      if (nextTime >= level.timeLimitSec) {
        state.lastSummary = {
          levelId: level.id,
          levelName: level.name,
          patternIndex: state.currentPatternIndex,
          timeElapsedSec: nextTime,
          mistakes: state.mistakes,
          stars: 0,
          xpEarned: 0,
        }
        state.status = 'completed'
      }
    },
    selectPiece(state, action: PayloadAction<number | null>) {
      if (state.status !== 'in_progress') return
      state.selectedPieceId = action.payload
    },
    rotatePiece(state, action: PayloadAction<number>) {
      if (state.status !== 'in_progress') return
      state.pieces = state.pieces.map((p) => {
        if (p.id !== action.payload) return p
        return { ...p, shape: rotate90(p.shape), rotation: (p.rotation + 90) % 360 }
      })
    },
    switchPattern(state, action: PayloadAction<1 | -1>) {
      if (state.status !== 'in_progress') return
      const level = getSpatialLevel(state.currentLevelId)
      const total = level.targets.length
      if (total <= 1) return
      const next = (state.currentPatternIndex + action.payload + total) % total
      state.currentPatternIndex = next
      state.grid = emptyGrid(level.gridSize)
      state.pieces = level.pieces.map((p) => ({ ...p, rotation: 0 }))
      state.selectedPieceId = null
      state.mistakes = 0
      state.timeElapsedSec = 0
    },
    placeSelectedPiece(state, action: PayloadAction<{ x: number; y: number }>) {
      if (state.status !== 'in_progress') return
      if (state.selectedPieceId == null) return

      const level = getSpatialLevel(state.currentLevelId)
      const target = level.targets[Math.min(state.currentPatternIndex, level.targets.length - 1)]
      const piece = state.pieces.find((p) => p.id === state.selectedPieceId)
      if (!piece) return

      const origin = findPlacementOrigin(piece, level, state.grid, target, action.payload.x, action.payload.y)
      if (!origin) {
        state.mistakes += 1
        return
      }

      const newGrid = applyPieceToGrid(piece, state.grid, origin.x, origin.y)
      state.grid = newGrid
      state.pieces = state.pieces.filter((p) => p.id !== piece.id)
      state.selectedPieceId = null

      if (isComplete(level, target, newGrid)) {
        const stars = starsFor(level, state.mistakes, state.timeElapsedSec)
        const xpEarned = stars * 30
        const prev = state.levelProgress[level.id]
        const bestTimeSec = prev?.bestTimeSec ? Math.min(prev.bestTimeSec, state.timeElapsedSec) : state.timeElapsedSec

        state.xp += xpEarned
        state.levelProgress[level.id] = {
          completed: true,
          stars,
          bestTimeSec,
          mistakes: state.mistakes,
        }

        state.lastSummary = {
          levelId: level.id,
          levelName: level.name,
          patternIndex: state.currentPatternIndex,
          timeElapsedSec: state.timeElapsedSec,
          mistakes: state.mistakes,
          stars,
          xpEarned,
        }

        state.status = 'completed'
      }
    },
    exitSpatialPuzzle(state) {
      const baseLevel = getSpatialLevel(1)
      state.status = 'idle'
      state.currentLevelId = 1
      state.currentPatternIndex = 0
      state.grid = emptyGrid(baseLevel.gridSize)
      state.pieces = baseLevel.pieces.map((p) => ({ ...p, rotation: 0 }))
      state.selectedPieceId = null
      state.timeElapsedSec = 0
      state.mistakes = 0
      state.lastSummary = null
    },
  },
})

export const { startSpatialLevel, tickTime, selectPiece, rotatePiece, switchPattern, placeSelectedPiece, exitSpatialPuzzle } =
  spatialPuzzleSlice.actions

export const selectSpatialPuzzle = (s: RootState) => s.spatialPuzzle

export default spatialPuzzleSlice.reducer
