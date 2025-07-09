import { Routes, Route } from "react-router-dom";
import DashboardLayout from "./layouts/dashboard-layout";
import AuthLayout from "./layouts/auth-layout";
import ProtectedRoute from "./utils/protected-route";
import { routes } from "./configs/route";

// Dashboard Pages
import System from "./pages/dashboard/system";
import Leaderboard from "./pages/dashboard/leader-board";
import DailyRatePage from "./pages/dashboard/system/daily-rate";
import AssetManagement from "./pages/dashboard/system/assets-management";
import BankAccountPage from "./pages/dashboard/system/bank-account";
import RoleManagementPage from "./pages/dashboard/system/role-management";
import CompanyWalletPage from "./pages/dashboard/system/company-wallet";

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
        <Route path={routes.leadershipboard} element={<Leaderboard />} />
        <Route element={<System />}>
          <Route path={routes.system.dailyRate} element={<DailyRatePage />} />
          <Route
            path={routes.system.companyWallet}
            element={<CompanyWalletPage />}
          />
          <Route
            path={routes.system.roleManagement}
            element={<RoleManagementPage />}
          />
          <Route
            path={routes.system.bankAccount}
            element={<BankAccountPage />}
          />
          <Route
            path={routes.system.assetManagement}
            element={<AssetManagement />}
          />
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<div>404 Not Found</div>} />
    </Routes>
  );
};

export default AppRoutes;
