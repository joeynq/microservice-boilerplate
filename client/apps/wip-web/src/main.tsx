import { RouterProvider, createRouter } from "@tanstack/react-router";
import { AppProvider } from "@ui/mantine";
import { createRoot } from "react-dom/client";
import oidc from "~/config/oidc.config.js";
import "./assets/index.css";
import { routeTree } from "./routeTree.gen.js";

// Set up a Router instance
const router = createRouter({
  routeTree,
  defaultPreload: "intent",
  context: {
    auth: undefined!,
  },
});

// Register things for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export function App() {
  return (
    <AppProvider auth={oidc} theme={{ theme: { fontFamily: "InterVariable" } }}>
      <RouterProvider router={router} />
    </AppProvider>
  );
}

const rootElement = document.getElementById("root")!;

if (!rootElement.innerHTML) {
  const root = createRoot(rootElement);
  root.render(<App />);
}
