"use client";

import { useState } from "react";
import PostForm from "../components/posts/PostForm";
import PostList from "../components/posts/PostList";
import { PostFormData, PostWithUser } from "@/types/posts";
import ErrorBoundary from "../components/ui/ErrorBoundary";

// Mock data for demonstration - replace with real data from your database
const mockPosts: PostWithUser[] = [
  {
    id: "1",
    user_id: "user1",
    content:
      "This is my first post! I'm excited to share my thoughts with everyone.",
    image_url: null,
    created_at: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 minutes ago
    updated_at: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    user: {
      id: "user1",
      email: "user1@example.com",
      user_metadata: {
        full_name: "John Doe",
        avatar_url:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      },
    },
  },
  {
    id: "2",
    user_id: "user2",
    content:
      "Just finished working on an amazing project! Here's what I learned...",
    image_url:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    updated_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    user: {
      id: "user2",
      email: "user2@example.com",
      user_metadata: {
        full_name: "Jane Smith",
        avatar_url:
          "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      },
    },
  },
];

export default function PostsPage() {
  const [posts, setPosts] = useState<PostWithUser[]>(mockPosts);
  const [isCreating, setIsCreating] = useState(false);

  const handleCreatePost = async (data: PostFormData) => {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Create mock post - replace with real API call
    const newPost: PostWithUser = {
      id: Date.now().toString(),
      user_id: "current-user", // Replace with actual user ID from auth
      content: data.content,
      image_url: data.image ? URL.createObjectURL(data.image) : null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      user: {
        id: "current-user",
        email: "current@example.com",
        user_metadata: {
          full_name: "Current User",
          avatar_url:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        },
      },
    };

    setPosts((prev) => [newPost, ...prev]);
    setIsCreating(false);
  };

  const handleEditPost = (post: PostWithUser) => {
    // Implement edit functionality
    console.log("Edit post:", post);
  };

  const handleDeletePost = (postId: string) => {
    setPosts((prev) => prev.filter((post) => post.id !== postId));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Posts</h1>
          <p className="text-gray-600">
            Share your thoughts and ideas with the community
          </p>
        </div>

        <ErrorBoundary>
          {/* Create Post Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                Create a New Post
              </h2>
              <button
                onClick={() => setIsCreating(!isCreating)}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                {isCreating ? "Cancel" : "New Post"}
              </button>
            </div>

            {isCreating && (
              <PostForm
                onCancel={() => setIsCreating(false)}
                className="mb-6"
              />
            )}
          </div>

          {/* Posts List */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Recent Posts
            </h2>
            <PostList
              posts={posts}
              onEdit={handleEditPost}
              onDelete={handleDeletePost}
              currentUserId="current-user" // Replace with actual user ID from auth
            />
          </div>
        </ErrorBoundary>
      </div>
    </div>
  );
}
