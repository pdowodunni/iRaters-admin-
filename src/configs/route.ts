export const routes = {
  // AUTH
  login: "/auth/login",
  forgotPassword: "/auth/forgot-password",

  // DASHBOARD
  dashboard: "/dashboard",
  leadershipboard: "/leadershipboard",
  orders: {
    dashboard: "/orders/all",
    pending: "/orders/pending",
    cancelled: "/orders/cancelled",
    failed: "/orders/failed",
    review: (orderId: string) => `/orders/review/${orderId}`,
  },
  management: {
    user: "/management/user",
    userDetails: (userId: string) => `/management/user/${userId}`,
  },
  transactions: "/transactions",
  system: {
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
