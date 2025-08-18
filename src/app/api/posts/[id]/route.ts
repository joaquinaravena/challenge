import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/supabase";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const postId = parseInt(id, 10);

    if (isNaN(postId)) {
      return NextResponse.json({ error: "Invalid post ID" }, { status: 400 });
    }

    const supabase = createServerSupabaseClient();

    const { data: post, error: postError } = await supabase
      .from("posts")
      .select("*")
      .eq("id", postId)
      .single();

    if (postError) {
      if (postError.code === "PGRST116") {
        return NextResponse.json({ error: "Post not found" }, { status: 404 });
      }
      return NextResponse.json({ error: postError.message }, { status: 500 });
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("id, full_name, avatar_url, email")
      .eq("id", post.user_id)
      .single();

    if (profileError) {
      // Continue without profile data rather than failing completely
    }

    const postWithUser = {
      ...post,
      user: {
        id: post.user_id,
        full_name: profile?.full_name || null,
        avatar_url: profile?.avatar_url || null,
        email: profile?.email || null,
      },
    };

    return NextResponse.json(postWithUser);
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error", details: String(error) },
      { status: 500 }
    );
  }
}
