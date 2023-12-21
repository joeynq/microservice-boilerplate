import { MantineProvider } from "@mantine/core";
import { PropsWithChildren } from "react";
import { AuthProvider } from "react-oidc-context";
import configuration from "~/config/oidc.config";

export const AppProvider = ({ children }: PropsWithChildren) => {
  return (
    <AuthProvider {...configuration}>
      <MantineProvider>{children}</MantineProvider>
    </AuthProvider>
  );
};
