import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Divider,
  Box,
  Typography,
} from "@mui/material";
import {
  Dashboard,
  DirectionsCar,
  LocalShipping,
  Build,
  LocalGasStation,
  Person,
  Analytics,
} from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";
import { useAppSelector } from "../../store/hooks";
import { BRAND_GRADIENT } from "../../theme";

const drawerWidth = 240;

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

interface MenuItem {
  text: string;
  icon: React.ReactElement;
  path: string;
  roles?: string[];
}

const menuItems: MenuItem[] = [
  { text: "Dashboard", icon: <Dashboard />, path: "/dashboard" },
  { text: "Vehicles", icon: <DirectionsCar />, path: "/vehicles" },
  { text: "Drivers", icon: <Person />, path: "/drivers" },
  { text: "Trip Dispatcher", icon: <LocalShipping />, path: "/trips" },
  { text: "Maintenance", icon: <Build />, path: "/maintenance" },
  { text: "Fuel & Expenses", icon: <LocalGasStation />, path: "/expenses" },
  {
    text: "Analytics",
    icon: <Analytics />,
    path: "/analytics",
    roles: ["manager"],
  },
];

const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAppSelector((state) => state.auth);

  const handleNavigation = (path: string) => {
    navigate(path);
    onClose();
  };

  const drawer = (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <Toolbar
        sx={{
          display: { xs: "flex", sm: "none" },
          alignItems: "center",
          gap: 1.5,
        }}
      >
        <Box
          sx={{
            width: 34,
            height: 34,
            borderRadius: 2,
            background: BRAND_GRADIENT,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <LocalShipping sx={{ color: "white", fontSize: 18 }} />
        </Box>
        <Typography variant="subtitle1" fontWeight={700}>
          TransitOps
        </Typography>
      </Toolbar>
      <Toolbar sx={{ display: { xs: "none", sm: "flex" } }} />
      <Divider />

      <Box sx={{ px: 1.5, pt: 2.5, pb: 1 }}>
        <Typography
          variant="caption"
          sx={{
            color: "text.disabled",
            fontWeight: 700,
            letterSpacing: "1px",
          }}
        >
          MENU
        </Typography>
      </Box>

      <List sx={{ px: 1.5, py: 0.5, flexGrow: 1 }}>
        {menuItems.map((item) => {
          // Filter menu items based on user role
          if (item.roles && user && !item.roles.includes(user.role)) {
            return null;
          }

          const isActive = location.pathname === item.path;

          return (
            <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => handleNavigation(item.path)}
                selected={isActive}
                sx={{
                  borderRadius: 2,
                  py: 1.25,
                  px: 1.5,
                  transition: "all 0.2s ease",
                  "&.Mui-selected": {
                    background: BRAND_GRADIENT,
                    color: "white",
                    boxShadow: "0 8px 16px rgba(102, 126, 234, 0.3)",
                    "&:hover": {
                      background: BRAND_GRADIENT,
                    },
                    "& .MuiListItemIcon-root": {
                      color: "white",
                    },
                  },
                  "&:hover": {
                    bgcolor: isActive ? undefined : "action.hover",
                    transform: "translateX(3px)",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: isActive ? "white" : "primary.main",
                    minWidth: 38,
                    transition: "color 0.2s ease",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 32,
                      height: 32,
                      borderRadius: 1.5,
                      bgcolor: isActive
                        ? "rgba(255,255,255,0.18)"
                        : "primary.lighter",
                    }}
                  >
                    {item.icon}
                  </Box>
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{
                    fontWeight: isActive ? 600 : 500,
                    fontSize: "0.9rem",
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Box
        sx={{
          mx: 1.5,
          mb: "max(12px, env(safe-area-inset-bottom, 12px))",
          p: 2,
          borderRadius: 3,
          background: "linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 100%)",
          border: "1px solid",
          borderColor: "divider",
          minWidth: 0,
        }}
      >
        <Typography variant="caption" fontWeight={700} color="text.secondary">
          Signed in as
        </Typography>
        <Typography
          variant="body2"
          fontWeight={600}
          noWrap
          sx={{ mt: 0.25 }}
          title={user?.email}
        >
          {user?.email}
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Box
      component="nav"
      sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
    >
      {/* Mobile drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{
          keepMounted: true, // Better mobile performance
        }}
        sx={{
          display: { xs: "block", sm: "none" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth },
        }}
      >
        {drawer}
      </Drawer>

      {/* Desktop drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", sm: "block" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth },
        }}
        open
      >
        {drawer}
      </Drawer>
    </Box>
  );
};

export default Sidebar;
