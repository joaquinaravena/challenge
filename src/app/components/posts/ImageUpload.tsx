"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Box, IconButton, Paper, Typography, Alert } from "@mui/material";
import { PhotoCamera, Close } from "@mui/icons-material";
import { validateImage } from "@/utils";

interface ImageUploadProps {
  onImageChange: (file: File | null) => void;
  className?: string;
  reset?: boolean;
}

export default function ImageUpload({
  onImageChange,
  className = "",
  reset = false,
}: ImageUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (reset) {
      setPreview(null);
      setDragActive(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }, [reset]);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith("image/")) {
      const validation = validateImage(file);
      if (!validation.isValid) {
        setValidationError(validation.error || "Invalid image file");
        return;
      }

      setValidationError(null);
      onImageChange(file);
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const removeImage = () => {
    onImageChange(null);
    setPreview(null);
    setValidationError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <Box className={className}>
      <Typography variant="body2" fontWeight="medium" mb={1}>
        Add Image (Optional)
      </Typography>

      {validationError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {validationError}
        </Alert>
      )}

      {!preview ? (
        <Paper
          variant="outlined"
          sx={{
            p: 3,
            textAlign: "center",
            borderStyle: "dashed",
            cursor: "pointer",
            bgcolor: dragActive ? "action.hover" : "background.paper",
            "&:hover": { bgcolor: "action.hover" },
          }}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={openFileDialog}
        >
          <PhotoCamera sx={{ fontSize: 40, color: "text.secondary" }} />
          <Typography variant="body2" mt={1}>
            <span style={{ color: "#1976d2", fontWeight: 500 }}>
              Click to upload
            </span>{" "}
            or drag and drop
          </Typography>
          <Typography variant="caption" color="text.secondary">
            PNG, JPG, GIF, WebP up to 10MB
          </Typography>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileInput}
            style={{ display: "none" }}
          />
        </Paper>
      ) : (
        <Box position="relative" display="inline-block">
          <Image
            src={preview}
            alt="Preview"
            width={200}
            height={200}
            style={{
              borderRadius: 8,
              objectFit: "cover",
              maxHeight: 160,
              width: "auto",
            }}
          />
          <IconButton
            size="small"
            onClick={removeImage}
            sx={{
              position: "absolute",
              top: 4,
              right: 4,
              bgcolor: "error.main",
              color: "white",
              "&:hover": { bgcolor: "error.dark" },
            }}
          >
            <Close fontSize="small" />
          </IconButton>
        </Box>
      )}
    </Box>
  );
}
