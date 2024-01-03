import { Outlet, useLocation } from "@remix-run/react";
import { ProtectedRoute } from "@ui/mantine";
import { DashboardLayout } from "./DashboardLayout";

export default function Layout() {
  const location = useLocation();
  return (
    <ProtectedRoute
      successRedirect={
        location.pathname === "/auth/callback" ? "/" : location.pathname
      }
    >
      <DashboardLayout>
        <Outlet />
      </DashboardLayout>
    </ProtectedRoute>
  );
}
