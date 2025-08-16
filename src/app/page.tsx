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
import AuthBox from "./components/home/AuthBox";

export default function Home() {
  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Container>
        <AuthBox />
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
    </Box>
  );
}
