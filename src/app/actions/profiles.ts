"use server";

import { createServerSupabaseClient } from "@/supabase";

export async function syncUserProfile(
  userId: string,
  userData: {
    full_name?: string | null;
    avatar_url?: string | null;
    email?: string | null;
  }
) {
  try {
    const supabase = createServerSupabaseClient();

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

    if (error) {
      console.error("Error syncing user profile:", error);
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (error) {
    console.error("Error syncing user profile:", error);
    return { success: false, error: String(error) };
  }
}
