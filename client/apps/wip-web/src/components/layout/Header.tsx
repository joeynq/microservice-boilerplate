import {
  ActionIcon,
  Avatar,
  Box,
  Divider,
  Flex,
  Group,
  Menu,
  ScrollArea,
  Title,
  UnstyledButton,
} from "@mantine/core";
import { getInitials } from "@shared/utils";
import {
  IconBell,
  IconChevronRight,
  IconLayoutKanban,
  IconPlus,
  IconTarget,
} from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";
import Logo from "~/assets/Logo-sm.svg?react";
import { projectStore } from "~/stores/project.store.js";
import { userStore } from "~/stores/user.store.js";
import { NavItem } from "../navigation/NavItem.js";

export interface HeaderProps {}

export const Header = () => {
  const projects = projectStore.useProjects();
  const user = userStore.useUser();
  return (
    <Box component="header" className="bg-white">
      <Flex className="p-4" gap={16}>
        <Group>
          <Logo className="h-8" />
        </Group>
        <Divider orientation="vertical" />
        <Group className="shrink-0">
          <Title order={1} size="h5">
            Project Name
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
                >
                  {project.name}
                </Menu.Item>
              ))}
              <Menu.Item
                leftSection={<IconPlus className="w-4 h-4" />}
                component={Link}
                to="/new-project"
              >
                Add project
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Group>
        <Divider orientation="vertical" />
        <ScrollArea className="grow" scrollbarSize={2} scrollbars="x">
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
            />
            <NavItem
              to="/"
              icon={<IconSettings className="w-5 h-5" />}
              label="Settings"
              description="Project settings"
            /> */}
          </Flex>
        </ScrollArea>
        <Divider orientation="vertical" />
        {user && (
          <Group className="shrink-0">
            <ActionIcon variant="light">
              <IconBell className="w-4 h-4" />
            </ActionIcon>
            <Menu withArrow position="bottom-end">
              <Menu.Target>
                <UnstyledButton>
                  <Avatar>{getInitials(user.firstName, user.lastName)}</Avatar>
                </UnstyledButton>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Item component={Link} to="/profile">
                  Profile
                </Menu.Item>
                <Menu.Item component={Link} to="/security">
                  Security
                </Menu.Item>
                <Menu.Item>Logout</Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </Group>
        )}
      </Flex>
    </Box>
  );
};
