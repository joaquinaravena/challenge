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
          "¡Hola a todos! Este es mi primer post en esta plataforma. Me encanta compartir ideas y conectar con gente interesante.",
        image_url:
          "https://ifftrfxyzcmdnilbpiqq.supabase.co/storage/v1/object/public/images/imagen-default.jpg",
        created_at: new Date().toISOString(),
      },
      {
        user_id: user.id,
        content:
          "Acabo de descubrir una nueva tecnología increíble. ¿Alguien más está experimentando con las últimas tendencias en desarrollo web?",
        image_url: null,
        created_at: new Date().toISOString(),
      },
      {
        user_id: user.id,
        content:
          "Reflexionando sobre el futuro del desarrollo de software. La IA está cambiando todo, pero la creatividad humana sigue siendo fundamental.",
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
        content: "¡Bienvenido! Me alegra que te hayas unido a la comunidad.",
        image_url:
          "https://ifftrfxyzcmdnilbpiqq.supabase.co/storage/v1/object/public/images/istockphoto-166376007-612x612.jpg",
        created_at: new Date().toISOString(),
      },
      {
        post_id: posts[0].id,
        user_id: user.id,
        content: "Espero ver más contenido tuyo por aquí. ¡Saludos!",
        created_at: new Date().toISOString(),
      },
      {
        post_id: posts[1].id,
        user_id: user.id,
        content:
          "¡Sí! Estoy muy emocionado con las nuevas tecnologías. ¿Qué estás probando específicamente?",
        created_at: new Date().toISOString(),
      },
      {
        post_id: posts[1].id,
        user_id: user.id,
        content:
          "Las tendencias en desarrollo web están evolucionando muy rápido. Es fascinante mantenerse al día.",
        created_at: new Date().toISOString(),
      },
      {
        post_id: posts[2].id,
        user_id: user.id,
        content:
          "Totalmente de acuerdo. La IA es una herramienta poderosa, pero la creatividad y el pensamiento crítico son únicos del ser humano.",
        created_at: new Date().toISOString(),
      },
      {
        post_id: posts[2].id,
        user_id: user.id,
        content:
          "Interesante reflexión. ¿Cómo crees que podemos aprovechar mejor la IA sin perder nuestra esencia creativa?",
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
