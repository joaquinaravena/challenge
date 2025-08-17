import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      py={3}
      textAlign="center"
      bgcolor="background.paper"
      sx={{
        mt: "auto",
        borderTop: 1,
        borderColor: "divider",
      }}
    >
      <Typography variant="body2" color="text.secondary">
        © 2025 Sterling Keep
      </Typography>
    </Box>
  );
}
