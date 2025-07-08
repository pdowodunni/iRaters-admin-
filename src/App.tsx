import { Routes, Route } from "react-router-dom";
import DashboardLayout from "./layouts/dashboard-layout";
import AuthLayout from "./layouts/auth-layout";
import ProtectedRoute from "./utils/protected-route";
import Leaderboard from "./pages/dashboard/leader-board";

// Pages
// import Login from "@/pages/auth/Login";
// import Register from "@/pages/auth/Register";
// import Overview from "@/pages/dashboard/Overview";
// import Settings from "@/pages/dashboard/Settings";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Auth Pages */}
      <Route element={<AuthLayout />}>
        {/* <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> */}
      </Route>

      {/* Protected Dashboard */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/leadershipboard" element={<Leaderboard />} />
        {/* <Route path="/dashboard/settings" element={<Settings />} /> */}
      </Route>

      {/* Fallback */}
      <Route path="*" element={<div>404 Not Found</div>} />
    </Routes>
  );
};

export default AppRoutes;
