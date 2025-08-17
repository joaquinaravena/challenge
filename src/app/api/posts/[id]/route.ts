import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/supabase";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const supabase = createServerSupabaseClient();

    const { data, error } = await supabase
      .from("posts")
      .select("*, profiles(id, full_name, avatar_url)")
      .eq("id", id)
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return NextResponse.json({ error: "Post not found" }, { status: 404 });
      }
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const post = {
      ...data,
      user: {
        id: data.profiles?.id,
        full_name: data.profiles?.full_name,
        avatar_url: data.profiles?.avatar_url,
      },
    };

    return NextResponse.json(post);
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error", details: error },
      { status: 500 }
    );
  }
}
