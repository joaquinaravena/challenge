"use client";

import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import Link from "next/link";
import AuthButtons from "./components/AuthButtons";

export default function Home() {
  return (
    <div>
      <Box
        sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
      >
        {/* Header */}
        <AppBar position="static" color="default" elevation={1}>
          <Toolbar sx={{ justifyContent: "space-between" }}>
            <Typography variant="h6">Sterling Keep Challenge</Typography>
            <Typography variant="body2" color="text.secondary">
              Share & discover content
            </Typography>
          </Toolbar>
        </AppBar>

        {/* Main */}
        <Container sx={{ flex: 1, py: 6 }}>
          <Box textAlign="center" mb={6}>
            <Typography variant="h4" gutterBottom>
              Welcome!
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Sign in to start creating posts, or explore what others have
              shared.
            </Typography>
          </Box>

          {/* Auth */}
          <Box maxWidth={400} mx="auto" mb={8}>
            <Card>
              <CardContent>
                <Typography variant="h6" align="center" gutterBottom>
                  Get Started
                </Typography>
                <AuthButtons />
              </CardContent>
            </Card>
          </Box>

          {/* Features */}
          <Grid container spacing={3} mb={6}>
            <Grid>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Create Posts
                  </Typography>
                  <Typography color="text.secondary">
                    Share your thoughts and ideas with the community.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Explore Content
                  </Typography>
                  <Typography color="text.secondary">
                    Discover posts from other users and find inspiration.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* CTA */}
          <Box textAlign="center">
            <Link href="/posts" style={{ textDecoration: "none" }}>
              <Button variant="contained" size="large">
                View Posts
              </Button>
            </Link>
          </Box>
        </Container>

        {/* Footer */}
        <Box
          component="footer"
          py={3}
          textAlign="center"
          bgcolor="background.paper"
        >
          <Typography variant="body2" color="text.secondary">
            © 2024 Sterling Keep Challenge
          </Typography>
        </Box>
      </Box>
    </div>
  );
}
