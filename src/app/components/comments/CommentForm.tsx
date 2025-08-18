"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/supabase/client/supabase";
import ImageUpload from "../posts/ImageUpload";
import { VALIDATION, SUCCESS_MESSAGES } from "@/constants";
import { useFormSubmission, useCharacterCount } from "@/hooks";
import ErrorMessage from "../ui/ErrorMessage";
import {
  Box,
  TextField,
  Button,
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
  const [resetImage, setResetImage] = useState(false);

  const { isSubmitting, error, submitForm, clearError } = useFormSubmission();
  const { isOverLimit, characterInfo } = useCharacterCount(
    content,
    VALIDATION.MAX_COMMENT_LENGTH
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!content.trim()) {
      clearError();
      return;
    }

    await submitForm(async () => {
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
    });
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    if (error) clearError();
  };

  const handleImageChange = (file: File | null) => {
    setImage(file);
  };

  if (!user) {
    return (
      <Paper elevation={1} sx={{ p: 3, mb: 3 }}>
        <Typography variant="body1" color="text.secondary" textAlign="center">
          Please log in to add a comment
        </Typography>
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
            helperText={error || characterInfo}
            inputProps={{
              maxLength: VALIDATION.MAX_COMMENT_LENGTH,
            }}
            disabled={isSubmitting}
          />
        </Box>

        <Box mb={2}>
          <ImageUpload onImageChange={handleImageChange} reset={resetImage} />
        </Box>

        <ErrorMessage error={error} title="Comment Error" />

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
