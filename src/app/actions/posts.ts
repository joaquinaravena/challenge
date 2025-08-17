"use server";

import { revalidatePath } from "next/cache";
import { uploadImage } from "./upload";
import { PostFormData, PostWithUser } from "@/types/posts";
import { createServerSupabaseClient } from "@/supabase";

export interface Post {
  id: string;
  content: string;
  imageUrl?: string;
  createdAt: string;
  authorId: string;
  authorName: string;
}

export interface CreatePostResult {
  success: boolean;
  post?: Post;
  error?: string;
}

export async function createPost(formData: PostFormData): Promise<void> {
  const supabase = createServerSupabaseClient();
  let imageUrl = null;
  if (formData.image) {
    const {
      success,
      url,
      error: uploadError,
    } = await uploadImage(formData.image);
    if (!success) throw new Error("Failed to upload image" + uploadError);
    imageUrl = url || null;
  }
  const { error } = await supabase.from("posts").insert({
    user_id: formData.user_id,
    content: formData.content,
    image_url: imageUrl || null,
  });
  revalidatePath("/posts");
  if (error) throw error;
}

export async function getPosts(): Promise<PostWithUser[]> {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*, profiles(id, full_name, avatar_url)")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data.map((post) => ({
    ...post,
    user: {
      id: post.user_id,
      full_name: post.profiles?.full_name,
      avatar_url: post.profiles?.avatar_url,
      email: post.profiles?.email,
    },
  }));
}

export async function getPost(postId: string): Promise<PostWithUser | null> {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*, profiles(id, full_name, avatar_url)")
    .eq("id", postId)
    .single();
  if (error) throw error;
  return {
    ...data,
    user: {
      id: data.profiles?.id,
      full_name: data.profiles?.full_name,
      avatar_url: data.profiles?.avatar_url,
    },
  };
}

export async function deletePost(postId: string): Promise<{ error?: string }> {
  const supabase = createServerSupabaseClient();
  const { error } = await supabase.from("posts").delete().eq("id", postId);
  revalidatePath("/posts");
  return { error: error?.message || undefined };
}
