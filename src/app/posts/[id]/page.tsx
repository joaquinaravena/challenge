"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { PostWithUser } from "@/types/posts";
import { deletePost, getPost } from "@/app/actions/posts";
import { useAuth } from "@/contexts/AuthContext";
import { Box, Typography, CircularProgress, Alert } from "@mui/material";
import PostCard from "@/app/components/posts/PostCard";
import { toast } from "react-toastify";

export default function PostPage() {
  const params = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState<PostWithUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

      {/* TODO: Add comments section here */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" gutterBottom>
          Comments
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Comments functionality coming soon...
        </Typography>
      </Box>
    </Box>
  );
}
