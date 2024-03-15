import { Outlet, createFileRoute } from "@tanstack/react-router";
import { ProtectedRoute } from "@ui/auth";

export const Route = createFileRoute("/_protected")({
  component: () => (
    <ProtectedRoute>
      <Outlet />
    </ProtectedRoute>
  ),
});
