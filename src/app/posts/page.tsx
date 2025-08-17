"use client";

import { useEffect, useState } from "react";
import PostForm from "../components/posts/PostForm";
import PostList from "../components/posts/PostList";
import { PostWithUser } from "@/types/posts";
import { Box, Button, Divider, Stack, Typography } from "@mui/material";
import { deletePost } from "../actions/posts";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "react-toastify";
import { supabase } from "@/supabase/client/supabase";

export default function PostsPage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<PostWithUser[]>([]);
  const [isCreating, setIsCreating] = useState(false);

  // Helper function to get posts
  const getPosts = async (): Promise<PostWithUser[]> => {
    const { data, error } = await supabase
      .from("posts")
      .select("*, profiles(id, full_name, avatar_url)")
      .order("created_at", { ascending: false });

    if (error) throw error;

    return data.map((post) => ({
      ...post,
      user: {
        id: post.user_id,
        full_name: post.profiles?.full_name,
        avatar_url: post.profiles?.avatar_url,
        email: post.profiles?.email,
      },
    }));
  };

  const fetchPosts = async () => {
    const posts = await getPosts();
    setPosts(posts);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDeletePost = async (postId: string) => {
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
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Share your thoughts and ideas with the community
      </Typography>

      {!isCreating && (
        <Stack direction="row" spacing={2} mb={3}>
          <Button variant="contained" onClick={() => setIsCreating(true)}>
            New Post
          </Button>
        </Stack>
      )}

      {isCreating && (
        <Box mb={3} mt={3}>
          <PostForm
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
