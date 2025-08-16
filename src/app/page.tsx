"use client";

import {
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
import Footer from "./components/home/Footer";
import Header from "./components/home/Header";

export default function Home() {
  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header />
      {/* Main */}
      <Container sx={{ flex: 1, py: 6 }}>
        <Box textAlign="center" mb={6}>
          <Typography variant="h4" gutterBottom>
            Welcome!
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Sign in to start creating posts, or explore what others have shared.
          </Typography>
        </Box>

        {/* Auth */}
        <Box maxWidth={400} mx="auto" mb={8}>
          <Card>
            <CardContent>
              <AuthButtons />
            </CardContent>
          </Card>
        </Box>

        {/* Features */}
        <Grid
          container
          spacing={3}
          mb={6}
          sx={{ justifyContent: "center", alignItems: "center" }}
        >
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
      <Footer />
    </Box>
  );
}
