import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  InputAdornment,
  IconButton,
  Stack,
} from "@mui/material";
import {
  LocalShipping,
  Email,
  Lock,
  Visibility,
  VisibilityOff,
  Badge,
  DirectionsCar,
  Insights,
  Build,
} from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  loginUser,
  registerUser,
  clearError,
} from "../../store/slices/authSlice";
import { UserRole } from "../../types";
import { BRAND_GRADIENT } from "../../theme";

const features = [
  {
    icon: DirectionsCar,
    title: "Live fleet visibility",
    description: "Track every vehicle's status, odometer and availability.",
  },
  {
    icon: Insights,
    title: "Actionable analytics",
    description: "Revenue, expenses and utilization at a glance.",
  },
  {
    icon: Build,
    title: "Proactive maintenance",
    description: "Never miss a service window with smart alerts.",
  },
];

const Login: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useAppSelector(
    (state) => state.auth,
  );

  const [mode, setMode] = useState<"login" | "register">("login");
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [registerForm, setRegisterForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    role: "dispatcher" as UserRole,
  });
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Redirect to dashboard when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  const handleModeChange = (newMode: "login" | "register") => {
    setMode(newMode);
    dispatch(clearError());
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loginForm.email && loginForm.password) {
      dispatch(
        loginUser({
          email: loginForm.email,
          password: loginForm.password,
        }),
      );
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (registerForm.password !== registerForm.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (registerForm.email && registerForm.password && registerForm.role) {
      dispatch(
        registerUser({
          email: registerForm.email,
          password: registerForm.password,
          role: registerForm.role,
        }),
      );
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        bgcolor: "#ffffff",
      }}
    >
      {/* Left brand panel */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          justifyContent: "space-between",
          width: "45%",
          maxWidth: 560,
          p: 6,
          position: "relative",
          overflow: "hidden",
          background: BRAND_GRADIENT,
          color: "white",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: "-15%",
            right: "-20%",
            width: 420,
            height: 420,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.08)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "-20%",
            left: "-15%",
            width: 340,
            height: 340,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
          }}
        />

        <Box sx={{ position: "relative", zIndex: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: 2.5,
                bgcolor: "rgba(255,255,255,0.18)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backdropFilter: "blur(8px)",
              }}
            >
              <LocalShipping sx={{ fontSize: 24 }} />
            </Box>
            <Typography variant="h5" fontWeight={700} letterSpacing="-0.5px">
              TransitOps
            </Typography>
          </Box>
        </Box>

        <Box sx={{ position: "relative", zIndex: 1 }}>
          <Typography variant="h3" fontWeight={700} sx={{ mb: 2, letterSpacing: "-1px" }}>
            Run your fleet with confidence.
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.85, mb: 5, maxWidth: 420 }}>
            One dashboard for vehicles, drivers, trips, maintenance and
            spend — built for logistics teams that move fast.
          </Typography>

          <Stack spacing={2.5}>
            {features.map((feature) => (
              <Box
                key={feature.title}
                sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2,
                    bgcolor: "rgba(255,255,255,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <feature.icon sx={{ fontSize: 20 }} />
                </Box>
                <Box>
                  <Typography variant="subtitle2" fontWeight={700}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.8 }}>
                    {feature.description}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Stack>
        </Box>

        <Typography
          variant="caption"
          sx={{ position: "relative", zIndex: 1, opacity: 0.65 }}
        >
          Fleet & Logistics Management System
        </Typography>
      </Box>

      {/* Right form panel */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 3,
          bgcolor: "#F8FAFC",
        }}
      >
        <Box
          className="page-fade-in"
          sx={{ width: "100%", maxWidth: 420 }}
        >
          <Box sx={{ display: { xs: "flex", md: "none" }, alignItems: "center", gap: 1.5, mb: 4 }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2.5,
                background: BRAND_GRADIENT,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <LocalShipping sx={{ color: "white", fontSize: 22 }} />
            </Box>
            <Typography variant="h6" fontWeight={700}>
              TransitOps
            </Typography>
          </Box>

          <Typography variant="h4" fontWeight={700} sx={{ mb: 0.75, letterSpacing: "-0.5px" }}>
            {mode === "login" ? "Welcome back" : "Create your account"}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
            {mode === "login"
              ? "Sign in to access your fleet dashboard."
              : "Get started managing your fleet in minutes."}
          </Typography>

          {/* Segmented toggle */}
          <Box
            sx={{
              display: "flex",
              bgcolor: "rgba(102, 126, 234, 0.08)",
              borderRadius: 3,
              p: 0.5,
              mb: 3,
            }}
          >
            {(["login", "register"] as const).map((option) => (
              <Box
                key={option}
                onClick={() => handleModeChange(option)}
                sx={{
                  flex: 1,
                  textAlign: "center",
                  py: 1,
                  borderRadius: 2.5,
                  cursor: "pointer",
                  fontWeight: 600,
                  fontSize: "0.875rem",
                  transition: "all 0.2s ease",
                  background: mode === option ? BRAND_GRADIENT : "transparent",
                  color: mode === option ? "white" : "text.secondary",
                  boxShadow:
                    mode === option
                      ? "0 4px 12px rgba(102, 126, 234, 0.35)"
                      : "none",
                }}
              >
                {option === "login" ? "Login" : "Register"}
              </Box>
            ))}
          </Box>

          {error && (
            <Alert
              severity="error"
              sx={{ mb: 2 }}
              onClose={() => dispatch(clearError())}
            >
              {error}
            </Alert>
          )}

          {mode === "login" ? (
            <form onSubmit={handleLogin}>
              <Stack spacing={2.5}>
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  value={loginForm.email}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, email: e.target.value })
                  }
                  required
                  disabled={loading}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email fontSize="small" color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
                <TextField
                  fullWidth
                  label="Password"
                  type={showLoginPassword ? "text" : "password"}
                  value={loginForm.password}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, password: e.target.value })
                  }
                  required
                  disabled={loading}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock fontSize="small" color="action" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          size="small"
                          onClick={() => setShowLoginPassword((v) => !v)}
                          edge="end"
                        >
                          {showLoginPassword ? (
                            <VisibilityOff fontSize="small" />
                          ) : (
                            <Visibility fontSize="small" />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
                <Button
                  fullWidth
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={loading}
                >
                  {loading ? <CircularProgress size={24} sx={{ color: "white" }} /> : "Login"}
                </Button>
              </Stack>
            </form>
          ) : (
            <form onSubmit={handleRegister}>
              <Stack spacing={2.5}>
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  value={registerForm.email}
                  onChange={(e) =>
                    setRegisterForm({ ...registerForm, email: e.target.value })
                  }
                  required
                  disabled={loading}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email fontSize="small" color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
                <TextField
                  fullWidth
                  label="Password"
                  type={showRegisterPassword ? "text" : "password"}
                  value={registerForm.password}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      password: e.target.value,
                    })
                  }
                  required
                  disabled={loading}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock fontSize="small" color="action" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          size="small"
                          onClick={() => setShowRegisterPassword((v) => !v)}
                          edge="end"
                        >
                          {showRegisterPassword ? (
                            <VisibilityOff fontSize="small" />
                          ) : (
                            <Visibility fontSize="small" />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
                <TextField
                  fullWidth
                  label="Confirm Password"
                  type={showConfirmPassword ? "text" : "password"}
                  value={registerForm.confirmPassword}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      confirmPassword: e.target.value,
                    })
                  }
                  required
                  disabled={loading}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock fontSize="small" color="action" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          size="small"
                          onClick={() => setShowConfirmPassword((v) => !v)}
                          edge="end"
                        >
                          {showConfirmPassword ? (
                            <VisibilityOff fontSize="small" />
                          ) : (
                            <Visibility fontSize="small" />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
                <FormControl fullWidth required>
                  <InputLabel>Role</InputLabel>
                  <Select
                    value={registerForm.role}
                    label="Role"
                    onChange={(e) =>
                      setRegisterForm({
                        ...registerForm,
                        role: e.target.value as UserRole,
                      })
                    }
                    disabled={loading}
                    startAdornment={
                      <InputAdornment position="start">
                        <Badge fontSize="small" color="action" sx={{ ml: 0.5 }} />
                      </InputAdornment>
                    }
                  >
                    <MenuItem value="dispatcher">Dispatcher</MenuItem>
                    <MenuItem value="manager">Manager</MenuItem>
                  </Select>
                </FormControl>
                <Button
                  fullWidth
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={loading}
                >
                  {loading ? <CircularProgress size={24} sx={{ color: "white" }} /> : "Register"}
                </Button>
              </Stack>
            </form>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default Login;
