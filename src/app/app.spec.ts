import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    window.localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the desktop navbar and start game section inside app-shell', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.app-shell')).toBeTruthy();
    expect(compiled.querySelector('app-navbar .topbar')).toBeTruthy();
    expect(compiled.querySelector('app-start-game .home-layout')).toBeTruthy();
    expect(compiled.querySelector('.text-brand')?.textContent?.trim()).toBe('Sudoku');
  });

  it('should open the Supabase sign-up form from the account menu', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLButtonElement>('.account-trigger')?.click();
    await fixture.whenStable();
    compiled.querySelector<HTMLButtonElement>('[role="menuitem"]:nth-child(2)')?.click();
    await fixture.whenStable();

    expect(compiled.querySelector('app-sign-up-dialog [role="dialog"]')).toBeTruthy();
    expect(compiled.querySelector('#signup-email')).toBeTruthy();
  });

  it('should open the sign-in form from the account menu', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLButtonElement>('.account-trigger')?.click();
    await fixture.whenStable();
    compiled.querySelector<HTMLButtonElement>('[role="menuitem"]:first-child')?.click();
    await fixture.whenStable();

    expect(compiled.querySelector('app-sign-in-dialog [role="dialog"]')).toBeTruthy();
    expect(compiled.querySelector('#signin-email')).toBeTruthy();
    expect(compiled.querySelector('#signin-password')).toBeTruthy();
  });

  it('should enter the game view after selecting difficulty and clicking "Jugar partida", and return on "Nueva partida"', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const difficultyOptions = Array.from(
      compiled.querySelectorAll<HTMLButtonElement>('.difficulty-option'),
    );
    difficultyOptions[3].click(); // Experto
    await fixture.whenStable();

    compiled.querySelector<HTMLButtonElement>('app-start-game .btn-primary')?.click();
    await fixture.whenStable();

    expect(compiled.querySelector('app-start-game')).toBeNull();
    expect(compiled.querySelector('app-game-view .game-layout')).toBeTruthy();
    expect(compiled.querySelector('[data-testid="difficulty-label"]')?.textContent?.trim()).toBe(
      'Experto',
    );

    compiled
      .querySelector<HTMLButtonElement>('app-game-view .game-controls .btn-secondary')
      ?.click();
    await fixture.whenStable();

    expect(compiled.querySelector('app-game-view')).toBeNull();
    expect(compiled.querySelector('app-start-game .home-layout')).toBeTruthy();
    expect(compiled.querySelector('app-start-game .btn-secondary')?.textContent?.trim()).toContain(
      'Continuar partida',
    );
  });

  it('should render the how-to-play section from the navbar', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const navLinks = Array.from(compiled.querySelectorAll<HTMLButtonElement>('.topbar-nav-link'));

    navLinks[3].click();
    await fixture.whenStable();

    expect(compiled.querySelector('app-how-to-play')).toBeTruthy();
    expect(
      compiled.querySelector('app-how-to-play #how-to-play-heading')?.textContent?.trim(),
    ).toBe('Cómo jugar Sudoku');
  });
});
