import { Alert, AlertTitle, Box } from "@mui/material";

interface ErrorMessageProps {
  error: string | null;
  title?: string;
  severity?: "error" | "warning" | "info";
  onClose?: () => void;
}

export default function ErrorMessage({
  error,
  title = "Error",
  severity = "error",
  onClose,
}: ErrorMessageProps) {
  if (!error) return null;

  return (
    <Box mb={2}>
      <Alert severity={severity} onClose={onClose}>
        <AlertTitle>{title}</AlertTitle>
        {error}
      </Alert>
    </Box>
  );
}
