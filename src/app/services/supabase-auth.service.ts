import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SupabaseAuthService {
  async signInWithEmail(email: string, password: string): Promise<void> {
    const { supabase } = await import('../../../supabeseClient.js');
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw error;
    }
  }

  async registerWithEmail(
    email: string,
    password: string,
  ): Promise<{ emailConfirmationRequired: boolean }> {
    const { supabase } = await import('../../../supabeseClient.js');
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      throw error;
    }

    return { emailConfirmationRequired: data.session === null };
  }
}
