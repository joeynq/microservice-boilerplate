import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_project/projects/$projectId")({
  component: () => <div>Hello /_layout/projects/$projectId!</div>,
});
