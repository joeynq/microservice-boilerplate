import { RouterProvider, createRouter } from "@tanstack/react-router";
import { AppProvider } from "@ui/mantine";
import { createRoot } from "react-dom/client";
import oidc from "~/config/oidc.config";
import { routeTree } from "./routeTree.gen";
import "./assets/index.css";

// Set up a Router instance
const router = createRouter({
  routeTree,
  defaultPreload: "intent",
});

// Register things for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export function App() {
  return (
    <AppProvider auth={oidc}>
      <RouterProvider router={router} />
    </AppProvider>
  );
}

const rootElement = document.getElementById("root")!;

if (!rootElement.innerHTML) {
  const root = createRoot(rootElement);
  root.render(<App />);
}
