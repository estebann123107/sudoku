import { ChangeDetectionStrategy, Component, HostListener, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SupabaseAuthService } from '../../services/supabase-auth.service';

@Component({
  selector: 'app-sign-up-dialog',
  imports: [FormsModule],
  templateUrl: './sign-up-dialog.html',
  styleUrl: './sign-up-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignUpDialog {
  readonly close = output<void>();

  protected email = '';
  protected password = '';
  protected confirmPassword = '';
  protected readonly isSubmitting = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly successMessage = signal('');

  constructor(private readonly authService: SupabaseAuthService) {}

  protected async register(): Promise<void> {
    if (this.isSubmitting()) {
      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('');

    if (this.password !== this.confirmPassword) {
      this.errorMessage.set('Las contraseñas no coinciden.');
      return;
    }

    this.isSubmitting.set(true);

    try {
      const result = await this.authService.registerWithEmail(this.email.trim(), this.password);
      this.successMessage.set(
        result.emailConfirmationRequired
          ? 'Tu cuenta se creó. Revisa tu correo para confirmar el registro.'
          : 'Tu cuenta se creó correctamente.',
      );
    } catch (error: unknown) {
      if (error instanceof Error) {
        this.errorMessage.set(error.message);
      } else {
        console.error('Error inesperado durante el registro con Supabase.', error);
        this.errorMessage.set('No se pudo completar el registro. Inténtalo de nuevo.');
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
