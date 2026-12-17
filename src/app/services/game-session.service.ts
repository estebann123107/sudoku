import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import {
  formatDuration,
  type DifficultyId,
  type SavedGameSession,
} from '../models/sudoku.models';

const STORAGE_KEY = 'sudoku.activeSession';

@Injectable({
  providedIn: 'root',
})
export class GameSessionService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  private readonly _savedGame = signal<SavedGameSession | null>(this.readFromStorage());

  /** Sesión en curso guardada, o null si no existe ninguna partida iniciada. */
  readonly savedGame = this._savedGame.asReadonly();

  /** Indica si existe una partida iniciada lista para reanudar. */
  readonly hasActiveGame = computed(() => this._savedGame() !== null);

  /** Tiempo transcurrido de la partida guardada en formato MM:SS. */
  readonly savedElapsedLabel = computed(() => {
    const current = this._savedGame();
    return current ? formatDuration(current.elapsedSeconds) : '00:00';
  });

  startNewGame(difficulty: DifficultyId): SavedGameSession {
    const session: SavedGameSession = {
      difficulty,
      elapsedSeconds: 0,
      startedAt: new Date().toISOString(),
    };
    this.setSavedGame(session);
    return session;
  }

  setSavedGame(session: SavedGameSession | null): void {
    this._savedGame.set(session);
    this.writeToStorage(session);
  }

  clearSavedGame(): void {
    this.setSavedGame(null);
  }

  private readFromStorage(): SavedGameSession | null {
    if (!this.isBrowser) {
      return null;
    }

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return null;
      }
      const parsed = JSON.parse(raw) as Partial<SavedGameSession>;
      if (
        parsed &&
        typeof parsed.difficulty === 'string' &&
        typeof parsed.elapsedSeconds === 'number' &&
        Number.isFinite(parsed.elapsedSeconds)
      ) {
        return {
          difficulty: parsed.difficulty as DifficultyId,
          elapsedSeconds: parsed.elapsedSeconds,
          startedAt: typeof parsed.startedAt === 'string' ? parsed.startedAt : '',
        };
      }
      return null;
    } catch {
      return null;
    }
  }

  private writeToStorage(session: SavedGameSession | null): void {
    if (!this.isBrowser) {
      return;
    }

    try {
      if (session) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignorar errores de almacenamiento (modo privado o cuota excedida).
    }
  }
}
