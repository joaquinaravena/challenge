"use server";

import { revalidatePath } from "next/cache";
import { uploadImage } from "./upload";
import { PostFormData } from "@/types/posts";
import { createServerSupabaseClient } from "@/supabase";

export interface Post {
  id: string;
  content: string;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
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

/**
 * Mocked function to get all posts
 * In production, this would fetch from Supabase database
 */
export async function getPosts(): Promise<Post[]> {
  try {
    // Simulate database fetch delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Mock posts data
    const mockPosts: Post[] = [
      {
        id: "post-1",
        content: "This is a mock post about Next.js 15 and server actions!",
        imageUrl: "https://images.unsplash.com/mock-1",
        createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
        updatedAt: new Date(Date.now() - 86400000).toISOString(),
        authorId: "mock-user-1",
        authorName: "Mock User 1",
      },
    ];

    return mockPosts;
  } catch (error) {
    console.error("Get posts error:", error);
    return [];
  }
}

/**
 * Mocked function to delete a post
 * In production, this would remove from Supabase database
 */
export async function deletePost(
  postId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    // Simulate deletion delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Revalidate the posts page
    revalidatePath("/posts");
    revalidatePath("/");

    return { success: true };
  } catch (error) {
    console.error("Delete post error:", error);
    return {
      success: false,
      error: "Failed to delete post",
    };
  }
}
