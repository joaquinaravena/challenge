"use client";

import { PostWithUser } from "@/types/posts";
import {
  Box,
  Typography,
  Button,
  IconButton,
  CircularProgress,
  Card,
  CardContent,
  CardMedia,
  Chip,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { formatLocalTime } from "@/helpers/FormatLocalTime";
import Link from "next/link";

interface PostListProps {
  posts: PostWithUser[];
  isLoading?: boolean;
  hasMore?: boolean;
  onLoadMore?: () => void;
  onEdit?: (post: PostWithUser) => void;
  onDelete?: (postId: string) => void;
  currentUserId?: string;
  className?: string;
}

export default function PostList({
  posts,
  isLoading = false,
  onDelete,
  currentUserId,
  className = "",
  hasMore,
  onLoadMore,
}: PostListProps) {
  if (isLoading) {
    return (
      <Box textAlign="center" py={6}>
        <CircularProgress size={40} />
      </Box>
    );
  }
  if (posts.length === 0 && !isLoading) {
    return (
      <Box textAlign="center" py={6}>
        <Typography variant="h6" gutterBottom>
          No posts yet
        </Typography>
        <Typography variant="body2" color="textSecondary" gutterBottom>
          Be the first to share something!
        </Typography>
      </Box>
    );
  }
  return (
    <Box
      className={className}
      sx={{ display: "flex", flexDirection: "column", gap: 2 }}
    >
      {posts.map((post) => (
        <Link
          key={post.id}
          href={`/posts/${post.id}`}
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <Card
            variant="outlined"
            sx={{
              minHeight: post.image_url ? 400 : 0,
              maxHeight: post.image_url ? 600 : 600,
              cursor: "pointer",
              transition: "all 0.2s ease-in-out",
              "&:hover": {
                boxShadow: 2,
                transform: "translateY(-2px)",
              },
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
                {currentUserId === post.user_id && (
                  <Box sx={{ display: "flex", gap: 1 }}>
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onDelete?.(post.id);
                      }}
                    >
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
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (post.image_url) {
                        window.open(post.image_url, "_blank");
                      }
                    }}
                  />
                </Box>
              )}
            </CardContent>
          </Card>
        </Link>
      ))}
      {hasMore && (
        <Box textAlign="center" py={2}>
          <Button variant="outlined" onClick={onLoadMore} disabled={isLoading}>
            {isLoading ? <CircularProgress size={20} /> : "Load More Posts"}
          </Button>
        </Box>
      )}
    </Box>
  );
}
