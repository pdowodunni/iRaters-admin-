import {
  Arrow2,
  Briefcase,
  Chart,
  CPU,
  Crown,
  Dashboard,
  MessageQuestion,
  PieChat,
  Reciept,
} from "../assets/icons";
import { routes } from "../configs/route";
import type { MenuItemsTypes } from "../types/side-bar";

export const MenuItems: MenuItemsTypes[] = [
  {
    name: "Dashboard",
    href: routes.dashboard,
    badge: "string",
    icon: Dashboard,
  },
  {
    name: "Leadershipboard",
    href: routes.leadershipboard,
    badge: "string",
    icon: Crown,
  },
  {
    name: "Order",
    href: routes.orders.dashboard,
    badge: "string",
    icon: Reciept,
  },
  {
    name: "Management",
    href: routes.management.user,
    badge: "string",
    icon: Briefcase,
  },
  {
    name: "Transactions",
    href: routes.transactions,
    badge: "string",
    icon: Arrow2,
  },
  {
    name: "System",
    href: routes.system.dailyRate,
    badge: "string",
    icon: CPU,
  },
  {
    name: "Reports",
    href: routes.reports,
    badge: "string",
    icon: Chart,
  },
  {
    name: "Activity Trackers",
    href: routes.activityTracker,
    badge: "string",
    icon: PieChat,
  },
  {
    name: "Support Tickets",
    href: routes.supportTickets,
    badge: "string",
    icon: MessageQuestion,
  },
];
