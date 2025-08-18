"use server";

import { revalidatePath } from "next/cache";
import { uploadImage } from "./upload";
import { PostFormData, PostWithUser } from "@/types/posts";
import { createServerSupabaseClient } from "@/supabase";
import { VALIDATION } from "@/constants";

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
  try {
    const supabase = createServerSupabaseClient();
    let imageUrl = null;

    if (formData.image) {
      if (formData.image.size > VALIDATION.MAX_IMAGE_SIZE) {
        throw new Error(
          "Image file is too large. Please use an image smaller than 5MB."
        );
      }

      const {
        success,
        url,
        error: uploadError,
      } = await uploadImage(formData.image);

      if (!success) {
        throw new Error(`Failed to upload image: ${uploadError}`);
      }

      imageUrl = url || null;
    }

    const { error } = await supabase.from("posts").insert({
      user_id: formData.user_id,
      content: formData.content,
      image_url: imageUrl || null,
    });

    if (error) {
      throw new Error(`Database error: ${error.message}`);
    }

    revalidatePath("/posts");
  } catch (error) {
    // Re-throw with better error message
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("An unexpected error occurred while creating the post");
  }
}

export async function getPosts(): Promise<PostWithUser[]> {
  const supabase = createServerSupabaseClient();

  const { data: posts, error: postsError } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (postsError) throw postsError;

  const userIds = [...new Set(posts.map((post) => post.user_id))];
  const { data: profiles, error: profilesError } = await supabase
    .from("profiles")
    .select("id, full_name, avatar_url, email")
    .in("id", userIds);

  if (profilesError) throw profilesError;

  const profilesMap = new Map(
    profiles?.map((profile) => [profile.id, profile]) || []
  );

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

export async function getPost(postId: number): Promise<PostWithUser | null> {
  const supabase = createServerSupabaseClient();

  const { data: post, error: postError } = await supabase
    .from("posts")
    .select("*")
    .eq("id", postId)
    .single();

  if (postError) throw postError;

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

export async function deletePost(postId: number): Promise<{ error?: string }> {
  const supabase = createServerSupabaseClient();
  const { error } = await supabase.from("posts").delete().eq("id", postId);
  revalidatePath("/posts");
  return { error: error?.message || undefined };
}
