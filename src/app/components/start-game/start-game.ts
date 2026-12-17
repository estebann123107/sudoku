import { ChangeDetectionStrategy, Component, computed, inject, input, model, output } from '@angular/core';
import {
  DIFFICULTY_OPTIONS,
  NOTE_DIGITS,
  PREVIEW_BOARD_BOXES,
  formatDuration,
  type DifficultyId,
  type PreviewCell,
  type SavedGameSession,
} from '../../models/sudoku.models';
import { GameSessionService } from '../../services/game-session.service';

@Component({
  selector: 'app-start-game',
  templateUrl: './start-game.html',
  styleUrl: './start-game.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StartGame {
  private readonly gameSession = inject(GameSessionService);

  readonly difficulties = DIFFICULTY_OPTIONS;
  readonly previewBoxes = PREVIEW_BOARD_BOXES;
  readonly noteDigits = NOTE_DIGITS;

  /** Fecha mostrada en la etiqueta del reto diario. */
  readonly challengeDate = input<Date>(new Date());

  /** Dificultad seleccionada (por defecto 'medio', igual que en Figma). */
  readonly selectedDifficulty = model<DifficultyId>('medio');

  /** Se emite al iniciar una partida nueva con la dificultad elegida. */
  readonly newGame = output<SavedGameSession>();

  /** Se emite al reanudar la partida guardada en curso. */
  readonly continueGame = output<SavedGameSession>();

  readonly savedGame = this.gameSession.savedGame;

  readonly dailyChallengeLabel = computed(() => {
    const formattedDate = new Intl.DateTimeFormat('es-ES', {
      day: 'numeric',
      month: 'long',
    }).format(this.challengeDate());
    return `Reto diario · ${formattedDate}`;
  });

  readonly continueButtonLabel = computed(() => {
    const current = this.savedGame();
    if (!current) {
      return '';
    }
    return `Continuar partida · ${formatDuration(current.elapsedSeconds)}`;
  });

  selectDifficulty(difficulty: DifficultyId): void {
    this.selectedDifficulty.set(difficulty);
  }

  onStartNewGame(): void {
    const session = this.gameSession.startNewGame(this.selectedDifficulty());
    this.newGame.emit(session);
  }

  onContinueGame(): void {
    const current = this.savedGame();
    if (current) {
      this.continueGame.emit(current);
    }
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
