import { Container } from "@mantine/core";
import { createFileRoute } from "@tanstack/react-router";
import { KanbanBoard } from "~/components/kanban/KanbanBoard.js";
import { myTasks } from "~/data/my-task.js";

export const Route = createFileRoute("/_layout/new-project")({
  component: TaskPage,
});

function TaskPage() {
  const data = myTasks;

  return (
    <Container fluid className="h-full max-w-screen-lg">
      <KanbanBoard tasks={data} excludes={["Backlog"]} focus="In Progress" />
    </Container>
  );
}
