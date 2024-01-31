import {
  IconBuildingSkyscraper,
  IconDashboard,
  IconSettings,
  IconUsers,
} from "@tabler/icons-react";
import { NavSections } from "@ui/mantine";

export const nav: NavSections = {
  default: [
    {
      leftSection: <IconDashboard className="w-4 h-4" />,
      label: "Dashboard",
      href: "/",
    },
    {
      leftSection: <IconBuildingSkyscraper className="w-4 h-4" />,
      label: "Customers",
      href: "/customers",
    },
    {
      leftSection: <IconUsers className="w-4 h-4" />,
      label: "Users",
      href: "/users",
    },
    {
      leftSection: <IconSettings className="w-4 h-4" />,
      label: "Settings",
      href: "/settings",
    },
  ],
};
