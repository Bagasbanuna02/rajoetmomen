import { createTheme } from "@mantine/core";

export const mantineTheme = createTheme({
  colors: {
    // Definisikan warna-warna khusus dari desain
    "primary": ["#C6A75E", "#C6A75E", "#C6A75E", "#C6A75E", "#C6A75E", "#C6A75E", "#C6A75E", "#C6A75E", "#C6A75E", "#C6A75E"],
    "soft-gold": ["#C6A75E", "#C6A75E", "#C6A75E", "#C6A75E", "#C6A75E", "#C6A75E", "#C6A75E", "#C6A75E", "#C6A75E", "#C6A75E"],
    "dark-brown": ["#3E2F2F", "#3E2F2F", "#3E2F2F", "#3E2F2F", "#3E2F2F", "#3E2F2F", "#3E2F2F", "#3E2F2F", "#3E2F2F", "#3E2F2F"],
    "cream-soft": ["#F6F1E9", "#F6F1E9", "#F6F1E9", "#F6F1E9", "#F6F1E9", "#F6F1E9", "#F6F1E9", "#F6F1E9", "#F6F1E9", "#F6F1E9"],
    "background-light": ["#F6F1E9", "#F6F1E9", "#F6F1E9", "#F6F1E9", "#F6F1E9", "#F6F1E9", "#F6F1E9", "#F6F1E9", "#F6F1E9", "#F6F1E9"],
    "background-dark": ["#1e1b14", "#1e1b14", "#1e1b14", "#1e1b14", "#1e1b14", "#1e1b14", "#1e1b14", "#1e1b14", "#1e1b14", "#1e1b14"],
    "neutral-dark": ["#3E2F2F", "#3E2F2F", "#3E2F2F", "#3E2F2F", "#3E2F2F", "#3E2F2F", "#3E2F2F", "#3E2F2F", "#3E2F2F", "#3E2F2F"],
  },
  primaryColor: "soft-gold",
  fontFamily: "Plus Jakarta Sans, sans-serif",
  headings: {
    fontFamily: "Plus Jakarta Sans, sans-serif",
    sizes: {
      h1: { fontSize: "3rem", fontWeight: "700" },
      h2: { fontSize: "2.5rem", fontWeight: "700" },
      h3: { fontSize: "2rem", fontWeight: "600" },
      h4: { fontSize: "1.5rem", fontWeight: "600" },
      h5: { fontSize: "1.25rem", fontWeight: "500" },
      h6: { fontSize: "1rem", fontWeight: "500" },
    }
  },
  defaultRadius: "0.25rem",
  radius: {
    xs: "0.125rem",
    sm: "0.25rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "0.75rem",
    "full": "9999px"
  }
});