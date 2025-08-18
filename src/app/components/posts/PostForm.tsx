"use client";

import { useState, useEffect } from "react";
import { PostFormData } from "@/types/posts";
import { createPost } from "@/app/actions/posts";
import ImageUpload from "./ImageUpload";
import { VALIDATION } from "@/constants";
import { useFormSubmission, useCharacterCount } from "@/hooks";
import ErrorMessage from "../ui/ErrorMessage";
import { Box, Button, CircularProgress, Paper, TextField } from "@mui/material";

interface PostFormProps {
  onCancel?: () => void;
  onSuccess?: () => void;
  initialData?: Partial<PostFormData>;
  className?: string;
}

export default function PostForm({
  initialData,
  onSuccess,
  onCancel,
}: PostFormProps) {
  const [formData, setFormData] = useState<PostFormData>({
    user_id: initialData?.user_id || "",
    content: "",
    image: null,
  });
  const [resetImage, setResetImage] = useState(false);

  const { isSubmitting, error, submitForm, clearError } = useFormSubmission();
  const { isOverLimit, characterInfo } = useCharacterCount(
    formData.content,
    VALIDATION.MAX_POST_LENGTH
  );

  // Update formData when initialData changes
  useEffect(() => {
    if (initialData?.user_id && initialData.user_id.trim() !== "") {
      setFormData((prev) => ({
        ...prev,
        user_id: initialData.user_id as string,
      }));
    }
  }, [initialData?.user_id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.user_id || formData.user_id.trim() === "") {
      clearError();
      return;
    }

    if (!formData.content.trim()) {
      clearError();
      return;
    }

    if (formData.image && formData.image.size > VALIDATION.MAX_IMAGE_SIZE) {
      clearError();
      return;
    }

    await submitForm(async () => {
      await createPost(formData);
      setFormData({
        user_id: initialData?.user_id || "",
        content: "",
        image: null,
      });
      setResetImage(true);
      if (onSuccess) {
        onSuccess();
      }
      setTimeout(() => setResetImage(false), 100);
    });
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, content: e.target.value }));
    if (error) clearError();
  };

  const handleImageChange = (file: File | null) => {
    setFormData((prev) => ({ ...prev, image: file }));
  };

  return (
    <Paper elevation={1} sx={{ p: 3, borderRadius: 2 }}>
      <form onSubmit={handleSubmit}>
        <Box mb={2}>
          <TextField
            id="content"
            name="content"
            label="What's on your mind?"
            value={formData.content}
            onChange={handleContentChange}
            placeholder="Share your thoughts..."
            fullWidth
            multiline
            rows={4}
            inputProps={{
              maxLength: VALIDATION.MAX_POST_LENGTH,
            }}
            error={isOverLimit}
            helperText={characterInfo}
          />
        </Box>

        <Box mb={2}>
          <ImageUpload onImageChange={handleImageChange} reset={resetImage} />
        </Box>

        <ErrorMessage error={error} title="Post Creation Error" />

        <Box display="flex" justifyContent="flex-end" gap={2}>
          {onCancel && (
            <Button
              onClick={onCancel}
              disabled={isSubmitting}
              variant="outlined"
            >
              Cancel
            </Button>
          )}
          <Button
            type="submit"
            disabled={isSubmitting || !formData.content.trim() || isOverLimit}
            variant="contained"
            color="primary"
            startIcon={isSubmitting ? <CircularProgress size={20} /> : null}
          >
            {isSubmitting ? "Creating..." : "Create Post"}
          </Button>
        </Box>
      </form>
    </Paper>
  );
}
