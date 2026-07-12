import { createTheme } from "@mui/material/styles";

export const BRAND_GRADIENT = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
export const BRAND_GRADIENT_SOFT =
  "linear-gradient(135deg, rgba(102,126,234,0.08) 0%, rgba(118,75,162,0.08) 100%)";
export const BRAND_SHADOW = "0 8px 20px rgba(102, 126, 234, 0.35)";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#667eea",
      light: "#8b9aff",
      dark: "#4c63d2",
    },
    secondary: {
      main: "#764ba2",
      light: "#9d6ec5",
      dark: "#5a3780",
    },
    success: {
      main: "#10b981",
      light: "#34d399",
      dark: "#059669",
    },
    warning: {
      main: "#f59e0b",
      light: "#fbbf24",
      dark: "#d97706",
    },
    error: {
      main: "#ef4444",
      light: "#f87171",
      dark: "#dc2626",
    },
    info: {
      main: "#3b82f6",
      light: "#60a5fa",
      dark: "#2563eb",
    },
    background: {
      default: "#f6f7fb",
      paper: "#ffffff",
    },
    divider: "rgba(15, 23, 42, 0.08)",
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 700,
      letterSpacing: "-0.5px",
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    "none",
    "0px 2px 4px rgba(15,23,42,0.05)",
    "0px 4px 8px rgba(15,23,42,0.08)",
    "0px 8px 16px rgba(15,23,42,0.1)",
    "0px 12px 24px rgba(15,23,42,0.12)",
    "0px 16px 32px rgba(15,23,42,0.15)",
    "0px 20px 40px rgba(15,23,42,0.18)",
    "0px 24px 48px rgba(15,23,42,0.2)",
    "0px 2px 4px rgba(15,23,42,0.05)",
    "0px 4px 8px rgba(15,23,42,0.08)",
    "0px 8px 16px rgba(15,23,42,0.1)",
    "0px 12px 24px rgba(15,23,42,0.12)",
    "0px 16px 32px rgba(15,23,42,0.15)",
    "0px 20px 40px rgba(15,23,42,0.18)",
    "0px 24px 48px rgba(15,23,42,0.2)",
    "0px 28px 56px rgba(15,23,42,0.22)",
    "0px 32px 64px rgba(15,23,42,0.24)",
    "0px 36px 72px rgba(15,23,42,0.26)",
    "0px 40px 80px rgba(15,23,42,0.28)",
    "0px 44px 88px rgba(15,23,42,0.3)",
    "0px 48px 96px rgba(15,23,42,0.32)",
    "0px 52px 104px rgba(15,23,42,0.34)",
    "0px 56px 112px rgba(15,23,42,0.36)",
    "0px 60px 120px rgba(15,23,42,0.38)",
    "0px 64px 128px rgba(15,23,42,0.4)",
  ],
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: "#f6f7fb" },
        "*:focus-visible": {
          outline: "2px solid #667eea",
          outlineOffset: "2px",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderRadius: 10,
          padding: "10px 22px",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
        },
        containedPrimary: {
          backgroundImage: BRAND_GRADIENT,
          boxShadow: "0 4px 14px rgba(102, 126, 234, 0.35)",
          "&:hover": {
            backgroundImage: BRAND_GRADIENT,
            boxShadow: "0 10px 24px rgba(102, 126, 234, 0.45)",
            transform: "translateY(-2px)",
          },
          "&:active": {
            transform: "translateY(0)",
          },
          "&.Mui-disabled": {
            backgroundImage: "none",
          },
        },
        outlined: {
          borderWidth: 1.5,
          "&:hover": {
            borderWidth: 1.5,
          },
        },
        sizeLarge: {
          padding: "12px 28px",
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          transition: "transform 0.2s ease, background-color 0.2s ease",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: {
          borderRadius: 16,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 20,
          overflow: "hidden",
          boxShadow: "0 24px 64px rgba(15, 23, 42, 0.25)",
        },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          padding: "20px 28px",
          fontSize: "1.15rem",
        },
      },
    },
    MuiDialogContent: {
      styleOverrides: {
        root: {
          padding: "24px 28px",
        },
      },
    },
    MuiDialogActions: {
      styleOverrides: {
        root: {
          padding: "16px 28px",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 600,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontWeight: 700,
          color: "#475569",
          fontSize: "0.8rem",
          textTransform: "uppercase",
          letterSpacing: "0.4px",
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          transition: "background-color 0.15s ease",
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          borderRadius: 8,
          fontSize: "0.75rem",
          fontWeight: 500,
          backgroundColor: "#1e293b",
        },
        arrow: {
          color: "#1e293b",
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          transition: "box-shadow 0.2s ease",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          border: "none",
          boxShadow: "2px 0 24px rgba(15, 23, 42, 0.05)",
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: 12,
          boxShadow: "0 12px 32px rgba(15, 23, 42, 0.18)",
        },
      },
    },
  },
});

export default theme;
