"use client";

import { useState } from "react";
import PostForm from "../components/posts/PostForm";
import PostList from "../components/posts/PostList";
import { PostWithUser } from "@/types/posts";
import { Button } from "@mui/material";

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

  const handleEditPost = (post: PostWithUser) => {
    console.log("Edit post:", post);
  };

  const handleDeletePost = (postId: string) => {
    setPosts((prev) => prev.filter((post) => post.id !== postId));
  };

  return (
    <div>
      <h1>Posts</h1>
      <p>Share your thoughts and ideas with the community</p>

      <div>
        <Button onClick={() => setIsCreating(!isCreating)}>
          {isCreating ? "Cancel" : "New Post"}
        </Button>

        {isCreating && <PostForm onCancel={() => setIsCreating(false)} />}
      </div>

      <div>
        <h2>Recent Posts</h2>
        <PostList
          posts={posts}
          onEdit={handleEditPost}
          onDelete={handleDeletePost}
          currentUserId="current-user"
        />
      </div>
    </div>
  );
}
