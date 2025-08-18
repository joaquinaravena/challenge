import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/supabase";

export async function POST(request: NextRequest) {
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

    // Sample posts data
    const samplePosts = [
      {
        user_id: user.id,
        content:
          "Hello everyone! This is my first post on this platform. I love sharing ideas and connecting with interesting people.",
        image_url:
          "https://ifftrfxyzcmdnilbpiqq.supabase.co/storage/v1/object/public/images/imagen-default.jpg",
        created_at: new Date().toISOString(),
      },
      {
        user_id: user.id,
        content:
          "I just discovered an incredible new technology. Is anyone else experimenting with the latest web development trends?",
        image_url: null,
        created_at: new Date().toISOString(),
      },
      {
        user_id: user.id,
        content:
          "Reflecting on the future of software development. AI is changing everything, but human creativity remains fundamental.",
        image_url: null,
        created_at: new Date().toISOString(),
      },
    ];

    // Insert posts
    const { data: posts, error: postsError } = await supabase
      .from("posts")
      .insert(samplePosts)
      .select();

    if (postsError) {
      console.error("Error inserting posts:", postsError);
      return NextResponse.json(
        { error: "Error inserting posts" },
        { status: 500 }
      );
    }

    // Sample comments for each post
    const sampleComments = [
      {
        post_id: posts[0].id,
        user_id: user.id,
        content: "Welcome! I'm glad you joined the community.",
        image_url:
          "https://ifftrfxyzcmdnilbpiqq.supabase.co/storage/v1/object/public/images/istockphoto-166376007-612x612.jpg",
        created_at: new Date().toISOString(),
      },
      {
        post_id: posts[0].id,
        user_id: user.id,
        content: "I hope to see more content from you here. Greetings!",
        created_at: new Date().toISOString(),
      },
      {
        post_id: posts[1].id,
        user_id: user.id,
        content:
          "Yes! I'm very excited about the new technologies. What are you specifically trying?",
        created_at: new Date().toISOString(),
      },
      {
        post_id: posts[1].id,
        user_id: user.id,
        content:
          "Web development trends are evolving very fast. It's fascinating to stay up to date.",
        created_at: new Date().toISOString(),
      },
      {
        post_id: posts[2].id,
        user_id: user.id,
        content:
          "Totally agree. AI is a powerful tool, but creativity and critical thinking are unique to humans.",
        created_at: new Date().toISOString(),
      },
      {
        post_id: posts[2].id,
        user_id: user.id,
        content:
          "Interesting reflection. How do you think we can better leverage AI without losing our creative essence?",
        created_at: new Date().toISOString(),
      },
    ];

    // Insert comments
    const { data: comments, error: commentsError } = await supabase
      .from("comments")
      .insert(sampleComments)
      .select();

    if (commentsError) {
      console.error("Error inserting comments:", commentsError);
      return NextResponse.json(
        { error: "Error inserting comments" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Database seeded successfully",
      data: {
        posts: posts.length,
        comments: comments.length,
      },
    });
  } catch (error) {
    console.error("Error seeding database:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
