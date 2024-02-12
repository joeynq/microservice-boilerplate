import { NavLink } from "@mantine/core";
import {
  IconBuildingSkyscraper,
  IconDashboard,
  IconSettings,
  IconUsers,
} from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";
import { NavSections } from "@ui/mantine";

export const nav: NavSections = {
  default: {
    dashboard: (
      <NavLink
        component={Link}
        leftSection={<IconDashboard size={16} />}
        to="/"
        label="Dashboard"
      />
    ),
    customers: (
      <NavLink
        component={Link}
        leftSection={<IconBuildingSkyscraper size={16} />}
        to="/customers"
        label="Customers"
      />
    ),
    users: (
      <NavLink
        component={Link}
        leftSection={<IconUsers size={16} />}
        to="/users"
        label="Users"
      />
    ),
    settings: (
      <NavLink
        component={Link}
        leftSection={<IconSettings size={16} />}
        to="/settings"
        label="Settings"
      />
    ),
  },
};
