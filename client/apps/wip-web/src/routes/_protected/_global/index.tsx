import {
  createFileRoute,
  useLayoutEffect,
  useNavigate,
} from "@tanstack/react-router";
import { projectStore } from "~/stores/project.store.js";

export const Route = createFileRoute("/_protected/_global/")({
  component: IndexPage,
});

function IndexPage() {
  const projects = projectStore.useProjects();
  const navigate = useNavigate();

  useLayoutEffect(() => {
    if (projects.length === 0) {
      navigate({
        from: "/_protected/_global/",
        to: "/new-project",
      });
    } else {
      navigate({
        from: "/_protected/_global/",
        to: `/projects/${projects[0].id}`,
      });
    }
  }, [projects, navigate]);

  return null;
}
