import React, { useState } from "react";
import { Box, Toolbar } from "@mui/material";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";

const MainLayout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box sx={{ display: "flex", height: "100dvh", overflow: "hidden" }}>
      <Header onMenuClick={handleDrawerToggle} />
      <Sidebar mobileOpen={mobileOpen} onClose={handleDrawerToggle} />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3 },
          width: { sm: `calc(100% - 240px)` },
          height: "100dvh",
          backgroundColor: "background.default",
          overflowY: "auto",
          overflowX: "hidden",
        }}
      >
        <Toolbar />
        <Box key={location.pathname} className="page-fade-in">
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default MainLayout;
