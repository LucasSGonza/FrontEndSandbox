import { Box } from "@mui/material";

export const AppLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        bgcolor: "#bcf1f8",
      }}
    >
      {children}
    </Box>
  );
};
