"use client";

import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Box,
  Button,
  Alert,
  Snackbar,
} from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { supabase } from "@/supabase/client/supabase";

export default function Header() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const { user, signOut } = useAuth();
  const router = useRouter();

  const handleProfileClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogin = () => {
    handleClose();
    router.push("/");
  };

  const handleLogout = async () => {
    handleClose();
    await signOut();
  };

  const handleSeedDatabase = async () => {
    setLoading(true);
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session?.access_token) {
        setMessage({
          type: "error",
          text: "No hay sesión activa",
        });
        return;
      }

      const response = await fetch("/api/seed", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });

      const result = await response.json();

      if (response.ok) {
        setMessage({
          type: "success",
          text: `Base poblada: ${result.data.posts} posts, ${result.data.comments} comentarios`,
        });
        // Refresh the page after successful seed
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      } else {
        setMessage({
          type: "error",
          text: result.error || "Error al poblar la base",
        });
      }
    } catch {
      setMessage({
        type: "error",
        text: "Error de conexión",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClearDatabase = async () => {
    if (!confirm("¿Vaciar toda la base de datos?")) {
      return;
    }

    setLoading(true);
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session?.access_token) {
        setMessage({
          type: "error",
          text: "No hay sesión activa",
        });
        return;
      }

      const response = await fetch("/api/seed/clear", {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });

      const result = await response.json();

      if (response.ok) {
        setMessage({
          type: "success",
          text: "Base vaciada exitosamente",
        });
        // Refresh the page after successful clear
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      } else {
        setMessage({
          type: "error",
          text: result.error || "Error al vaciar la base",
        });
      }
    } catch {
      setMessage({
        type: "error",
        text: "Error de conexión",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCloseSnackbar = () => {
    setMessage(null);
  };

  return (
    <AppBar position="static" color="default" elevation={1}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6">Sterling Keep Challenge</Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {user && (
            <>
              <Button
                size="small"
                variant="outlined"
                onClick={handleSeedDatabase}
                disabled={loading}
                sx={{ minWidth: 100 }}
              >
                {loading ? "..." : "Seed DB"}
              </Button>

              <Button
                size="small"
                variant="outlined"
                color="error"
                onClick={handleClearDatabase}
                disabled={loading}
                sx={{ minWidth: 100 }}
              >
                {loading ? "..." : "Clear DB"}
              </Button>
            </>
          )}

          <Typography variant="body2" color="text.secondary">
            Share & discover content
          </Typography>

          <IconButton onClick={handleProfileClick} sx={{ color: "inherit" }}>
            {user?.user_metadata?.avatar_url ? (
              <Avatar
                src={user.user_metadata.avatar_url}
                sx={{ width: 32, height: 32 }}
              />
            ) : (
              <AccountCircleIcon sx={{ fontSize: 32 }} />
            )}
          </IconButton>
        </Box>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleClose}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "right",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
        >
          {user ? (
            <MenuItem onClick={handleLogout}>Logout</MenuItem>
          ) : (
            <MenuItem onClick={handleLogin}>Login</MenuItem>
          )}
        </Menu>
      </Toolbar>

      <Snackbar
        open={!!message}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={message?.type}
          sx={{ width: "100%" }}
        >
          {message?.text}
        </Alert>
      </Snackbar>
    </AppBar>
  );
}
