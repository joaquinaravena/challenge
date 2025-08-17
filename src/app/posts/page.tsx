"use client";

import { useEffect, useState } from "react";
import PostForm from "../components/posts/PostForm";
import PostList from "../components/posts/PostList";
import { PostWithUser } from "@/types/posts";
import { Box, Button, Divider, Stack, Typography } from "@mui/material";
import { deletePost, getPosts } from "../actions/posts";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "react-toastify";

export default function PostsPage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<PostWithUser[]>([]);
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      const posts = await getPosts();
      setPosts(posts);
    };
    fetchPosts();
  }, []);

  const handleEditPost = (post: PostWithUser) => {
    console.log("Edit post:", post);
  };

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
          <PostForm onCancel={() => setIsCreating(false)} />
        </Box>
      )}

      <Divider sx={{ my: 3 }} />

      <Typography variant="h6" gutterBottom>
        Recent Posts
      </Typography>
      <PostList
        posts={posts}
        onEdit={handleEditPost}
        onDelete={handleDeletePost}
        currentUserId={user?.id || ""}
      />
    </Box>
  );
}
