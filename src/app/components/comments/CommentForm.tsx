"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import {
  Box,
  TextField,
  Button,
  Alert,
  Paper,
  Typography,
  CircularProgress,
} from "@mui/material";
import { toast } from "react-toastify";

interface CommentFormProps {
  postId: string;
  onCommentAdded?: () => void;
}

export default function CommentForm({
  postId,
  onCommentAdded,
}: CommentFormProps) {
  const { user } = useAuth();
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!content.trim()) {
      setError("Please enter a comment");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch(`/api/posts/${postId}/comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content: content.trim() }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to add comment");
      }

      toast.success("Comment added successfully!");
      setContent("");
      onCommentAdded?.();
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to add comment";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    if (error) setError(null);
  };

  if (!user) {
    return (
      <Paper elevation={1} sx={{ p: 3, mb: 3 }}>
        <Alert severity="info">Please log in to add a comment</Alert>
      </Paper>
    );
  }

  return (
    <Paper elevation={1} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" gutterBottom>
        Add a Comment
      </Typography>

      <form onSubmit={handleSubmit}>
        <Box mb={2}>
          <TextField
            id="comment-content"
            name="content"
            label="Your comment"
            value={content}
            onChange={handleContentChange}
            placeholder="Share your thoughts..."
            fullWidth
            multiline
            rows={3}
            error={!!error}
            helperText={error}
            disabled={isSubmitting}
          />
        </Box>

        <Box display="flex" justifyContent="flex-end">
          <Button
            type="submit"
            disabled={isSubmitting || !content.trim()}
            variant="contained"
            color="primary"
            startIcon={isSubmitting ? <CircularProgress size={20} /> : null}
          >
            {isSubmitting ? "Adding..." : "Add Comment"}
          </Button>
        </Box>
      </form>
    </Paper>
  );
}
