import { ChangeDetectionStrategy, Component, HostListener, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SupabaseAuthService } from '../../services/supabase-auth.service';

@Component({
  selector: 'app-sign-in-dialog',
  imports: [FormsModule],
  templateUrl: './sign-in-dialog.html',
  styleUrl: './sign-in-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignInDialog {
  readonly close = output<void>();

  protected email = '';
  protected password = '';
  protected readonly isSubmitting = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly successMessage = signal('');

  constructor(private readonly authService: SupabaseAuthService) {}

  protected async signIn(): Promise<void> {
    if (this.isSubmitting()) {
      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('');
    this.isSubmitting.set(true);

    try {
      await this.authService.signInWithEmail(this.email.trim(), this.password);
      this.successMessage.set('Sesión iniciada correctamente.');
    } catch (error: unknown) {
      if (error instanceof Error) {
        this.errorMessage.set(error.message);
      } else {
        console.error('Error inesperado durante el inicio de sesión con Supabase.', error);
        this.errorMessage.set('No se pudo iniciar sesión. Inténtalo de nuevo.');
      }
    } finally {
      this.isSubmitting.set(false);
    }
  }

  protected clearMessages(): void {
    this.errorMessage.set('');
    this.successMessage.set('');
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.close.emit();
  }
}
