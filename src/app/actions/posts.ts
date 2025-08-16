"use server";

import { revalidatePath } from "next/cache";
import { uploadImage } from "./upload";
import { PostFormData } from "@/types/posts";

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

/**
 * Mocked function to create a new post
 * In production, this would save to Supabase database
 */
export async function createPost(
  formData: PostFormData
): Promise<CreatePostResult> {
  try {
    let imageUrl: string | undefined;

    // Handle image upload if present
    if (formData.image) {
      const uploadResult = await uploadImage(formData.image);
      if (!uploadResult.success) {
        return {
          success: false,
          error: uploadResult.error || "Failed to upload image",
        };
      }
      imageUrl = uploadResult.url;
    }

    // Simulate database save delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Mock created post
    const mockPost: Post = {
      id: `post-${Date.now()}`,
      content: formData.content,
      imageUrl,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      authorId: "mock-user-id",
      authorName: "Mock User",
    };

    // Revalidate the posts page to show the new post
    revalidatePath("/posts");
    revalidatePath("/");

    return {
      success: true,
      post: mockPost,
    };
  } catch (error) {
    console.error("Create post error:", error);
    return {
      success: false,
      error: "Failed to create post",
    };
  }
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
      {
        id: "post-2",
        content: "Another mock post to show how the system works.",
        createdAt: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
        updatedAt: new Date(Date.now() - 172800000).toISOString(),
        authorId: "mock-user-2",
        authorName: "Mock User 2",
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
