import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/supabase";
import { addComment } from "@/app/actions/comments";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: postId } = await params;
    const numericPostId = parseInt(postId, 10);

    if (isNaN(numericPostId)) {
      return NextResponse.json({ error: "Invalid post ID" }, { status: 400 });
    }

    const supabase = createServerSupabaseClient();

    const { data: comments, error: commentsError } = await supabase
      .from("comments")
      .select("*")
      .eq("post_id", numericPostId)
      .order("created_at", { ascending: false });

    if (commentsError) {
      return NextResponse.json(
        { error: commentsError.message },
        { status: 500 }
      );
    }

    if (!comments || comments.length === 0) {
      return NextResponse.json([]);
    }

    const userIds = [...new Set(comments.map((comment) => comment.user_id))];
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
      profiles?.map((profile) => [profile.id, profile]) || []
    );

    const commentsWithUsers = comments.map((comment) => {
      const userProfile = profilesMap.get(comment.user_id);
      return {
        ...comment,
        user: {
          id: comment.user_id,
          full_name: userProfile?.full_name || null,
          avatar_url: userProfile?.avatar_url || null,
          email: userProfile?.email || null,
        },
      };
    });

    return NextResponse.json(commentsWithUsers);
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error", details: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: postId } = await params;
    const numericPostId = parseInt(postId, 10);

    if (isNaN(numericPostId)) {
      return NextResponse.json({ error: "Invalid post ID" }, { status: 400 });
    }

    const authHeader = request.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Authorization header required" },
        { status: 401 }
      );
    }

    const token = authHeader.replace("Bearer ", "");
    const supabase = createServerSupabaseClient();

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser(token);

    if (userError || !user) {
      return NextResponse.json(
        { error: "Invalid or expired token" },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const content = formData.get("content") as string;
    const file = formData.get("file") as File | null;

    if (
      !content ||
      typeof content !== "string" ||
      content.trim().length === 0
    ) {
      return NextResponse.json(
        { error: "Comment content is required" },
        { status: 400 }
      );
    }

    try {
      await addComment(
        numericPostId,
        content.trim(),
        user.id,
        file || undefined
      );
    } catch (error) {
      console.error("Error in addComment:", error);
      return NextResponse.json(
        {
          error: "Failed to add comment",
          details: error instanceof Error ? error.message : String(error),
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "Comment added successfully" },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
