import { supabase } from "../client/supabase";
import { User, Session, AuthError } from "@supabase/supabase-js";

export interface AuthUser {
  id: string;
  email?: string;
  user_metadata?: {
    full_name?: string;
    avatar_url?: string;
    provider?: string;
  };
  created_at: string;
}

export interface AuthContextType {
  user: AuthUser | null;
  session: Session | null;
  loading: boolean;
  signInWithGitHub: (
    setError: (error: string | null) => void
  ) => Promise<{ error: AuthError | null }>;
  signOut: (
    setError: (error: string | null) => void
  ) => Promise<{ error: AuthError | null }>;
  refreshSession: () => Promise<void>;
}

// GitHub OAuth sign in
export const signInWithGitHub = async () => {
  try {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "github",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    return { error };
  } catch (error) {
    return { error: error as AuthError };
  }
};

// Sign out
export const signOut = async () => {
  try {
    const { error } = await supabase.auth.signOut();
    return { error };
  } catch (error) {
    return { error: error as AuthError };
  }
};

// Get current user
export const getCurrentUser = async (): Promise<User | null> => {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return user;
  } catch (error) {
    console.error("Error getting current user:", error);
    return null;
  }
};

// Get current session
export const getCurrentSession = async (): Promise<Session | null> => {
  try {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    return session;
  } catch (error) {
    console.error("Error getting current session:", error);
    return null;
  }
};

// Refresh session
export const refreshSession = async (): Promise<void> => {
  try {
    const { error } = await supabase.auth.refreshSession();
    if (error) {
      console.error("Error refreshing session:", error);
    }
  } catch (error) {
    console.error("Error refreshing session:", error);
  }
};
