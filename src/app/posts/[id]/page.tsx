"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { PostWithUser } from "@/types/posts";
import { deletePost, getPost } from "@/app/actions/posts";
import { useAuth } from "@/contexts/AuthContext";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Chip,
  IconButton,
  CircularProgress,
  Alert,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { toast } from "react-toastify";
import { formatLocalTime } from "@/helpers/FormatLocalTime";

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

      <Card
        variant="outlined"
        sx={{
          minHeight: post.image_url ? 400 : 200,
          maxHeight: post.image_url ? 600 : 300,
        }}
      >
        <CardContent>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              mb: 1,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography variant="subtitle1" fontWeight="bold">
                {post.user.full_name || post.user.email || "Anonymous"}
              </Typography>
              <Chip
                label={formatLocalTime(post.created_at)}
                size="small"
                variant="outlined"
                sx={{ fontSize: "0.75rem" }}
              />
            </Box>
            {user?.id === post.user_id && (
              <Box sx={{ display: "flex", gap: 1 }}>
                <IconButton size="small" onClick={handleDeletePost}>
                  <DeleteOutlineIcon />
                </IconButton>
              </Box>
            )}
          </Box>

          <Typography variant="body1" sx={{ mb: post.image_url ? 2 : 0 }}>
            {post.content}
          </Typography>

          {post.image_url && (
            <Box sx={{ mt: 2 }}>
              <CardMedia
                component="img"
                image={post.image_url}
                alt="Post image"
                sx={{
                  width: "100%",
                  maxHeight: 300,
                  objectFit: "contain",
                  borderRadius: 1,
                  cursor: "pointer",
                  backgroundColor: "rgba(0, 0, 0, 0.04)",
                }}
                onClick={() =>
                  post.image_url && window.open(post.image_url, "_blank")
                }
              />
            </Box>
          )}
        </CardContent>
      </Card>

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
