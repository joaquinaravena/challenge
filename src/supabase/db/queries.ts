import { supabase } from "../client/supabase";
import type { Database, SupabaseError } from "../types/database.types";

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
