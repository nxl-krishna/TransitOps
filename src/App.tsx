import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { Provider } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { store } from "./store/store";
import { auth } from "./services/firebase";
import { checkAuthState } from "./store/slices/authSlice";
import theme from "./theme";
import Login from "./components/auth/Login";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import MainLayout from "./components/layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import VehicleRegistry from "./pages/VehicleRegistry";
import DriverProfiles from "./pages/DriverProfiles";
import TripDispatcher from "./pages/TripDispatcher";
import MaintenanceLogs from "./pages/MaintenanceLogs";
import FuelExpenses from "./pages/FuelExpenses";
import Analytics from "./pages/Analytics";

// Auth Listener Component
const AuthListener: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      store.dispatch(checkAuthState(firebaseUser));
    });

    return () => unsubscribe();
  }, []);

  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <AuthListener>
            <Routes>
              <Route path="/login" element={<Login />} />

              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <MainLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="/dashboard" replace />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="vehicles" element={<VehicleRegistry />} />
                <Route path="drivers" element={<DriverProfiles />} />
                <Route path="trips" element={<TripDispatcher />} />
                <Route path="maintenance" element={<MaintenanceLogs />} />
                <Route path="expenses" element={<FuelExpenses />} />
                <Route
                  path="analytics"
                  element={
                    <ProtectedRoute allowedRoles={["manager"]}>
                      <Analytics />
                    </ProtectedRoute>
                  }
                />
              </Route>

              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </AuthListener>
        </Router>
      </ThemeProvider>
    </Provider>
  );
};

export default App;
