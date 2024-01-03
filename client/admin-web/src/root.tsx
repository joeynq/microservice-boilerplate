import { ColorSchemeScript } from "@mantine/core";
import {
  Links,
  LiveReload,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "@remix-run/react";
import { AppProvider } from "@ui/mantine";
import "~/assets/index.css";
import oidc from "~/config/oidc.config";

export default function App() {
  return (
    <html lang="en">
      <head>
        <Meta />
        <Links />
        <ColorSchemeScript />
      </head>
      <body>
        <AppProvider auth={oidc}>
          <Outlet />
          <ScrollRestoration />
          <Scripts />
          <LiveReload />
        </AppProvider>
      </body>
    </html>
  );
}
