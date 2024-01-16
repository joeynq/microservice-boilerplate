import { AppLayout } from "@ui/mantine";
import { PropsWithChildren } from "react";
import { Header } from "./Header";
import { nav } from "./nav";

export const DashboardLayout = ({ children }: PropsWithChildren) => {
  return (
    <AppLayout navItems={nav} renderHeader={Header}>
      {children}
    </AppLayout>
  );
};
