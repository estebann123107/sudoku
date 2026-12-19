import { TestBed } from '@angular/core/testing';
import { SupabaseAuthService } from '../../services/supabase-auth.service';
import { SignInDialog } from './sign-in-dialog';

describe('SignInDialog', () => {
  const authService = {
    signInWithEmail: vi.fn(),
  };

  beforeEach(async () => {
    authService.signInWithEmail.mockReset();
    await TestBed.configureTestingModule({
      imports: [SignInDialog],
      providers: [{ provide: SupabaseAuthService, useValue: authService }],
    }).compileComponents();
  });

  it('should sign in with email and password and report success', async () => {
    authService.signInWithEmail.mockResolvedValue(undefined);

    const fixture = TestBed.createComponent(SignInDialog);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const email = compiled.querySelector<HTMLInputElement>('#signin-email')!;
    const password = compiled.querySelector<HTMLInputElement>('#signin-password')!;
    email.value = 'player@example.com';
    password.value = 'secret123';
    for (const input of [email, password]) {
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    fixture.detectChanges();

    compiled
      .querySelector<HTMLFormElement>('form')!
      .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await fixture.whenStable();

    expect(authService.signInWithEmail).toHaveBeenCalledWith('player@example.com', 'secret123');
    expect(compiled.querySelector('[role="status"]')?.textContent).toContain(
      'Sesión iniciada correctamente',
    );
  });

  it('should show a Supabase authentication error', async () => {
    authService.signInWithEmail.mockRejectedValue(new Error('Credenciales no válidas.'));

    const fixture = TestBed.createComponent(SignInDialog);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const email = compiled.querySelector<HTMLInputElement>('#signin-email')!;
    const password = compiled.querySelector<HTMLInputElement>('#signin-password')!;
    email.value = 'player@example.com';
    password.value = 'wrongpass';
    for (const input of [email, password]) {
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    fixture.detectChanges();

    compiled
      .querySelector<HTMLFormElement>('form')!
      .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await fixture.whenStable();

    expect(compiled.querySelector('[role="alert"]')?.textContent).toContain(
      'Credenciales no válidas',
    );
  });
});
