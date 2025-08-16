"use client";

import { PostWithUser } from "@/types/posts";
import {
  Box,
  Typography,
  Button,
  IconButton,
  List,
  CircularProgress,
  ListItem,
  ListItemText,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditIcon from "@mui/icons-material/Edit";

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
  onEdit,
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

  if (posts.length === 0) {
    return (
      <Box textAlign="center" py={6}>
        <Typography variant="h6" gutterBottom>
          No posts yet
        </Typography>
        <Typography variant="body2" color="textSecondary" gutterBottom>
          Be the first to share something!
        </Typography>
        <Button
          variant="contained"
          color="primary"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Create First Post
        </Button>
      </Box>
    );
  }

  return (
    <List className={className}>
      {posts.map((post) => (
        <ListItem key={post.id} divider>
          <ListItemText
            primary={post.user.user_metadata?.full_name}
            secondary={post.content}
          />
          {currentUserId === post.user_id && (
            <Box sx={{ display: "flex", gap: 1 }}>
              <IconButton edge="end" onClick={() => onEdit?.(post)}>
                <EditIcon />
              </IconButton>
              <IconButton edge="end" onClick={() => onDelete?.(post.id)}>
                <DeleteOutlineIcon />
              </IconButton>
            </Box>
          )}
        </ListItem>
      ))}

      {hasMore && (
        <Box textAlign="center" py={2}>
          <Button variant="outlined" onClick={onLoadMore} disabled={isLoading}>
            {isLoading ? <CircularProgress size={20} /> : "Load More Posts"}
          </Button>
        </Box>
      )}
    </List>
  );
}
