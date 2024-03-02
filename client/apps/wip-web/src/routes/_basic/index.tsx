import { Container } from "@mantine/core";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { KanbanBoard } from "~/components/kanban/index.js";
import { myTasks } from "~/data/my-task.js";
import { oidcStorageService } from "~/services/oidc-storage.service.js";
import { projectService } from "~/services/project.service.js";

export const Route = createFileRoute("/_basic/")({
  component: TaskPage,
  loader: async () => {
    const userId = oidcStorageService.getProfile().sub;
    const projects = await projectService.getMemberProjects(userId);

    if (projects.length === 0) {
      throw redirect({
        from: "/_basic/",
        to: "/new-project",
      });
    }

    return {
      projects,
    };
  },
});

function TaskPage() {
  const data = myTasks;

  return (
    <Container fluid className="h-full max-w-screen-lg">
      <KanbanBoard tasks={data} excludes={["Backlog"]} focus="In Progress" />
    </Container>
  );
}
