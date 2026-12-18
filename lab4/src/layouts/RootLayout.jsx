import { NavLink, Link as RouterLink } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, IconButton, Box, Container } from "@mui/material";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { useTheme } from "../theme/ThemeProvider";

export default function RootLayout({ children }) {
  const { mode, toggleTheme } = useTheme();

  return (
    <>
      <Box
        component="a"
        href="#main"
        sx={{
          position: "absolute",
          left: 8,
          top: -64,
          zIndex: 2000,
          p: 1,
          bgcolor: "background.paper",
          color: "text.primary",
          "&:focus": { top: 8 },
        }}
      >
        Skip to content
      </Box>

      <AppBar position="sticky" color="default" elevation={1}>
        <Toolbar sx={{ justifyContent: "space-between", flexWrap: "wrap", gap: 1 }}>
          <Typography
            variant="h6"
            component={RouterLink}
            to="/"
            sx={{ textDecoration: "none", color: "inherit" }}
          >
            Davyd Shmyhelskyi
          </Typography>

          <Box component="nav" aria-label="Main" sx={{ display: "flex", alignItems: "center" }}>
            <Button component={NavLink} to="/" end>Home</Button>
            <Button component={NavLink} to="/experience">Experience</Button>
            <Button component={NavLink} to="/toolsnap">ToolSnap</Button>
            <IconButton
              onClick={toggleTheme}
              aria-label={mode === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            >
              {mode === "dark" ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Box component="main" id="main" tabIndex={-1}>
        <Container maxWidth="lg">{children}</Container>
      </Box>
    </>
  );
}
