"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabaseClient } from "@/supabase";
import { uploadImage } from "./upload";
import { Comment } from "@/types/comments";

export async function getComments(postId: number): Promise<Comment[]> {
  const supabase = createServerSupabaseClient();

  const { data: comments, error: commentsError } = await supabase
    .from("comments")
    .select("*")
    .eq("post_id", postId)
    .order("created_at", { ascending: false });

  if (commentsError) throw commentsError;

  if (!comments || comments.length === 0) {
    return [];
  }

  const userIds = [...new Set(comments.map((comment) => comment.user_id))];
  const { data: profiles, error: profilesError } = await supabase
    .from("profiles")
    .select("id, full_name, avatar_url, email")
    .in("id", userIds);

  if (profilesError) throw profilesError;

  const profilesMap = new Map(
    profiles?.map((profile) => [profile.id, profile]) || []
  );

  return comments.map((comment) => {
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
}

export async function addComment(
  postId: number,
  content: string,
  userId: string,
  file?: File
): Promise<void> {
  const supabase = createServerSupabaseClient();

  let imageUrl: string | null = null;
  if (file) {
    const { success, url, error: uploadError } = await uploadImage(file);

    if (uploadError) {
      throw new Error(`Failed to upload image: ${uploadError}`);
    }

    if (!success) {
      throw new Error("Failed to upload image");
    }

    imageUrl = url || null;
  }

  const commentData: {
    post_id: number;
    user_id: string;
    content: string;
    image_url?: string | null;
  } = {
    post_id: postId,
    user_id: userId,
    content,
    image_url: imageUrl || null,
  };

  const { error } = await supabase.from("comments").insert(commentData);

  if (error) {
    throw error;
  }

  revalidatePath(`/posts/${postId}`);
  revalidatePath("/posts");
}
