"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { PostWithUser } from "@/types/posts";
import { deletePost } from "@/app/actions/posts";
import { useAuth } from "@/contexts/AuthContext";
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  IconButton,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PostCard from "@/app/components/posts/PostCard";
import Comments from "@/app/components/comments/Comments";
import CommentForm from "@/app/components/comments/CommentForm";
import { toast } from "react-toastify";

export default function PostPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [post, setPost] = useState<PostWithUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [commentKey, setCommentKey] = useState(0); // For refreshing comments

  const getPost = async (postId: string): Promise<PostWithUser | null> => {
    const response = await fetch(`/api/posts/${postId}`);
    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error("Failed to fetch post");
    }
    return response.json();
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
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
        <IconButton onClick={() => router.push("/posts")}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4" fontWeight="bold">
          Post
        </Typography>
      </Box>

      <PostCard
        post={post}
        currentUserId={user?.id}
        onDelete={handleDeletePost}
        showLink={false}
      />

      <CommentForm
        postId={post.id}
        onCommentAdded={() => {
          setCommentKey((prev) => prev + 1);
        }}
      />

      <Comments
        key={commentKey}
        postId={post.id}
        preview={false}
        showTitle={true}
      />
    </Box>
  );
}
