import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/supabase";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: postId } = await params;
    const supabase = createServerSupabaseClient();

    const { data, error } = await supabase
      .from("comments")
      .select("*")
      .eq("post_id", postId);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data || []);
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error", details: error },
      { status: 500 }
    );
  }
}
