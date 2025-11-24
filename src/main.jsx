import React from "react";
import { createRoot } from "react-dom/client";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import App from "./App";
import "./index.css";

// ⭐ Modern Material UI Premium Theme
const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1769aa", // Premium professional blue
    },
    secondary: {
      main: "#0f1724", // Dark navy
    },
    background: {
      default: "#f7f9fc",
      paper: "#ffffff",
    },
  },

  typography: {
    fontFamily: `"Inter", "Roboto", "Helvetica", "Arial", sans-serif`,
    h3: {
      fontWeight: 800,
      letterSpacing: "-0.02em",
    },
    h4: {
      fontWeight: 700,
      letterSpacing: "-0.01em",
    },
    button: {
      fontWeight: 600,
      textTransform: "none",
    },
  },

  shape: {
    borderRadius: 10,
  },

  shadows: [
    "none",
    "0 2px 6px rgba(0,0,0,0.05)",
    "0 4px 12px rgba(0,0,0,0.08)",
    ...Array(23).fill("0px 0px rgba(0,0,0,0.0)"),
  ],
});

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
