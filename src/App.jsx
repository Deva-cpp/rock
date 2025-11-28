import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { SensorDataProvider } from "./contexts/SensorDataContext";
import { DEMDataProvider } from "./contexts/DEMDataContext";
import Header from "./components/Header";
import LoginForm from "./components/LoginForm";
import SystemAdminDashboard from "./pages/SystemAdminDashboard";
import MineControlDashboard from "./pages/MineControlDashboard";
import CaveMinerDashboard from "./pages/CaveMinerDashboard";

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, currentUser } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(currentUser)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50">{children}</div>
    </>
  );
};

// Unauthorized Page
const UnauthorizedPage = () => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center">
    <div className="text-center">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
      <p className="text-gray-600 mb-4">
        You don't have permission to access this page.
      </p>
      <button
        onClick={() => window.history.back()}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        Go Back
      </button>
    </div>
  </div>
);

const DefaultRoleRedirect = () => {
  const { currentUser } = useAuth();
  if (currentUser === "system_admin")
    return <Navigate to="/login/admin" replace />;
  if (currentUser === "mine_control")
    return <Navigate to="/login/control" replace />;
  if (currentUser === "cave_miner")
    return <Navigate to="/login/miner" replace />;
  return <Navigate to="/login" replace />;
};

// Main App Routes
const AppRoutes = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      {/* Root */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Login (parent) */}
      <Route
        path="/login"
        element={isAuthenticated ? <DefaultRoleRedirect /> : <LoginForm />}
      />

      {/* Children of /login (protected) */}
      <Route
        path="/login/admin"
        element={
          <ProtectedRoute allowedRoles={["system_admin"]}>
            <div className="max-w-7xl mx-auto p-4">
              <SystemAdminDashboard />
            </div>
          </ProtectedRoute>
        }
      />
      <Route
        path="/login/control"
        element={
          <ProtectedRoute allowedRoles={["mine_control"]}>
            <div className="max-w-7xl mx-auto p-4">
              <MineControlDashboard />
            </div>
          </ProtectedRoute>
        }
      />
      <Route
        path="/login/miner"
        element={
          <ProtectedRoute allowedRoles={["cave_miner"]}>
            <div className="max-w-7xl mx-auto p-4">
              <CaveMinerDashboard />
            </div>
          </ProtectedRoute>
        }
      />

      {/* Legacy redirects from /dashboard -> /login */}
      <Route path="/dashboard" element={<DefaultRoleRedirect />} />
      <Route
        path="/dashboard/admin"
        element={<Navigate to="/login/admin" replace />}
      />
      <Route
        path="/dashboard/control"
        element={<Navigate to="/login/control" replace />}
      />
      <Route
        path="/dashboard/miner"
        element={<Navigate to="/login/miner" replace />}
      />

      {/* Unauthorized */}
      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

// Main App Component
const App = () => {
  return (
    <Router>
      <AuthProvider>
        <SensorDataProvider>
          <DEMDataProvider>
            <AppRoutes />
          </DEMDataProvider>
        </SensorDataProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
