import { AppBar, Toolbar, Typography } from "@mui/material";

export default function Header() {
  return (
    <AppBar position="static" color="default" elevation={1}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6">Sterling Keep Challenge</Typography>
        <Typography variant="body2" color="text.secondary">
          Share & discover content
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
