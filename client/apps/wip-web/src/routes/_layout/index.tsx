import { Container } from "@mantine/core";
import { createFileRoute } from "@tanstack/react-router";
import { KanbanBoard } from "~/components/kanban/index.js";
import { myTasks } from "~/data/my-task.js";
import { memberService } from "~/services/member.service.js";
import { oidcStorageService } from "~/services/oidc-storage.service.js";

export const Route = createFileRoute("/_layout/")({
  component: TaskPage,
  loader: async () => {
    const userId = oidcStorageService.getUser()?.profile.sub
    return {
      member: userId ? await memberService.getMember(userId) : undefined,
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
