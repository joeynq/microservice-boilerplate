import { Container } from "@mantine/core";
import { createFileRoute } from "@tanstack/react-router";
import { KanbanBoard } from "~/components/kanban/index.js";
import { myTasks } from "~/data/my-task.js";
import { memberService } from "~/services/member.service.js";

export const Route = createFileRoute("/_layout/")({
  component: TaskPage,
  loader: async ({ context }) => {
    // memberService.setToken(context.auth?.accessToken || "");
    return {
      member: await memberService.getMember("1"),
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
