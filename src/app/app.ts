import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GameView } from './components/game-view/game-view';
import { Navbar, type AccountAction, type NavSection } from './components/navbar/navbar';
import { StartGame } from './components/start-game/start-game';
import { HowToPlay } from './components/how-to-play/how-to-play';
import { SignUpDialog } from './components/sign-up-dialog/sign-up-dialog';
import { SignInDialog } from './components/sign-in-dialog/sign-in-dialog';
import type { SavedGameSession } from './models/sudoku.models';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, StartGame, GameView, HowToPlay, SignUpDialog, SignInDialog],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly title = signal('sudoku');
  protected readonly activeSection = signal<NavSection>('jugar');
  protected readonly currentSession = signal<SavedGameSession | null>(null);
  protected readonly isSignUpOpen = signal(false);
  protected readonly isSignInOpen = signal(false);

  protected onGameReady(session: SavedGameSession): void {
    this.currentSession.set(session);
  }

  protected onBackToStart(): void {
    this.currentSession.set(null);
  }

  protected onAccountAction(action: AccountAction): void {
    if (action === 'register') {
      this.isSignUpOpen.set(true);
    } else {
      this.isSignInOpen.set(true);
    }
  }
}
