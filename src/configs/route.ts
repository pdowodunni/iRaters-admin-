import { Dashboard } from "../assets/icons";

export const routes = {
  leadershipboard: "/leadershipboard",
  orders: {
    dashboard: "/orders",
    pending: "/orders/pending",
    confirmed: "/orders/confirmed",
    failed: "/orders/failed",
    review: (orderId: string) => `/orders/review/${orderId}`,
  },
  management: {
    dashboard: "/management",
    user: "/management/user",
  },
  transactions: "/transactions",
  system: {
    // dashboard: "/system",
    dailyRate: "/system/daily-rate",
    assetManagement: "/system/asset-management",
    companyWallet: "/system/company-wallet",
    bankAccount: "/system/bank-account",
    roleManagement: "/system/role-management",
  },
  reports: "/reports",
  activityTracker: "/activity-tracker",
  supportTickets: "/support-tickets",
};
