"use client";

import { PostWithUser } from "@/types/posts";
import { Box, Typography, Button, CircularProgress } from "@mui/material";
import PostCard from "./PostCard";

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
        <PostCard
          key={post.id}
          post={post}
          currentUserId={currentUserId}
          onDelete={onDelete}
          showLink={true}
        />
      ))}
      {/* TODO: Implement load more posts with pagination */}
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
