import { useMemo } from "react";
import { splitTasksToList } from "./helpers";
import { ITask } from "./interfaces";
import { SimpleGrid } from "@mantine/core";
import { KanbanList } from "./KanbanList";

export interface KanbanBoardProps {
  tasks: ITask[];
  excludes?: string[];
  focus?: string;
}

export const KanbanBoard = ({ tasks, excludes, focus }: KanbanBoardProps) => {
  const lists = useMemo(() => {
    const split = splitTasksToList(tasks, ["To Do", "In Progress", "Done"]);
    if (excludes) {
      excludes.forEach((exclude) => {
        delete split[exclude];
      });
    }
    return split;
  }, [excludes, tasks]);
  return (
    <SimpleGrid cols={Object.keys(lists).length} className="h-full">
      {Object.entries(lists).map(([list, tasks]) => {
        return (
          <KanbanList
            key={list}
            list={list}
            tasks={tasks}
            focus={focus === list}
          />
        );
      })}
    </SimpleGrid>
  );
};
