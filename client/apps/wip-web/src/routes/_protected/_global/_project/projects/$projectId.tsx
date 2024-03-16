import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { projectStore } from "~/stores/project.store.js";

export const Route = createFileRoute(
  "/_protected/_global/_project/projects/$projectId",
)({
  component: ProjectPage,
  loader: async ({ params }) => {
    return {
      projectId: params.projectId,
    };
  },
});

function ProjectPage() {
  const { projectId } = Route.useLoaderData();

  const setCurrentProject = projectStore.useSetCurrentProject();

  useEffect(() => {
    setCurrentProject(projectId);
  }, [projectId, setCurrentProject]);

  return <></>;
}
