import { AppLayout } from "@ui/mantine";
import { PropsWithChildren } from "react";
import { Header } from "./Header";

export const DashboardLayout = ({ children }: PropsWithChildren) => {
  return (
    <AppLayout navItems={{ default: [] }} renderHeader={Header}>
      {children}
    </AppLayout>
  );
};
