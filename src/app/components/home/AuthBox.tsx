import { Box, Card, CardContent, Typography, Button } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import AuthButtons from "../AuthButtons";

export default function AuthBox() {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="50vh"
      bgcolor="background.default"
    >
      <Card
        sx={{
          maxWidth: 400,
          borderRadius: 4,
          boxShadow: 6,
          textAlign: "center",
          p: 3,
          background: "linear-gradient(145deg, #1c1c1c, #2c2c2c)",
        }}
      >
        <CardContent>
          <Typography variant="h4" gutterBottom color="primary">
            Welcome!
          </Typography>
          <Typography variant="body1" color="text.secondary" mb={3}>
            Sign in to start creating posts, or explore what others have shared.
          </Typography>

          <AuthButtons />
        </CardContent>
      </Card>
    </Box>
  );
}
