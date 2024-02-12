import {
  ActionIcon,
  Anchor,
  Avatar,
  Badge,
  Card,
  Code,
  CopyButton,
  Flex,
  Group,
  Text,
  UnstyledButton,
} from "@mantine/core";
import {
  IconFocus2,
  IconGitBranch,
  IconMessagePlus,
} from "@tabler/icons-react";
import clsx from "clsx";
import { getInitialFromFullName } from "@shared/utils";
import { TaskActions } from "./TaskActions";
import { TaskNote } from "./TaskNote";
import { TaskStatusBadge } from "./TaskStatusBadge";
import { TaskTypeBadge } from "./TaskTypeBadge";
import { ITask, TaskStatus } from "./interfaces";

export interface KanbanCardProps {
  task: ITask;
  highlight?: boolean;
}

export const KanbanCard = ({ task, highlight }: KanbanCardProps) => {
  return (
    <Card key={task._id} shadow="sm" radius="md" className={clsx("space-y-4")}>
      <Card.Section inheritPadding className="relative pt-6">
        <div className="absolute flex gap-1 left-4 top-2">
          <TaskStatusBadge status={task.status} />
          <TaskTypeBadge type={task.type} />
        </div>

        {task.assignee && (
          <Avatar
            size="sm"
            src={task.assignee.picture}
            className="absolute top-2 right-4"
          >
            {getInitialFromFullName(task.assignee.name)}
          </Avatar>
        )}
        <Anchor href="#" className="block font-semibold" c="blue" size="sm">
          {task._id}
        </Anchor>
      </Card.Section>
      <Card.Section inheritPadding className="grow">
        <Text lineClamp={2}>{task.title}</Text>
      </Card.Section>
      {task.gitBranch && (
        <Card.Section inheritPadding className="text-xs">
          <Flex align="center" gap="xs">
            <ActionIcon variant="light" size="sm" className="shrink-0">
              <IconGitBranch className="w-4 h-4" />
            </ActionIcon>
            <CopyButton value={task.gitBranch}>
              {({ copy }) => (
                <UnstyledButton
                  title="Click to copy"
                  onClick={copy}
                  className="grow"
                >
                  <Code className="line-clamp-1">{task.gitBranch}</Code>
                </UnstyledButton>
              )}
            </CopyButton>
            {task.status === TaskStatus.InReview && (
              <Badge color="blue" size="sm" className="shrink-0">
                Open
              </Badge>
            )}
            {task.status === TaskStatus.Done && (
              <Badge color="indigo" size="sm" className="shrink-0">
                Merged
              </Badge>
            )}
          </Flex>
        </Card.Section>
      )}
      {highlight && task.lastNote && (
        <Card.Section inheritPadding className="space-y-4">
          <TaskNote message={task.lastNote.message} type={task.lastNote.type} />
        </Card.Section>
      )}
      <Card.Section inheritPadding>
        <Flex justify="space-between">
          <TaskActions status={task.status} />
          {highlight && (
            <Group>
              <ActionIcon variant="light">
                <IconMessagePlus className="w-5 h-5" />
              </ActionIcon>
              <ActionIcon color="orange">
                <IconFocus2 className="w-5 h-5" />
              </ActionIcon>
            </Group>
          )}
        </Flex>
      </Card.Section>
    </Card>
  );
};
