import { ColorSchemeScript } from "@mantine/core";
import {
  Links,
  LiveReload,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "@remix-run/react";
import "~/assets/index.css";
import { AppProvider } from "./components/provider";

export default function App() {
  return (
    <html lang="en">
      <head>
        <Meta />
        <Links />
        <ColorSchemeScript />
      </head>
      <body>
        <AppProvider>
          <Outlet />
          <ScrollRestoration />
          <Scripts />
          <LiveReload />
        </AppProvider>
      </body>
    </html>
  );
}
