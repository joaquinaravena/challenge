"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/supabase/client/supabase";
import ImageUpload from "../posts/ImageUpload";
import { VALIDATION, ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants";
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
  postId: number;
  onCommentAdded?: () => void;
}

export default function CommentForm({
  postId,
  onCommentAdded,
}: CommentFormProps) {
  const { user } = useAuth();
  const [content, setContent] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resetImage, setResetImage] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!content.trim()) {
      setError(ERROR_MESSAGES.COMMENT.TOO_SHORT);
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      // Get the current session token
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session?.access_token) {
        throw new Error("No active session");
      }

      // Create FormData to send both content and file
      const formData = new FormData();
      formData.append("content", content.trim());
      if (image) {
        formData.append("file", image);
      }

      const response = await fetch(`/api/posts/${postId}/comments`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to add comment");
      }

      toast.success(SUCCESS_MESSAGES.COMMENT.CREATED);
      setContent("");
      setImage(null);
      setResetImage(true);
      onCommentAdded?.();

      setTimeout(() => setResetImage(false), 100);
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

  const handleImageChange = (file: File | null) => {
    setImage(file);
  };

  const characterCount = content.length;
  const isOverLimit = characterCount > VALIDATION.MAX_COMMENT_LENGTH;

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
            error={!!error || isOverLimit}
            helperText={
              error || isOverLimit
                ? error || ERROR_MESSAGES.COMMENT.TOO_LONG
                : `${characterCount}/${VALIDATION.MAX_COMMENT_LENGTH} characters`
            }
            inputProps={{
              maxLength: VALIDATION.MAX_COMMENT_LENGTH,
            }}
            disabled={isSubmitting}
          />
        </Box>

        <Box mb={2}>
          <ImageUpload onImageChange={handleImageChange} reset={resetImage} />
        </Box>

        {error && (
          <Box mb={2}>
            <Alert severity="error">{error}</Alert>
          </Box>
        )}

        <Box display="flex" justifyContent="flex-end">
          <Button
            type="submit"
            disabled={isSubmitting || !content.trim() || isOverLimit}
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
