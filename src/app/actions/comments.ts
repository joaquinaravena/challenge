"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabaseClient } from "@/supabase";
import { uploadImage } from "./upload";
import { Comment } from "@/types/comments";

export async function getComments(postId: string): Promise<Comment[]> {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("comments")
    .select("*")
    .eq("post_id", postId);
  if (error) throw error;
  return data;
}

export async function addComment(
  postId: string,
  content: string,
  file?: File
): Promise<void> {
  const supabase = createServerSupabaseClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) throw new Error("No authenticated");

  let imageUrl: string | null = null;
  if (file) {
    const { success, url, error: uploadError } = await uploadImage(file);
    if (uploadError) throw uploadError;
    if (!success) throw new Error("Failed to upload image");
    imageUrl = url || null;
  }

  const { error } = await supabase.from("comments").insert({
    post_id: postId,
    user_id: user.id,
    content,
    image_url: imageUrl || null,
  });

  if (error) throw error;

  revalidatePath(`/post/${postId}`);
}
