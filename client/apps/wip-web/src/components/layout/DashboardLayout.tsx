import { Stack } from "@mantine/core";
import { PropsWithChildren } from "react";
import { Header } from "./Header.js";
import { Main } from "./Main.js";

export const DashboardLayout = ({ children }: PropsWithChildren) => {
  return (
    <Stack className="h-screen pb-4 overflow-hidden bg-slate-50">
      <Header />
      <Main>{children}</Main>
    </Stack>
  );
};
