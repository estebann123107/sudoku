import { TestBed } from '@angular/core/testing';
import { DIFFICULTY_OPTIONS } from '../../models/sudoku.models';
import { GameSessionService } from '../../services/game-session.service';
import { StartGame } from './start-game';

describe('StartGame', () => {
  let sessionService: GameSessionService;

  beforeEach(async () => {
    window.localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [StartGame],
    }).compileComponents();

    sessionService = TestBed.inject(GameSessionService);
    sessionService.clearSavedGame();
  });

  it('should render the 4 difficulty options with "Medio" selected by default', async () => {
    const fixture = TestBed.createComponent(StartGame);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const options = Array.from(compiled.querySelectorAll<HTMLButtonElement>('.difficulty-option'));
    expect(options.length).toBe(DIFFICULTY_OPTIONS.length);
    expect(options[1].classList.contains('is-selected')).toBe(true);
    expect(options[1].getAttribute('aria-checked')).toBe('true');
  });

  it('should hide "Continuar partida" when no game has been started', async () => {
    const fixture = TestBed.createComponent(StartGame);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.btn-primary')?.textContent?.trim()).toBe('Jugar partida');
    expect(compiled.querySelector('.btn-secondary')).toBeNull();
  });

  it('should show "Continuar partida" with elapsed time when a saved game exists', async () => {
    sessionService.setSavedGame({
      difficulty: 'medio',
      elapsedSeconds: 272, // 04:32
      startedAt: '2026-12-17T14:00:00.000Z',
    });

    const fixture = TestBed.createComponent(StartGame);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const continueBtn = compiled.querySelector<HTMLButtonElement>('.btn-secondary');
    expect(continueBtn?.textContent?.trim()).toBe('Continuar partida · 04:32');
  });

  it('should allow selecting a difficulty and starting a new game', async () => {
    const fixture = TestBed.createComponent(StartGame);
    const emittedSessions: string[] = [];
    fixture.componentInstance.newGame.subscribe((session) => {
      emittedSessions.push(session.difficulty);
    });
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const options = Array.from(compiled.querySelectorAll<HTMLButtonElement>('.difficulty-option'));
    options[2].click(); // Difícil
    await fixture.whenStable();

    expect(fixture.componentInstance.selectedDifficulty()).toBe('dificil');
    expect(options[2].classList.contains('is-selected')).toBe(true);

    compiled.querySelector<HTMLButtonElement>('.btn-primary')?.click();
    await fixture.whenStable();

    expect(emittedSessions).toEqual(['dificil']);
    expect(sessionService.savedGame()?.difficulty).toBe('dificil');
    expect(compiled.querySelector('.btn-secondary')?.textContent?.trim()).toBe(
      'Continuar partida · 00:00',
    );
  });

  it('should emit continueGame when clicking "Continuar partida"', async () => {
    sessionService.setSavedGame({
      difficulty: 'experto',
      elapsedSeconds: 125,
      startedAt: '2026-12-17T14:00:00.000Z',
    });

    const fixture = TestBed.createComponent(StartGame);
    let continuedDifficulty: string | undefined;
    fixture.componentInstance.continueGame.subscribe((session) => {
      continuedDifficulty = session.difficulty;
    });
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLButtonElement>('.btn-secondary')?.click();
    expect(continuedDifficulty).toBe('experto');
  });

  it('should render the 9x9 decorative preview board (81 cells in 9 boxes)', async () => {
    const fixture = TestBed.createComponent(StartGame);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.sudoku-board--preview .sudoku-box').length).toBe(9);
    expect(compiled.querySelectorAll('.sudoku-board--preview .sudoku-cell').length).toBe(81);
    expect(compiled.querySelectorAll('.sudoku-cell--selected').length).toBe(1);
    expect(compiled.querySelectorAll('.sudoku-cell--error').length).toBe(1);
    expect(compiled.querySelectorAll('.sudoku-cell--notes').length).toBe(2);
  });
});
