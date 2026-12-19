import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SupabaseAuthService {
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
