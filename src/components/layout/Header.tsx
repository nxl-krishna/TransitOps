import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Avatar,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Chip,
} from "@mui/material";
import {
  Menu as MenuIcon,
  LocalShipping,
  Logout,
  KeyboardArrowDown,
  Person,
} from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { logoutUser } from "../../store/slices/authSlice";
import { BRAND_GRADIENT } from "../../theme";

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const menuOpen = Boolean(anchorEl);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleMenuClose();
    dispatch(logoutUser());
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        background: BRAND_GRADIENT,
        boxShadow: "0 4px 24px rgba(102, 126, 234, 0.35)",
      }}
    >
      <Toolbar sx={{ py: 0.5 }}>
        <IconButton
          color="inherit"
          edge="start"
          onClick={onMenuClick}
          sx={{ mr: { xs: 1, sm: 2 }, display: { sm: "none" } }}
        >
          <MenuIcon />
        </IconButton>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: { xs: 32, sm: 40 },
            height: { xs: 32, sm: 40 },
            borderRadius: 2.5,
            bgcolor: "rgba(255,255,255,0.18)",
            mr: { xs: 1, sm: 1.5 },
            flexShrink: 0,
            backdropFilter: "blur(8px)",
          }}
        >
          <LocalShipping sx={{ fontSize: { xs: 18, sm: 22 } }} />
        </Box>
        <Typography
          variant="h5"
          noWrap
          component="div"
          sx={{
            flexGrow: 0,
            mr: { xs: 1.5, sm: 4 },
            fontWeight: 700,
            letterSpacing: "-0.5px",
            fontSize: { xs: "1.1rem", sm: "1.5rem" },
            minWidth: 0,
          }}
        >
          TransitOps
        </Typography>

        <Box sx={{ flexGrow: 1, minWidth: 8 }} />

        <Box
          onClick={handleMenuOpen}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.25,
            bgcolor: "rgba(255,255,255,0.15)",
            borderRadius: 3,
            pl: 1,
            pr: 1.5,
            py: 0.5,
            cursor: "pointer",
            backdropFilter: "blur(10px)",
            transition: "background-color 0.2s ease",
            "&:hover": {
              bgcolor: "rgba(255,255,255,0.25)",
            },
          }}
        >
          <Avatar
            sx={{
              width: 34,
              height: 34,
              bgcolor: "white",
              color: "primary.main",
              fontWeight: 700,
              fontSize: "0.95rem",
            }}
          >
            {user?.email.charAt(0).toUpperCase()}
          </Avatar>
          <Box sx={{ display: { xs: "none", sm: "block" }, minWidth: 0, maxWidth: 220 }}>
            <Typography
              variant="body2"
              noWrap
              sx={{ fontWeight: 600, fontSize: "0.85rem", lineHeight: 1.3 }}
            >
              {user?.email}
            </Typography>
            <Typography
              variant="caption"
              sx={{
                textTransform: "capitalize",
                opacity: 0.85,
                fontSize: "0.7rem",
              }}
            >
              {user?.role}
            </Typography>
          </Box>
          <KeyboardArrowDown
            sx={{
              fontSize: 20,
              opacity: 0.85,
              transition: "transform 0.2s ease",
              transform: menuOpen ? "rotate(180deg)" : "rotate(0deg)",
            }}
          />
        </Box>

        <Menu
          anchorEl={anchorEl}
          open={menuOpen}
          onClose={handleMenuClose}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
          slotProps={{ paper: { sx: { mt: 1, minWidth: 240 } } }}
        >
          <Box sx={{ px: 2, py: 1.5 }}>
            <Typography variant="subtitle2" fontWeight={700} noWrap>
              {user?.email}
            </Typography>
            <Chip
              icon={<Person sx={{ fontSize: 14 }} />}
              label={user?.role}
              size="small"
              sx={{
                mt: 0.75,
                textTransform: "capitalize",
                bgcolor: "primary.lighter",
                color: "primary.main",
                fontWeight: 600,
              }}
            />
          </Box>
          <Divider />
          <MenuItem onClick={handleLogout} sx={{ py: 1.25, color: "error.main" }}>
            <ListItemIcon sx={{ color: "error.main" }}>
              <Logout fontSize="small" />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
