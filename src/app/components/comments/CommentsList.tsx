"use client";

import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  CircularProgress,
  Chip,
  Avatar,
  CardMedia,
} from "@mui/material";
import { Comment } from "@/types/comments";
import { formatDistanceToNow } from "date-fns";

interface CommentsListProps {
  postId: number;
  preview?: boolean;
  maxPreviewComments?: number;
}

export default function CommentsList({
  postId,
  preview = false,
  maxPreviewComments = 2,
}: CommentsListProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const response = await fetch(`/api/posts/${postId}/comments`);
        if (!response.ok) {
          throw new Error("Failed to fetch comments");
        }
        const data = await response.json();
        setComments(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch comments"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchComments();
  }, [postId]);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
        <CircularProgress size={20} />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ py: 1 }}>
        <Typography variant="body2" color="error">
          Failed to load comments
        </Typography>
      </Box>
    );
  }

  if (comments.length === 0) {
    return (
      <Box sx={{ py: 1 }}>
        <Typography variant="body2" color="text.secondary">
          No comments yet
        </Typography>
      </Box>
    );
  }

  const displayComments = preview
    ? comments.slice(0, maxPreviewComments)
    : comments;

  const hasMoreComments = preview && comments.length > maxPreviewComments;

  return (
    <Box>
      {displayComments.map((comment) => (
        <Box
          key={comment.id}
          sx={{
            display: "flex",
            gap: 2,
            py: 1,
            borderBottom: preview ? "none" : "1px solid rgba(0, 0, 0, 0.12)",
            "&:last-child": {
              borderBottom: "none",
            },
          }}
        >
          <Avatar
            sx={{
              width: preview ? 24 : 32,
              height: preview ? 24 : 32,
              fontSize: preview ? "0.75rem" : "1rem",
              bgcolor: "primary.main",
            }}
            src={comment.user?.avatar_url || undefined}
          >
            {comment.user?.full_name?.[0] || comment.user?.email?.[0] || "?"}
          </Avatar>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box
              sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}
            >
              <Typography
                variant={preview ? "caption" : "body2"}
                fontWeight="medium"
                sx={{ color: "text.primary" }}
              >
                {comment.user?.full_name || comment.user?.email || "Anonymous"}
              </Typography>
              <Chip
                label={formatDistanceToNow(comment.created_at)}
                size="small"
                variant="outlined"
                sx={{
                  fontSize: preview ? "0.625rem" : "0.75rem",
                  height: preview ? 16 : 20,
                }}
              />
            </Box>

            <Typography
              variant={preview ? "body2" : "body1"}
              sx={{
                color: "text.secondary",
                lineHeight: preview ? 1.3 : 1.5,
                wordBreak: "break-word",
                mb: comment.image_url ? 1 : 0,
              }}
            >
              {comment.content}
            </Typography>

            {comment.image_url && (
              <Box sx={{ mt: 1 }}>
                <CardMedia
                  component="img"
                  image={comment.image_url}
                  alt="Comment image"
                  sx={{
                    width: "100%",
                    maxWidth: preview ? 150 : 300,
                    maxHeight: preview ? 100 : 200,
                    objectFit: "contain",
                    borderRadius: 1,
                    cursor: "pointer",
                    backgroundColor: "rgba(0, 0, 0, 0.04)",
                  }}
                  onClick={() => {
                    if (comment.image_url) {
                      window.open(comment.image_url, "_blank");
                    }
                  }}
                />
              </Box>
            )}
          </Box>
        </Box>
      ))}

      {hasMoreComments && (
        <Box sx={{ py: 1 }}>
          <Typography variant="caption" color="text.secondary">
            +{comments.length - maxPreviewComments} more comments
          </Typography>
        </Box>
      )}
    </Box>
  );
}
