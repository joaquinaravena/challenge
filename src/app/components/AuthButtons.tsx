"use client";

import { useAuth } from "@/contexts/AuthContext";
import {
  Button,
  CircularProgress,
  Box,
  Typography,
  Avatar,
  Stack,
  Alert,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";

export default function AuthButtons() {
  const { user, loading, error, signInWithGitHub, signOut } = useAuth();

  const handleGitHubLogin = async () => {
    const { error } = await signInWithGitHub();
    if (error) console.error("Login failed:", error.message);
  };

  const handleLogout = async () => {
    const { error } = await signOut();
    if (error) console.error("Logout failed:", error.message);
  };

  if (loading) {
    return (
      <Box display="flex" alignItems="center" gap={1}>
        <CircularProgress size={20} />
        <Typography variant="body2" color="textSecondary">
          Loading...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error">
        {error}{" "}
        <Button
          color="inherit"
          size="small"
          onClick={() => window.location.reload()}
        >
          Try again
        </Button>
      </Alert>
    );
  }

  if (user) {
    return (
      <Stack direction="row" alignItems="center" spacing={2}>
        <Stack direction="row" alignItems="center" spacing={1}>
          {user.user_metadata?.avatar_url && (
            <Avatar
              alt="Avatar"
              src={user.user_metadata.avatar_url}
              sx={{ width: 32, height: 32 }}
            />
          )}
          <Box>
            <Typography variant="body2" fontWeight="medium">
              {user.user_metadata?.full_name || user.email}
            </Typography>
            <Typography variant="caption" color="textSecondary">
              via {user.user_metadata?.provider || "GitHub"}
            </Typography>
          </Box>
        </Stack>
        <Button
          color="error"
          variant="contained"
          size="small"
          onClick={handleLogout}
        >
          Logout
        </Button>
      </Stack>
    );
  }

  return (
    <Button
      variant="contained"
      color="primary"
      startIcon={<GitHubIcon />}
      onClick={handleGitHubLogin}
    >
      Sign in with GitHub
    </Button>
  );
}
