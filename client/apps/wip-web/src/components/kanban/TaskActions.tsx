import { ActionIcon, Button, Flex, Menu } from "@mantine/core";
import { IconCheck, IconDotsVertical } from "@tabler/icons-react";
import { ListName, TaskStatus, listNameByStatus } from "./interfaces";

export interface TaskActionsProps {
  status: TaskStatus;
}

export function TaskActions(props: TaskActionsProps) {
  const list = listNameByStatus[props.status];
  return (
    <Flex gap={4} justify="end">
      {list === ListName.Doing && (
        <>
          <Button size="xs" leftSection={<IconCheck className="w-4 h-4" />}>
            Request Review
          </Button>
          <Menu position="bottom-end">
            <Menu.Target>
              <ActionIcon size={30} variant="light">
                <IconDotsVertical className="w-4 h-4" />
              </ActionIcon>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item>Hold</Menu.Item>
              <Menu.Item>Move to backlog</Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </>
      )}

      {(props.status === TaskStatus.ToDo ||
        props.status === TaskStatus.ReOpen) && (
        <Button size="xs" variant="light">
          Pick
        </Button>
      )}

      {props.status === TaskStatus.OnHold && (
        <>
          <Button size="xs" variant="light">
            Continue
          </Button>
          <Menu position="bottom-end">
            <Menu.Target>
              <ActionIcon size={30} variant="subtle">
                <IconDotsVertical className="w-4 h-4" />
              </ActionIcon>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item>Release</Menu.Item>
              <Menu.Item>Move to backlog</Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </>
      )}
    </Flex>
  );
}
