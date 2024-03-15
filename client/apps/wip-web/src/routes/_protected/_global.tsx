import { Outlet, createFileRoute } from "@tanstack/react-router";
import { useLayoutEffect } from "react";
import { memberService } from "~/services/member.service.js";
import { oidcStorageService } from "~/services/oidc-storage.service.js";
import { projectService } from "~/services/project.service.js";
import { projectStore } from "~/stores/project.store.js";
import { userStore } from "~/stores/user.store.js";

export const Route = createFileRoute("/_protected/_global")({
  component: GlobalLayout,
  loader: async () => {
    const userId = oidcStorageService.getUser()?.profile.sub;
    const member = userId ? await memberService.getMember(userId) : undefined;

    if (!member) {
      throw new Error("Member not found");
    }

    const projects = await projectService.getMemberProjects(member.id);

    return {
      user: member,
      projects,
    };
  },
});

function GlobalLayout() {
  const { user, projects } = Route.useLoaderData();
  const saveUser = userStore.useSaveUser();
  const saveProjects = projectStore.useSaveProjects();

  useLayoutEffect(() => {
    saveUser(user);
    saveProjects(projects);
  }, [user, projects, saveUser, saveProjects]);

  return <Outlet />;
}
