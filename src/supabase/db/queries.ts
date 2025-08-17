import { supabase } from "../client/supabase";
import type { Database, SupabaseError } from "../types/database.types";

// Profile management functions
export const profileManager = {
  // Create or update a user profile
  async upsertProfile(
    userId: string,
    userData: {
      full_name?: string | null;
      avatar_url?: string | null;
      email?: string | null;
    }
  ) {
    if (!supabase) {
      return {
        data: null,
        error: {
          message: "Supabase client not initialized",
          status: 500,
        } as SupabaseError,
      };
    }

    const { data, error } = await supabase
      .from("profiles")
      .upsert(
        {
          id: userId,
          full_name: userData.full_name,
          avatar_url: userData.avatar_url,
          email: userData.email,
          updated_at: new Date().toISOString(),
        },
        {
          onConflict: "id",
        }
      )
      .select()
      .single();

    return { data, error };
  },

  // Get a user profile by ID
  async getProfile(userId: string) {
    if (!supabase) {
      return {
        data: null,
        error: {
          message: "Supabase client not initialized",
          status: 500,
        } as SupabaseError,
      };
    }

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    return { data, error };
  },

  // Sync all existing users who don't have profiles
  async syncAllUsers() {
    if (!supabase) {
      return {
        data: null,
        error: {
          message: "Supabase client not initialized",
          status: 500,
        } as SupabaseError,
      };
    }

    try {
      // Get all users from auth.users
      const {
        data: { users },
        error: authError,
      } = await supabase.auth.admin.listUsers();
      if (authError) throw authError;

      // Get existing profiles
      const { data: existingProfiles, error: profileError } = await supabase
        .from("profiles")
        .select("id");

      if (profileError) throw profileError;

      const existingProfileIds = new Set(
        existingProfiles?.map((p) => p.id) || []
      );
      const usersWithoutProfiles =
        users?.filter((user) => !existingProfileIds.has(user.id)) || [];

      // Create profiles for users who don't have them
      const results = await Promise.all(
        usersWithoutProfiles.map((user) =>
          this.upsertProfile(user.id, {
            full_name:
              user.user_metadata?.full_name || user.user_metadata?.name,
            avatar_url: user.user_metadata?.avatar_url,
            email: user.email,
          })
        )
      );

      return {
        data: {
          synced: results.filter((r) => !r.error).length,
          total: usersWithoutProfiles.length,
        },
        error: null,
      };
    } catch (error) {
      return {
        data: null,
        error: {
          message: `Error syncing users: ${error}`,
          status: 500,
        } as SupabaseError,
      };
    }
  },
};

// Generic CRUD operations
export const db = {
  // Create a new record
  async create<T extends keyof Database["public"]["Tables"]>(
    table: T,
    data: Database["public"]["Tables"][T]["Insert"]
  ) {
    if (!supabase) {
      return {
        data: null,
        error: {
          message: "Supabase client not initialized",
          status: 500,
        } as SupabaseError,
      };
    }
    const { data: result, error } = await supabase
      .from(table)
      .insert(data)
      .select()
      .single();

    return { data: result, error };
  },

  // Read records with optional filters
  async read<T extends keyof Database["public"]["Tables"]>(
    table: T,
    filters?: Record<string, unknown>
  ) {
    if (!supabase) {
      return {
        data: null,
        error: {
          message: "Supabase client not initialized",
          status: 500,
        } as SupabaseError,
      };
    }
    let query = supabase.from(table).select("*");

    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        query = query.eq(key, value);
      });
    }

    const { data, error } = await query;
    return { data, error };
  },

  // Update a record
  async update<T extends keyof Database["public"]["Tables"]>(
    table: T,
    id: string,
    data: Database["public"]["Tables"][T]["Update"]
  ) {
    if (!supabase) {
      return {
        data: null,
        error: {
          message: "Supabase client not initialized",
          status: 500,
        } as SupabaseError,
      };
    }
    const { data: result, error } = await supabase
      .from(table)
      .update(data)
      .eq("id", id)
      .select()
      .single();

    return { data: result, error };
  },

  // Delete a record
  async delete<T extends keyof Database["public"]["Tables"]>(
    table: T,
    id: string
  ) {
    if (!supabase) {
      return {
        error: {
          message: "Supabase client not initialized",
          status: 500,
        } as SupabaseError,
      };
    }
    const { error } = await supabase.from(table).delete().eq("id", id);

    return { error };
  },

  // Get a single record by ID
  async getById<T extends keyof Database["public"]["Tables"]>(
    table: T,
    id: string
  ) {
    if (!supabase) {
      return {
        data: null,
        error: {
          message: "Supabase client not initialized",
          status: 500,
        } as SupabaseError,
      };
    }
    const { data, error } = await supabase
      .from(table)
      .select("*")
      .eq("id", id)
      .single();

    return { data, error };
  },
};
