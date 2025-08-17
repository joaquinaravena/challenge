"use client";

import { useState, useEffect } from "react";
import { Box, Typography, CircularProgress, Chip, Avatar } from "@mui/material";
import { formatLocalTime } from "@/helpers/FormatLocalTime";

interface Comment {
  id: string;
  content: string;
  created_at: string;
  user: {
    id: string;
    full_name?: string;
    email?: string;
    avatar_url?: string;
  };
}

interface CommentsProps {
  postId: string;
  preview?: boolean;
  maxPreviewComments?: number;
}

export default function Comments({
  postId,
  preview = false,
  maxPreviewComments = 2,
}: CommentsProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchComments = async () => {
      try {
        // TODO: Replace with actual API call
        // const fetchedComments = await getComments(postId);
        // setComments(fetchedComments);

        // Mock data for now
        const mockComments: Comment[] = [
          {
            id: "1",
            content: "Great post! Thanks for sharing this.",
            created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
            user: {
              id: "user1",
              full_name: "John Doe",
              email: "john@example.com",
              avatar_url: undefined,
            },
          },
          {
            id: "2",
            content: "This is really helpful information.",
            created_at: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago
            user: {
              id: "user2",
              full_name: "Jane Smith",
              email: "jane@example.com",
              avatar_url: undefined,
            },
          },
          {
            id: "3",
            content: "I have a question about this topic.",
            created_at: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30 minutes ago
            user: {
              id: "user3",
              full_name: "Bob Wilson",
              email: "bob@example.com",
              avatar_url: undefined,
            },
          },
        ];

        setComments(mockComments);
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
          >
            {comment.user.full_name?.[0] || comment.user.email?.[0] || "?"}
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
                {comment.user.full_name || comment.user.email || "Anonymous"}
              </Typography>
              <Chip
                label={formatLocalTime(comment.created_at)}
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
              }}
            >
              {comment.content}
            </Typography>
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
