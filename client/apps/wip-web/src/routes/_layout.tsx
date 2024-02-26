import { Outlet, createFileRoute } from "@tanstack/react-router";
import { ProtectedRoute } from "@ui/auth";
import { DashboardLayout } from "~/components/layout/index.js";

export const Route = createFileRoute("/_layout")({
  component: Layout,
});

function Layout() {
  return (
    <ProtectedRoute
      successRedirect={
        window.location.pathname === "/auth/callback"
          ? "/"
          : window.location.pathname
      }
    >
      <DashboardLayout>
        <Outlet />
      </DashboardLayout>
    </ProtectedRoute>
  );
}
