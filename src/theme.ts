import { createTheme } from "@mui/material/styles";

// The codebase references `<color>.lighter` (e.g. "success.lighter") as soft
// tint backgrounds throughout — augment MUI's palette types so those tokens
// actually exist instead of silently resolving to no background.
declare module "@mui/material/styles" {
  interface PaletteColor {
    lighter?: string;
  }
  interface SimplePaletteColorOptions {
    lighter?: string;
  }
}

// "Trust & Authority" palette generated via the ui-ux-pro-max design-system
// engine for a fleet/logistics operations console (enterprise B2B category).
// Deliberately avoids the purple/pink "AI SaaS" gradient cliché in favor of an
// authoritative navy + steel-blue system with a teal highlight for variety.
export const BRAND_GRADIENT = "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)";
export const BRAND_GRADIENT_SOFT =
  "linear-gradient(135deg, rgba(15,23,42,0.06) 0%, rgba(3,105,161,0.06) 100%)";
export const BRAND_SHADOW = "0 8px 20px rgba(15, 23, 42, 0.35)";
export const ACCENT_COLOR = "#0D9488";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#0F172A",
      light: "#1E293B",
      dark: "#020617",
      lighter: "#E2E8F0",
    },
    secondary: {
      main: "#0369A1",
      light: "#0284C7",
      dark: "#075985",
      lighter: "#E0F2FE",
    },
    success: {
      main: "#15803D",
      light: "#3FA35E",
      dark: "#0F5C2C",
      lighter: "#DCFCE7",
    },
    warning: {
      main: "#B45309",
      light: "#D97706",
      dark: "#7C2D12",
      lighter: "#FEF3C7",
    },
    error: {
      main: "#DC2626",
      light: "#EF4444",
      dark: "#991B1B",
      lighter: "#FEE2E2",
    },
    info: {
      main: "#0369A1",
      light: "#0284C7",
      dark: "#075985",
      lighter: "#E0F2FE",
    },
    background: {
      default: "#F8FAFC",
      paper: "#ffffff",
    },
    divider: "#E2E8F0",
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", "Inter", "Roboto", "Helvetica", "Arial", sans-serif',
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
        body: { backgroundColor: "#F8FAFC" },
        "*:focus-visible": {
          outline: "2px solid #0F172A",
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
          boxShadow: "0 4px 14px rgba(15, 23, 42, 0.3)",
          "&:hover": {
            backgroundImage: BRAND_GRADIENT,
            boxShadow: "0 10px 24px rgba(15, 23, 42, 0.4)",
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
