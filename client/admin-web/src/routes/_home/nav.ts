import { NavLink } from "@remix-run/react";
import { NavItem, NavSections } from "@ui/mantine";

export const nav: NavSections = {
  default: [
    {
      label: "Customers",
      to: "/customers",
    } as NavItem<typeof NavLink>,
  ],
};
