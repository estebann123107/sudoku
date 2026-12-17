export type DifficultyId = 'facil' | 'medio' | 'dificil' | 'experto';

export interface DifficultyOption {
  readonly id: DifficultyId;
  readonly label: string;
  readonly clues: number;
  readonly estimatedTime: string;
  readonly metaLabel: string;
}

export const DIFFICULTY_OPTIONS: readonly DifficultyOption[] = [
  {
    id: 'facil',
    label: 'Fácil',
    clues: 40,
    estimatedTime: '~5 min',
    metaLabel: '40 pistas · ~5 min',
  },
  {
    id: 'medio',
    label: 'Medio',
    clues: 32,
    estimatedTime: '~10 min',
    metaLabel: '32 pistas · ~10 min',
  },
  {
    id: 'dificil',
    label: 'Difícil',
    clues: 26,
    estimatedTime: '~20 min',
    metaLabel: '26 pistas · ~20 min',
  },
  {
    id: 'experto',
    label: 'Experto',
    clues: 22,
    estimatedTime: '30+ min',
    metaLabel: '22 pistas · 30+ min',
  },
];

export interface SavedGameSession {
  readonly difficulty: DifficultyId;
  readonly elapsedSeconds: number;
  readonly startedAt: string;
}

export type CellVisualState =
  | 'given'
  | 'user'
  | 'empty'
  | 'selected'
  | 'related'
  | 'same'
  | 'error'
  | 'notes';

export interface PreviewCell {
  readonly id: string;
  readonly value: number | null;
  readonly state: CellVisualState;
  readonly isUserEntry?: boolean;
  readonly notes?: readonly number[];
}

const NOTE_DIGITS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;
export { NOTE_DIGITS };

/**
 * Datos exactos del tablero de vista previa en la pantalla "01 · Inicio" de Figma,
 * agrupados por las 9 cajas 3×3 para coincidir con la estructura .sudoku-board > .sudoku-box.
 */
export const PREVIEW_BOARD_BOXES: readonly (readonly PreviewCell[])[] = [
  // Caja 1 (F1-F3, C1-C3)
  [
    { id: 'F1C1', value: 5, state: 'given' },
    { id: 'F1C2', value: 3, state: 'given' },
    { id: 'F1C3', value: 4, state: 'user', isUserEntry: true },
    { id: 'F2C1', value: 6, state: 'given' },
    { id: 'F2C2', value: 7, state: 'user', isUserEntry: true },
    { id: 'F2C3', value: null, state: 'related' },
    { id: 'F3C1', value: 1, state: 'user', isUserEntry: true },
    { id: 'F3C2', value: 9, state: 'given' },
    { id: 'F3C3', value: 8, state: 'related' },
  ],
  // Caja 2 (F1-F3, C4-C6)
  [
    { id: 'F1C4', value: 6, state: 'user', isUserEntry: true },
    { id: 'F1C5', value: 7, state: 'given' },
    { id: 'F1C6', value: null, state: 'empty' },
    { id: 'F2C4', value: 1, state: 'given' },
    { id: 'F2C5', value: 9, state: 'given' },
    { id: 'F2C6', value: 5, state: 'given' },
    { id: 'F3C4', value: null, state: 'empty' },
    { id: 'F3C5', value: null, state: 'empty' },
    { id: 'F3C6', value: null, state: 'empty' },
  ],
  // Caja 3 (F1-F3, C7-C9)
  [
    { id: 'F1C7', value: null, state: 'empty' },
    { id: 'F1C8', value: null, state: 'empty' },
    { id: 'F1C9', value: null, state: 'empty' },
    { id: 'F2C7', value: null, state: 'empty' },
    { id: 'F2C8', value: null, state: 'empty' },
    { id: 'F2C9', value: null, state: 'empty' },
    { id: 'F3C7', value: null, state: 'notes', notes: [3, 4, 5, 7] },
    { id: 'F3C8', value: 6, state: 'given' },
    { id: 'F3C9', value: null, state: 'empty' },
  ],
  // Caja 4 (F4-F6, C1-C3)
  [
    { id: 'F4C1', value: 8, state: 'related' },
    { id: 'F4C2', value: null, state: 'related' },
    { id: 'F4C3', value: null, state: 'related' },
    { id: 'F5C1', value: 4, state: 'related' },
    { id: 'F5C2', value: 2, state: 'related', isUserEntry: true },
    { id: 'F5C3', value: null, state: 'selected' },
    { id: 'F6C1', value: 7, state: 'related' },
    { id: 'F6C2', value: null, state: 'related' },
    { id: 'F6C3', value: null, state: 'related' },
  ],
  // Caja 5 (F4-F6, C4-C6)
  [
    { id: 'F4C4', value: null, state: 'empty' },
    { id: 'F4C5', value: 6, state: 'given' },
    { id: 'F4C6', value: null, state: 'empty' },
    { id: 'F5C4', value: 8, state: 'related' },
    { id: 'F5C5', value: null, state: 'related' },
    { id: 'F5C6', value: 3, state: 'related' },
    { id: 'F6C4', value: null, state: 'empty' },
    { id: 'F6C5', value: 2, state: 'given' },
    { id: 'F6C6', value: null, state: 'empty' },
  ],
  // Caja 6 (F4-F6, C7-C9)
  [
    { id: 'F4C7', value: null, state: 'empty' },
    { id: 'F4C8', value: null, state: 'empty' },
    { id: 'F4C9', value: 3, state: 'given' },
    { id: 'F5C7', value: null, state: 'related' },
    { id: 'F5C8', value: null, state: 'related' },
    { id: 'F5C9', value: 1, state: 'related' },
    { id: 'F6C7', value: null, state: 'empty' },
    { id: 'F6C8', value: null, state: 'empty' },
    { id: 'F6C9', value: 6, state: 'given' },
  ],
  // Caja 7 (F7-F9, C1-C3)
  [
    { id: 'F7C1', value: 9, state: 'user', isUserEntry: true },
    { id: 'F7C2', value: 6, state: 'given' },
    { id: 'F7C3', value: null, state: 'related' },
    { id: 'F8C1', value: null, state: 'empty' },
    { id: 'F8C2', value: null, state: 'empty' },
    { id: 'F8C3', value: null, state: 'related' },
    { id: 'F9C1', value: null, state: 'notes', notes: [2, 3] },
    { id: 'F9C2', value: null, state: 'empty' },
    { id: 'F9C3', value: null, state: 'related' },
  ],
  // Caja 8 (F7-F9, C4-C6)
  [
    { id: 'F7C4', value: null, state: 'empty' },
    { id: 'F7C5', value: 8, state: 'error' },
    { id: 'F7C6', value: null, state: 'empty' },
    { id: 'F8C4', value: 4, state: 'given' },
    { id: 'F8C5', value: 1, state: 'given' },
    { id: 'F8C6', value: 9, state: 'given' },
    { id: 'F9C4', value: null, state: 'empty' },
    { id: 'F9C5', value: 8, state: 'given' },
    { id: 'F9C6', value: null, state: 'empty' },
  ],
  // Caja 9 (F7-F9, C7-C9)
  [
    { id: 'F7C7', value: 2, state: 'given' },
    { id: 'F7C8', value: 8, state: 'given' },
    { id: 'F7C9', value: null, state: 'empty' },
    { id: 'F8C7', value: null, state: 'empty' },
    { id: 'F8C8', value: null, state: 'empty' },
    { id: 'F8C9', value: 5, state: 'given' },
    { id: 'F9C7', value: null, state: 'empty' },
    { id: 'F9C8', value: 7, state: 'given' },
    { id: 'F9C9', value: 9, state: 'given' },
  ],
];

export function formatDuration(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(clamped / 60);
  const seconds = clamped % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
