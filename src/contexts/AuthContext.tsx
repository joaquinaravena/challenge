"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/supabase/client/supabase";
import {
  AuthUser,
  AuthContextType,
  signInWithGitHub,
  signOut,
  refreshSession,
} from "@/supabase/auth/auth";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getInitialSession = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        setSession(session);
        setUser(session?.user ? transformUser(session.user) : null);
      } catch (error) {
        console.error("Error getting initial session:", error);
      } finally {
        setLoading(false);
      }
    };

    getInitialSession();

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setSession(session);
      setUser(session?.user ? transformUser(session.user) : null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const transformUser = (user: User): AuthUser => ({
    id: user.id,
    email: user.email || undefined,
    user_metadata: {
      full_name: user.user_metadata?.full_name,
      avatar_url: user.user_metadata?.avatar_url,
      provider: user.user_metadata?.provider,
    },
    created_at: user.created_at,
  });

  const handleSignInWithGitHub = async (
    setError: (error: string | null) => void
  ) => {
    setLoading(true);
    setError(null);
    const { error } = await signInWithGitHub();
    if (error) {
      setError(error.message);
      setLoading(false);
    }
    return { error };
  };

  const handleSignOut = async (setError: (error: string | null) => void) => {
    setLoading(true);
    setError(null);
    const { error } = await signOut();
    if (error) {
      setError(error.message);
    }
    setLoading(false);
    return { error };
  };

  const handleRefreshSession = async () => {
    await refreshSession();
  };

  const value: AuthContextType = {
    user,
    session,
    loading,
    signInWithGitHub: handleSignInWithGitHub,
    signOut: handleSignOut,
    refreshSession: handleRefreshSession,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
