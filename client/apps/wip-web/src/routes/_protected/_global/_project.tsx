import { Outlet, createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "~/components/layout/index.js";

export const Route = createFileRoute("/_protected/_global/_project")({
  component: ProjectLayout,
});

function ProjectLayout() {
  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  );
}
