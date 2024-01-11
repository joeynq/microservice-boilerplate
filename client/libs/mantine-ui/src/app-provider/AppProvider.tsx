import { MantineProvider, MantineProviderProps } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { PropsWithChildren } from "react";
import { AuthProvider, AuthProviderProps } from "react-oidc-context";
import { ModalsProvider } from "@mantine/modals";

export interface AppProviderProps {
  auth: AuthProviderProps;
  theme?: MantineProviderProps;
}

export const AppProvider = ({
  children,
  auth,
  theme = {},
}: PropsWithChildren<AppProviderProps>) => {
  return (
    <AuthProvider {...auth}>
      <MantineProvider {...theme}>
        <Notifications />
        <ModalsProvider>{children}</ModalsProvider>
      </MantineProvider>
    </AuthProvider>
  );
};
