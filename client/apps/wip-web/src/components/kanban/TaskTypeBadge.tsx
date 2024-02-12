import { Badge } from "@mantine/core";
import { TaskType } from "./interfaces";

export interface TaskTypeBadgeProps {
  type: TaskType;
}

const taskColors: Record<TaskType, string> = {
  [TaskType.Feature]: "blue",
  [TaskType.Bug]: "red",
  [TaskType.Improvement]: "green",
  [TaskType.Refactor]: "indigo",
  [TaskType.Documentation]: "gray",
};

export function TaskTypeBadge(props: TaskTypeBadgeProps) {
  return (
    <Badge
      size="sm"
      color={taskColors[props.type]}
      className="w-8 h-1 px-0 overflow-hidden rounded"
    />
  );
}
