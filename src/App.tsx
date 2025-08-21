import { Routes, Route, Navigate } from "react-router-dom";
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
import ActivityLogPage from "./pages/dashboard/activity-tracker";
import UserManagementPage from "./pages/dashboard/user-management";
import TransactionsPage from "./pages/dashboard/transaction";
import ReportsPage from "./pages/dashboard/reports";
import DashboardPage from "./pages/dashboard/hero";
import LoginForm from "./pages/auth/login";
import ForgotPasswordForm from "./pages/auth/forgot-password";
import UserDetailsPage from "./pages/dashboard/user-details";
import PendingOrdersPage from "./pages/dashboard/order/pending-order";
import AllOrdersPage from "./pages/dashboard/order/all-order";
import OrderManagementPage from "./pages/dashboard/order";
import CancelledOrdersPage from "./pages/dashboard/order/cancelled-order";
import FailedOrdersPage from "./pages/dashboard/order/failed-order";
import OrderReviewPage from "./pages/dashboard/order-details";
import { ToastContainer } from "react-toastify";

const AppRoutes = () => {
  return (
    <>
    <Routes>
      {/* Auth Pages */}
      <Route element={<AuthLayout />}>
        <Route path={routes.login} element={<LoginForm />} />
        <Route
          path={routes.forgotPassword}
          element={<ForgotPasswordForm onSubmit={() => {}} />}
        />
      </Route>

      {/* Protected Dashboard Pages */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        {/* <Route index element={<Navigate to={routes.dashboard} replace />} /> */}
        <Route path={routes.dashboard} element={<DashboardPage />} />
        <Route path={routes.leadershipboard} element={<Leaderboard />} />
        <Route path={routes.activityTracker} element={<ActivityLogPage />} />
        <Route path={routes.management.user} element={<UserManagementPage />} />
        <Route
          path={`/management/user/:userId`}
          element={<UserDetailsPage />}
        />
        <Route path={routes.transactions} element={<TransactionsPage />} />
        <Route path={routes.reports} element={<ReportsPage />} />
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
        <Route element={<OrderManagementPage />}>
          <Route path={routes.orders.dashboard} element={<AllOrdersPage />} />
          <Route path={routes.orders.failed} element={<FailedOrdersPage />} />
          <Route path={routes.orders.pending} element={<PendingOrdersPage />} />
          <Route
            path={routes.orders.cancelled}
            element={<CancelledOrdersPage />}
          />
        </Route>

        <Route path={`/orders/review/:orderId`} element={<OrderReviewPage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<div>404 Not Found</div>} />
   
    </Routes>
       <ToastContainer />
       </>
  );
};

export default AppRoutes;
