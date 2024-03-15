import { GetMemberProjectsQuery } from "@sdk/wip";
import { createSelectorHooks } from "auto-zustand-selectors-hook";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface ProjectState {
  projects: GetMemberProjectsQuery["projects"];
  saveProjects: (projects: GetMemberProjectsQuery["projects"]) => void;
  addProject: (project: GetMemberProjectsQuery["projects"][0]) => void;
}

const store = create<ProjectState>()(
  devtools(
    (set) => ({
      projects: [],
      saveProjects: (projects) => {
        set({ projects });
      },
      addProject: (project) => {
        set((state) => ({
          projects: [...state.projects, project],
        }));
      },
    }),
    {
      name: "ProjectStore",
    },
  ),
);

export const projectStore = createSelectorHooks(store);
