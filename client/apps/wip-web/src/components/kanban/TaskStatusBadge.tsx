import { Badge } from "@mantine/core";
import { TaskStatus } from "./interfaces";

export interface TaskStatusBadgeProps {
  status: TaskStatus;
}

const statusColors: Record<TaskStatus, string> = {
  [TaskStatus.Backlog]: "gray",
  [TaskStatus.ToDo]: "yellow",
  [TaskStatus.OnHold]: "gray",
  [TaskStatus.ReOpen]: "gray",
  [TaskStatus.InProgress]: "blue",
  [TaskStatus.InReview]: "yellow",
  [TaskStatus.Done]: "green",
};

export function TaskStatusBadge(props: TaskStatusBadgeProps) {
  return (
    <Badge
      size="sm"
      color={statusColors[props.status]}
      className="w-8 h-1 px-0 overflow-hidden rounded"
    />
  );
}
