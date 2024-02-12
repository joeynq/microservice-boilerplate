import { Flex, ScrollArea, Stack, Text, Title } from "@mantine/core";
import { ITask } from "./interfaces";
import { KanbanCard } from "./KanbanCard";
import clsx from "clsx";

export interface KanbanListProps {
  list: string;
  tasks: ITask[];
  focus?: boolean;
}

export const KanbanList = ({ list, tasks, focus }: KanbanListProps) => {
  const totalPoints = tasks.reduce((acc, task) => acc + (task.points || 0), 0);
  return (
    <div className="h-full overflow-hidden">
      <Flex
        direction="column"
        className={clsx("bg-slate-100 rounded-lg scale-120 h-full pb-4", {
          "!bg-sky-100": focus,
        })}
      >
        <Flex align="center" justify="space-between" gap={16} className="p-4">
          <Title order={3} size="h6 ">
            {list}
          </Title>
          <Text size="sm">{totalPoints}</Text>
        </Flex>
        <ScrollArea className="grow">
          <Stack className="px-4">
            {tasks.map((task) => {
              return (
                <KanbanCard key={task._id} task={task} highlight={focus} />
              );
            })}
          </Stack>
        </ScrollArea>
      </Flex>
    </div>
  );
};
