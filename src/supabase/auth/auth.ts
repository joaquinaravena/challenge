import { supabase } from '../client/supabase'
import type { User, AuthError } from '@supabase/supabase-js'

export interface AuthResponse {
  user: User | null
  error: AuthError | null
}

export const auth = {
  // Sign up with email and password
  async signUp(email: string, password: string): Promise<AuthResponse> {
    if (!supabase) {
      return { user: null, error: { message: 'Supabase client not initialized', status: 500 } as AuthError }
    }
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })
    return { user: data.user, error }
  },

  // Sign in with email and password
  async signIn(email: string, password: string): Promise<AuthResponse> {
    if (!supabase) {
      return { user: null, error: { message: 'Supabase client not initialized', status: 500 } as AuthError }
    }
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    return { user: data.user, error }
  },

  // Sign out
  async signOut(): Promise<{ error: AuthError | null }> {
    if (!supabase) {
      return { error: { message: 'Supabase client not initialized', status: 500 } as AuthError }
    }
    const { error } = await supabase.auth.signOut()
    return { error }
  },

  // Get current user
  async getCurrentUser(): Promise<User | null> {
    if (!supabase) {
      return null
    }
    const { data: { user } } = await supabase.auth.getUser()
    return user
  },

  // Listen to auth state changes
  onAuthStateChange(callback: (user: User | null) => void) {
    if (!supabase) {
      return { data: { subscription: null }, error: { message: 'Supabase client not initialized', status: 500 } as AuthError }
    }
    return supabase.auth.onAuthStateChange((event, session) => {
      callback(session?.user ?? null)
    })
  },

  // Reset password
  async resetPassword(email: string): Promise<{ error: AuthError | null }> {
    if (!supabase) {
      return { error: { message: 'Supabase client not initialized', status: 500 } as AuthError }
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email)
    return { error }
  }
}
