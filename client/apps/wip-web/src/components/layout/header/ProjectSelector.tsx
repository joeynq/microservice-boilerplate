import { ActionIcon, Group, Menu, Title } from "@mantine/core";
import { IconChevronRight, IconPlus } from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";
import clsx from "clsx";
import { MemberProject } from "~/stores/project.store.js";

export interface ProjectSelectorProps {
  projects: MemberProject[];
  currentProject?: MemberProject;
}

export function ProjectSelector({
  currentProject,
  projects,
}: ProjectSelectorProps) {
  return (
    <Group className="shrink-0">
      <Title order={1} size="h5">
        {currentProject?.name}
      </Title>
      <Menu withArrow position="bottom-end">
        <Menu.Target>
          <ActionIcon variant="light">
            <IconChevronRight className="w-4 h-4" />
          </ActionIcon>
        </Menu.Target>

        <Menu.Dropdown>
          {projects.map((project) => (
            <Menu.Item
              key={project.id}
              component={Link}
              to={`/projects/${project.id}`}
              className={clsx({
                "font-bold": currentProject?.id === project.id,
              })}
            >
              {project.name}
            </Menu.Item>
          ))}
          <Menu.Item
            rightSection={<IconPlus className="w-4 h-4" />}
            component={Link}
            to="/new-project"
          >
            Add project
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>
    </Group>
  );
}
