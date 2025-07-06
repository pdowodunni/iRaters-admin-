export const routes = {
  leadershipboard: "/leadershipboard",
  orders: {
    dashbaord: "/orders",
    pending: "/orders/pending",
    confirmed: "/orders/confirmed",
    failed: "/orders/failed",
    review: (orderId: string) => `/orders/review/${orderId}`,
  },
  management: {
    user: "/management/user",
  },
  transactions: "/transactions",
  system: "/system",
  reports: "/reports",
  activityTracker: "/activity-tracker",
  supportTickets: "/support-tickets",
};
