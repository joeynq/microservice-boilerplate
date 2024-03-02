import { Stack } from "@mantine/core";
import { PropsWithChildren } from "react";
import { Header } from "./Header.js";
import { Main } from "./Main.js";

export interface UserProfile {
  id: string;
  name?: string;
  email?: string;
  avatar?: string;
}

export interface DashboardLayoutProps {
  profile?: UserProfile;
}

export const DashboardLayout = ({
  children,
  profile,
}: PropsWithChildren<DashboardLayoutProps>) => {
  return (
    <Stack className="h-screen pb-4 overflow-hidden bg-slate-50">
      <Header profile={profile} />
      <Main>{children}</Main>
    </Stack>
  );
};
