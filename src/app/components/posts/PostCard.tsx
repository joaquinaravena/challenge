"use client";

import { PostWithUser } from "@/types/posts";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Chip,
  IconButton,
  Divider,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { formatLocalTime } from "@/helpers/FormatLocalTime";
import Link from "next/link";
import CommentsList from "../comments/CommentsList";
import { supabase } from "@/supabase/client/supabase";

// Helper function to get a single post
const getPost = async (postId: string): Promise<PostWithUser | null> => {
  const { data, error } = await supabase
    .from("posts")
    .select("*, profiles(id, full_name, avatar_url)")
    .eq("id", postId)
    .single();

  if (error) throw error;

  return {
    ...data,
    user: {
      id: data.profiles?.id,
      full_name: data.profiles?.full_name,
      avatar_url: data.profiles?.avatar_url,
    },
  };
};

interface PostCardProps {
  post: PostWithUser;
  currentUserId?: string;
  onDelete?: (postId: string) => void;
  showLink?: boolean;
}

export default function PostCard({
  post,
  currentUserId,
  onDelete,
  showLink = true,
}: PostCardProps) {
  const cardContent = (
    <Card
      variant="outlined"
      sx={{
        minHeight: post.image_url ? 400 : 0,
        maxHeight: 600,
        cursor: showLink ? "pointer" : "default",
        transition: "all 0.2s ease-in-out",
        ...(showLink && {
          "&:hover": {
            boxShadow: 2,
            transform: "translateY(-2px)",
          },
        }),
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
          {currentUserId === post.user_id && onDelete && (
            <Box sx={{ display: "flex", gap: 1 }}>
              <IconButton
                size="small"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onDelete(post.id);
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

        {/* Show comments preview when in link mode */}
        {showLink && (
          <>
            <Divider sx={{ my: 2 }} />
            <Box>
              <CommentsList
                postId={post.id}
                preview={true}
                maxPreviewComments={2}
              />
            </Box>
          </>
        )}
      </CardContent>
    </Card>
  );

  if (showLink) {
    return (
      <Link
        href={`/posts/${post.id}`}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        {cardContent}
      </Link>
    );
  }

  return cardContent;
}
