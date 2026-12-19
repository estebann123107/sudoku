import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GameView } from './components/game-view/game-view';
import { Navbar, type LanguageCode, type NavSection } from './components/navbar/navbar';
import { StartGame } from './components/start-game/start-game';
import { HowToPlay } from './components/how-to-play/how-to-play';
import type { SavedGameSession } from './models/sudoku.models';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, StartGame, GameView, HowToPlay],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly title = signal('sudoku');
  protected readonly activeSection = signal<NavSection>('jugar');
  protected readonly language = signal<LanguageCode>('ES');
  protected readonly currentSession = signal<SavedGameSession | null>(null);

  protected onGameReady(session: SavedGameSession): void {
    this.currentSession.set(session);
  }

  protected onBackToStart(): void {
    this.currentSession.set(null);
  }
}
