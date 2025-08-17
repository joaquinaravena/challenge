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

  // First, get all posts
  const { data: posts, error: postsError } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (postsError) throw postsError;

  // Then, get all user profiles for the posts
  const userIds = [...new Set(posts.map((post) => post.user_id))];
  const { data: profiles, error: profilesError } = await supabase
    .from("profiles")
    .select("id, full_name, avatar_url, email")
    .in("id", userIds);

  if (profilesError) throw profilesError;

  // Create a map of user profiles for quick lookup
  const profilesMap = new Map(profiles.map((profile) => [profile.id, profile]));

  // Combine posts with user data
  return posts.map((post) => {
    const userProfile = profilesMap.get(post.user_id);
    return {
      ...post,
      user: {
        id: post.user_id,
        full_name: userProfile?.full_name || null,
        avatar_url: userProfile?.avatar_url || null,
        email: userProfile?.email || null,
      },
    };
  });
}

export async function getPost(postId: string): Promise<PostWithUser | null> {
  const supabase = createServerSupabaseClient();

  // First, get the post
  const { data: post, error: postError } = await supabase
    .from("posts")
    .select("*")
    .eq("id", postId)
    .single();

  if (postError) throw postError;

  // Then, get the user profile
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, full_name, avatar_url, email")
    .eq("id", post.user_id)
    .single();

  if (profileError) throw profileError;

  return {
    ...post,
    user: {
      id: post.user_id,
      full_name: profile?.full_name || null,
      avatar_url: profile?.avatar_url || null,
      email: profile?.email || null,
    },
  };
}

export async function deletePost(postId: string): Promise<{ error?: string }> {
  const supabase = createServerSupabaseClient();
  const { error } = await supabase.from("posts").delete().eq("id", postId);
  revalidatePath("/posts");
  return { error: error?.message || undefined };
}
