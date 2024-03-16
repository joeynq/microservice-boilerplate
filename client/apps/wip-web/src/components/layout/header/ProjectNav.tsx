import { Flex } from "@mantine/core";
import {
  IconLayoutKanban,
  IconSettings,
  IconTarget,
} from "@tabler/icons-react";
import { NavItem } from "~/components/navigation/NavItem.js";
import { MemberProject } from "~/stores/project.store.js";

export interface ProjectNavProps {
  currentProject: MemberProject;
}

export function ProjectNav({ currentProject }: ProjectNavProps) {
  return (
    <Flex gap={16}>
      <NavItem
        to="/"
        icon={<IconTarget className="w-5 h-5" />}
        label="Your tasks"
        description="1.5 hours left"
      />
      <NavItem
        to="/sprint"
        icon={<IconLayoutKanban className="w-5 h-5" />}
        label="Sprint view"
        description="50% complete"
      />
      {/* <NavItem
              to="/"
              icon={<IconLayoutList className="w-5 h-5" />}
              label="Backlog"
              description="1024 points"
            />
            <NavItem
              to="/"
              icon={<IconUsers className="w-5 h-5" />}
              label="Members"
              description="10 members"
            /> */}
      <NavItem
        to={`/projects/${currentProject.id}/settings`}
        icon={<IconSettings className="w-5 h-5" />}
        label="Settings"
        description="Project settings"
      />
    </Flex>
  );
}
