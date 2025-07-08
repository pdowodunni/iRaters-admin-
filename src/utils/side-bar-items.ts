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
    href: "/",
    badge: "string",
    icon: Dashboard,
  },
  {
    name: "leadershipboard",
    href: "/",
    badge: "string",
    icon: Crown,
  },
  {
    name: "Order",
    href: "/",
    badge: "string",
    icon: Reciept,
  },
  {
    name: "Management",
    href: "/",
    badge: "string",
    icon: Briefcase,
  },
  {
    name: "Transactions",
    href: "/",
    badge: "string",
    icon: Arrow2,
  },
  {
    name: "System",
    href: "/",
    badge: "string",
    icon: CPU,
  },
  {
    name: "Reports",
    href: "/",
    badge: "string",
    icon: Chart,
  },
  {
    name: "Activity Trackers",
    href: "/",
    badge: "string",
    icon: PieChat,
  },
  {
    name: "Support Tickets",
    href: "/",
    badge: "string",
    icon: MessageQuestion,
  },
];
