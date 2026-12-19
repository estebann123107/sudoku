import { TestBed } from '@angular/core/testing';
import { SupabaseAuthService } from '../../services/supabase-auth.service';
import { SignUpDialog } from './sign-up-dialog';

describe('SignUpDialog', () => {
  const authService = {
    registerWithEmail: vi.fn(),
  };

  beforeEach(async () => {
    authService.registerWithEmail.mockReset();
    await TestBed.configureTestingModule({
      imports: [SignUpDialog],
      providers: [{ provide: SupabaseAuthService, useValue: authService }],
    }).compileComponents();
  });

  it('should submit valid registration data and show the email confirmation message', async () => {
    authService.registerWithEmail.mockResolvedValue({ emailConfirmationRequired: true });

    const fixture = TestBed.createComponent(SignUpDialog);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const email = compiled.querySelector<HTMLInputElement>('#signup-email')!;
    const password = compiled.querySelector<HTMLInputElement>('#signup-password')!;
    const confirmation = compiled.querySelector<HTMLInputElement>('#signup-confirm-password')!;
    email.value = 'player@example.com';
    password.value = 'secret123';
    confirmation.value = 'secret123';
    for (const input of [email, password, confirmation]) {
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    fixture.detectChanges();

    compiled.querySelector<HTMLFormElement>('form')!.dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );
    await fixture.whenStable();

    expect(authService.registerWithEmail).toHaveBeenCalledWith(
      'player@example.com',
      'secret123',
    );
    expect(compiled.querySelector('[role="status"]')?.textContent).toContain(
      'Revisa tu correo',
    );
  });

  it('should prevent registration when passwords do not match', async () => {
    const fixture = TestBed.createComponent(SignUpDialog);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const email = compiled.querySelector<HTMLInputElement>('#signup-email')!;
    const password = compiled.querySelector<HTMLInputElement>('#signup-password')!;
    const confirmation = compiled.querySelector<HTMLInputElement>('#signup-confirm-password')!;
    email.value = 'player@example.com';
    password.value = 'secret123';
    confirmation.value = 'different123';
    for (const input of [email, password, confirmation]) {
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    fixture.detectChanges();

    compiled.querySelector<HTMLFormElement>('form')!.dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );
    await fixture.whenStable();

    expect(authService.registerWithEmail).not.toHaveBeenCalled();
    expect(compiled.querySelector('[role="alert"]')?.textContent).toContain(
      'Las contraseñas no coinciden',
    );
  });
});
