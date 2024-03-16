import { GetMemberProjectsQuery } from "@sdk/wip";
import { createSelectorHooks } from "auto-zustand-selectors-hook";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

export type MemberProject = GetMemberProjectsQuery["projects"][number];

interface ProjectState {
  projects: MemberProject[];
  currentProject?: MemberProject;
  saveProjects: (projects: MemberProject[]) => void;
  addProject: (project: MemberProject) => void;
  setCurrentProject: (id: string) => void;
}

const store = create<ProjectState>()(
  devtools(
    (set) => ({
      projects: [],
      currentProject: undefined,
      saveProjects: (projects) => {
        set({ projects });
      },
      addProject: (project) => {
        set((state) => ({
          projects: [...state.projects, project],
        }));
      },
      setCurrentProject: (id) => {
        set((state) => ({
          currentProject: state.projects.find((project) => project.id === id),
        }));
      },
    }),
    {
      name: "ProjectStore",
    },
  ),
);

export const projectStore = createSelectorHooks(store);
