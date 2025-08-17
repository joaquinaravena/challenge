import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/supabase";

export async function GET() {
  try {
    const supabase = createServerSupabaseClient();
    const { data, error } = await supabase
      .from("posts")
      .select("*, profiles(id, full_name, avatar_url)")
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const posts = data.map((post) => ({
      ...post,
      user: {
        id: post.user_id,
        full_name: post.profiles?.full_name,
        avatar_url: post.profiles?.avatar_url,
        email: post.profiles?.email,
      },
    }));

    return NextResponse.json(posts);
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error", details: error },
      { status: 500 }
    );
  }
}
