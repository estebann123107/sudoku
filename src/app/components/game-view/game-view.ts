import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import {
  DIFFICULTY_OPTIONS,
  NOTE_DIGITS,
  PREVIEW_BOARD_BOXES,
  formatDuration,
  type PreviewCell,
  type SavedGameSession,
} from '../../models/sudoku.models';
import { GameSessionService } from '../../services/game-session.service';

export interface KeypadDigit {
  readonly digit: number;
  readonly remaining: number;
}

@Component({
  selector: 'app-game-view',
  templateUrl: './game-view.html',
  styleUrl: './game-view.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GameView {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly gameSession = inject(GameSessionService);

  readonly previewBoxes = PREVIEW_BOARD_BOXES;
  readonly noteDigits = NOTE_DIGITS;

  /** Sesión activa iniciada o reanudada desde la pantalla de inicio. */
  readonly session = input.required<SavedGameSession>();

  /** Se emite al pulsar "Nueva partida" para volver a la selección de dificultad. */
  readonly backToStart = output<void>();

  /** Segundos transcurridos en la partida actual. */
  readonly elapsedSeconds = linkedSignal(() => this.session().elapsedSeconds);

  /** Número seleccionado en el teclado inferior (1..9) o null si no hay ninguno. */
  readonly selectedNumber = signal<number | null>(null);

  readonly formattedTime = computed(() => formatDuration(this.elapsedSeconds()));

  readonly difficultyInfo = computed(() => {
    const id = this.session().difficulty;
    return DIFFICULTY_OPTIONS.find((item) => item.id === id) ?? DIFFICULTY_OPTIONS[1];
  });

  readonly progressPercent = computed(() =>
    Math.round((this.difficultyInfo().clues / 81) * 100),
  );

  readonly keypadDigits: readonly KeypadDigit[] = NOTE_DIGITS.map((digit) => {
    const usedCount = PREVIEW_BOARD_BOXES.flat().filter(
      (cell) => cell.value === digit && cell.state !== 'error',
    ).length;
    return {
      digit,
      remaining: Math.max(0, 9 - usedCount),
    };
  });

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const intervalId = window.setInterval(() => {
        const nextSeconds = this.elapsedSeconds() + 1;
        this.elapsedSeconds.set(nextSeconds);
        this.gameSession.setSavedGame({
          ...this.session(),
          elapsedSeconds: nextSeconds,
        });
      }, 1000);

      this.destroyRef.onDestroy(() => {
        window.clearInterval(intervalId);
      });
    }
  }

  selectNumber(digit: number): void {
    this.selectedNumber.update((current) => (current === digit ? null : digit));
  }

  onNewGameClick(): void {
    this.backToStart.emit();
  }

  hasNote(cell: PreviewCell, digit: number): boolean {
    return cell.notes?.includes(digit) ?? false;
  }

  cellClasses(cell: PreviewCell): string {
    const classes = ['sudoku-cell', `sudoku-cell--${cell.state}`];
    if (cell.isUserEntry) {
      classes.push('sudoku-cell--user');
    }
    return classes.join(' ');
  }
}
