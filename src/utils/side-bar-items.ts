import { Crown, Dashboard } from "../assets/icons";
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
    name: "Leaderboard",
    href: "/",
    badge: "string",
    icon: Crown,
  },
  {
    name: "Order",
    href: "/",
    badge: "string",
    icon: Crown,
  },
];
