import { Outlet, createFileRoute } from "@tanstack/react-router";
import { ProtectedRoute } from "@ui/auth";
import { memberService } from "~/services/member.service.js";
import { oidcStorageService } from "~/services/oidc-storage.service.js";

export const Route = createFileRoute("/_basic")({
  component: BasicLayout,
  loader: async () => {
    const userId = oidcStorageService.getUser()?.profile.sub;
    return {
      user: userId ? await memberService.getMember(userId) : undefined,
    };
  },
});

function BasicLayout() {
  // const { user } = Route.useLoaderData();
  return (
    <ProtectedRoute
      successRedirect={
        window.location.pathname === "/auth/callback"
          ? "/"
          : window.location.pathname
      }
    >
      <Outlet />
    </ProtectedRoute>
  );
}
