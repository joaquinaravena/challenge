"use client";

import { Box, Typography, Divider } from "@mui/material";
import CommentsList from "./CommentsList";

interface CommentsProps {
  postId: string;
  preview?: boolean;
  maxPreviewComments?: number;
  showTitle?: boolean;
}

export default function Comments({
  postId,
  preview = false,
  maxPreviewComments = 2,
  showTitle = true,
}: CommentsProps) {
  return (
    <Box>
      {showTitle && (
        <>
          <Typography variant="h6" gutterBottom>
            Comments
          </Typography>
          <Divider sx={{ mb: 2 }} />
        </>
      )}

      <CommentsList
        postId={postId}
        preview={preview}
        maxPreviewComments={maxPreviewComments}
      />
    </Box>
  );
}
