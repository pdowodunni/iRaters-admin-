import type { FC } from "react";
import type React from "react";

export interface MenuItemsTypes {
  name: string;
  href: string;
  badge?: string;
  icon: FC<{ color?: string }>;
  hasDropDown?: {
    name: string;
    href: string;
    badge?: string;
    icon: FC<{ color?: string }>;
  }[];
}
