import {
  ActionIcon,
  Box,
  Divider,
  Flex,
  Group,
  ScrollArea,
} from "@mantine/core";
import Logo from "~/assets/Logo-sm.svg?react";
import { projectStore } from "~/stores/project.store.js";
import { userStore } from "~/stores/user.store.js";
import { ProfileNav } from "./header/ProfileNav.js";
import { ProjectNav } from "./header/ProjectNav.js";
import { ProjectSelector } from "./header/ProjectSelector.js";
import { IconBell } from "@tabler/icons-react";

export interface HeaderProps {}

export const Header = () => {
  const projects = projectStore.useProjects();
  const currentProject = projectStore.useCurrentProject?.();
  const user = userStore.useUser();
  return (
    <Box component="header" className="bg-white">
      <Flex className="p-4" gap={16}>
        <Group>
          <Logo className="h-8" />
        </Group>
        <Divider orientation="vertical" />
        <ProjectSelector projects={projects} currentProject={currentProject} />
        <Divider orientation="vertical" />
        <ScrollArea className="grow" scrollbarSize={2} scrollbars="x">
          {currentProject && <ProjectNav currentProject={currentProject} />}
        </ScrollArea>
        <Divider orientation="vertical" />
        <Group className="shrink-0">
          <ActionIcon variant="light">
            <IconBell className="w-4 h-4" />
          </ActionIcon>
          {user && <ProfileNav user={user} />}
        </Group>
      </Flex>
    </Box>
  );
};
