import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/supabase";

export async function DELETE(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();

    // Get the authorization header
    const authHeader = request.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "No authorization token" },
        { status: 401 }
      );
    }

    const token = authHeader.replace("Bearer ", "");

    // Verify the token and get user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Delete all comments first (due to foreign key constraints)
    const { error: commentsError } = await supabase
      .from("comments")
      .delete()
      .neq("id", 0); // Delete all comments

    if (commentsError) {
      console.error("Error deleting comments:", commentsError);
      return NextResponse.json(
        { error: "Error deleting comments" },
        { status: 500 }
      );
    }

    // Delete all posts
    const { error: postsError } = await supabase
      .from("posts")
      .delete()
      .neq("id", 0); // Delete all posts

    if (postsError) {
      console.error("Error deleting posts:", postsError);
      return NextResponse.json(
        { error: "Error deleting posts" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Database cleared successfully",
    });
  } catch (error) {
    console.error("Error clearing database:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
