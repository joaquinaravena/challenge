import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/supabase";

export async function GET() {
  try {
    const supabase = createServerSupabaseClient();

    const { data: posts, error: postsError } = await supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (postsError) {
      return NextResponse.json({ error: postsError.message }, { status: 500 });
    }

    const userIds = [...new Set(posts.map((post) => post.user_id))];
    const { data: profiles, error: profilesError } = await supabase
      .from("profiles")
      .select("id, full_name, avatar_url, email")
      .in("id", userIds);

    if (profilesError) {
      return NextResponse.json(
        { error: profilesError.message },
        { status: 500 }
      );
    }

    const profilesMap = new Map(
      profiles.map((profile) => [profile.id, profile])
    );

    const postsWithUsers = posts.map((post) => {
      const userProfile = profilesMap.get(post.user_id);
      return {
        ...post,
        user: {
          id: post.user_id,
          full_name: userProfile?.full_name || null,
          avatar_url: userProfile?.avatar_url || null,
          email: userProfile?.email || null,
        },
      };
    });

    return NextResponse.json(postsWithUsers);
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error", details: String(error) },
      { status: 500 }
    );
  }
}
