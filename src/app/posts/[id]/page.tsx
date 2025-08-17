"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { PostWithUser } from "@/types/posts";
import { deletePost } from "@/app/actions/posts";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/supabase/client/supabase";
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  Divider,
} from "@mui/material";
import PostCard from "@/app/components/posts/PostCard";
import Comments from "@/app/components/comments/Comments";
import { toast } from "react-toastify";

export default function PostPage() {
  const params = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState<PostWithUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Helper function to get a single post
  const getPost = async (postId: string): Promise<PostWithUser | null> => {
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
  };

  useEffect(() => {
    const fetchPost = async () => {
      if (!params.id || typeof params.id !== "string") {
        setError("Invalid post ID");
        setLoading(false);
        return;
      }

      try {
        const fetchedPost = await getPost(params.id);
        if (fetchedPost) {
          setPost(fetchedPost);
        } else {
          setError("Post not found");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch post");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [params.id]);

  const handleDeletePost = async () => {
    if (!post) return;

    try {
      await deletePost(post.id);
      toast.success("Post deleted successfully");
      setTimeout(() => {
        window.location.href = "/posts";
      }, 1000);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to delete post");
    }
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "50vh",
        }}
      >
        <CircularProgress size={40} />
      </Box>
    );
  }

  if (error || !post) {
    return (
      <Box sx={{ maxWidth: 800, mx: "auto", p: 3 }}>
        <Alert severity="error">{error || "Post not found"}</Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", p: 3 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Post
      </Typography>

      <PostCard
        post={post}
        currentUserId={user?.id}
        onDelete={handleDeletePost}
        showLink={false}
      />

      <Comments postId={post.id} preview={false} showTitle={true} />
    </Box>
  );
}
