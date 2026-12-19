import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { GameSessionService } from '../../services/game-session.service';
import { GameView } from './game-view';

describe('GameView', () => {
  beforeEach(async () => {
    window.localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [GameView],
    }).compileComponents();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should display the selected difficulty and initial timer', async () => {
    const fixture = TestBed.createComponent(GameView);
    fixture.componentRef.setInput('session', {
      difficulty: 'dificil',
      elapsedSeconds: 0,
      startedAt: '2026-12-19T17:00:00.000Z',
    });
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('[data-testid="difficulty-label"]')?.textContent?.trim()).toBe(
      'Difícil',
    );
    expect(compiled.querySelector('[data-testid="timer-desktop"]')?.textContent?.trim()).toBe(
      '00:00',
    );
    expect(compiled.querySelectorAll('.sudoku-board .sudoku-cell').length).toBe(81);
  });

  it('should increment the timer every second and sync saved session', () => {
    vi.useFakeTimers();

    const sessionService = TestBed.inject(GameSessionService);
    const fixture = TestBed.createComponent(GameView);
    fixture.componentRef.setInput('session', {
      difficulty: 'medio',
      elapsedSeconds: 59,
      startedAt: '2026-12-19T17:00:00.000Z',
    });
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('[data-testid="timer-desktop"]')?.textContent?.trim()).toBe(
      '00:59',
    );

    vi.advanceTimersByTime(3000);
    fixture.detectChanges();

    expect(compiled.querySelector('[data-testid="timer-desktop"]')?.textContent?.trim()).toBe(
      '01:02',
    );
    expect(sessionService.savedGame()?.elapsedSeconds).toBe(62);
  });

  it('should allow selecting and toggling numbers 1 to 9 on the keypad', async () => {
    const fixture = TestBed.createComponent(GameView);
    fixture.componentRef.setInput('session', {
      difficulty: 'facil',
      elapsedSeconds: 0,
      startedAt: '2026-12-19T17:00:00.000Z',
    });
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const keys = Array.from(compiled.querySelectorAll<HTMLButtonElement>('.numpad-key'));
    expect(keys.length).toBe(9);

    keys[4].click(); // número 5
    await fixture.whenStable();

    expect(fixture.componentInstance.selectedNumber()).toBe(5);
    expect(keys[4].classList.contains('is-selected')).toBe(true);
    expect(keys[4].getAttribute('aria-pressed')).toBe('true');

    keys[8].click(); // número 9
    await fixture.whenStable();

    expect(fixture.componentInstance.selectedNumber()).toBe(9);
    expect(keys[4].classList.contains('is-selected')).toBe(false);
    expect(keys[8].classList.contains('is-selected')).toBe(true);

    keys[8].click(); // deseleccionar 9
    await fixture.whenStable();

    expect(fixture.componentInstance.selectedNumber()).toBeNull();
    expect(keys[8].classList.contains('is-selected')).toBe(false);
  });

  it('should emit backToStart when clicking "Nueva partida"', async () => {
    const fixture = TestBed.createComponent(GameView);
    fixture.componentRef.setInput('session', {
      difficulty: 'medio',
      elapsedSeconds: 0,
      startedAt: '2026-12-19T17:00:00.000Z',
    });

    let returned = false;
    fixture.componentInstance.backToStart.subscribe(() => {
      returned = true;
    });
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLButtonElement>('.game-controls .btn-secondary')?.click();
    expect(returned).toBe(true);
  });
});
