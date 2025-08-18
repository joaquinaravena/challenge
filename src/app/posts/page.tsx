"use client";

import { useEffect, useState } from "react";
import PostForm from "../components/posts/PostForm";
import PostList from "../components/posts/PostList";
import { PostWithUser } from "@/types/posts";
import { Box, Button, Divider, Typography, Alert } from "@mui/material";
import { deletePost } from "../actions/posts";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function PostsPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [posts, setPosts] = useState<PostWithUser[]>([]);
  const [isCreating, setIsCreating] = useState(false);

  const fetchPosts = async () => {
    const response = await fetch("/api/posts");
    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }
    const data = await response.json();
    setPosts(data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDeletePost = async (postId: number) => {
    const { error } = await deletePost(postId);
    if (error) {
      toast.error(error);
    } else {
      toast.success("Post deleted successfully");
      setPosts((prev) => prev.filter((post) => post.id !== postId));
    }
  };

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", p: 3 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Posts
      </Typography>

      {!isCreating && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            mb: 3,
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "stretch", sm: "flex-end" },
          }}
        >
          <Box sx={{ flex: 1 }}>
            <Typography variant="body1" color="text.secondary" gutterBottom>
              Share your thoughts and ideas with the community
            </Typography>
            {!user && (
              <Alert severity="warning" sx={{ mt: 2 }}>
                To create posts and join the conversation, you need to sign in
                to your account.
                <Button
                  variant="contained"
                  size="small"
                  onClick={() => router.push("/")}
                  sx={{
                    ml: 2,
                    bgcolor: "error.main",
                    color: "white",
                    fontWeight: 600,
                    px: 2,
                    py: 0.5,
                    borderRadius: 2,
                    textTransform: "none",
                    boxShadow: "0 4px 15px rgba(255, 68, 68, 0.3)",
                    "&:hover": {
                      bgcolor: "error.dark",
                      boxShadow: "0 6px 20px rgba(255, 68, 68, 0.4)",
                      transform: "translateY(-2px)",
                    },
                    transition: "all 0.3s ease",
                  }}
                >
                  Sign In Now
                </Button>
              </Alert>
            )}
          </Box>
          {user && (
            <Button variant="contained" onClick={() => setIsCreating(true)}>
              New Post
            </Button>
          )}
        </Box>
      )}

      {isCreating && user && user.id && (
        <Box mb={3} mt={3}>
          <PostForm
            initialData={{ user_id: user.id }}
            onCancel={() => setIsCreating(false)}
            onSuccess={() => {
              setIsCreating(false);
              fetchPosts();
            }}
          />
        </Box>
      )}

      <Divider sx={{ my: 3 }} />

      <Typography variant="h6" gutterBottom>
        Recent Posts
      </Typography>
      <PostList
        posts={posts}
        onDelete={handleDeletePost}
        currentUserId={user?.id || ""}
      />
    </Box>
  );
}
