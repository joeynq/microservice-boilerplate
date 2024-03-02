import { getFullName } from "@shared/utils";
import { Outlet, createFileRoute } from "@tanstack/react-router";
import { ProtectedRoute } from "@ui/auth";
import { DashboardLayout } from "~/components/layout/index.js";
import { memberService } from "~/services/member.service.js";
import { oidcStorageService } from "~/services/oidc-storage.service.js";

export const Route = createFileRoute("/_project")({
  component: ProjectLayout,
  loader: async () => {
    const userId = oidcStorageService.getUser()?.profile.sub;
    return {
      user: userId ? await memberService.getMember(userId) : undefined,
    };
  },
});

function ProjectLayout() {
  const { user } = Route.useLoaderData();
  return (
    <ProtectedRoute
      successRedirect={
        window.location.pathname === "/auth/callback"
          ? "/"
          : window.location.pathname
      }
    >
      <DashboardLayout
        profile={
          user
            ? {
                id: user.id,
                name: getFullName(user.firstName, user.lastName),
                email: user.email,
              }
            : undefined
        }
      >
        <Outlet />
      </DashboardLayout>
    </ProtectedRoute>
  );
}
